import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse, HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, mergeMap, materialize, dematerialize } from 'rxjs/operators';
import { API } from '../_helper/api.config';
import { MockDb, mockDb } from './mock-db';

/**
 * Mock backend (demo builds only, `environment.useMocks`).
 *
 * Answers every request aimed at the API host from in-memory data (mock-db.ts) with a small
 * artificial latency. FAILS CLOSED: any absolute http(s) request that is not matched by a route
 * gets a mock 404 and is never passed on to the network. Only relative URLs (i18n json, assets)
 * reach `next`.
 */
const LATENCY_MS = 220;

/** Resources that are plain CRUD collections: GET list, GET id, POST, PUT id, DELETE id. */
const CRUD = [
  'Country', 'City', 'Game', 'PlayerFavoriteGame', 'Slider', 'User', 'Player',
  'Tournament', 'TournamentGroup', 'TournamentMatch', 'TournamentMatchPlayer',
  'TournamentPlayer', 'TournamentRound', 'TournamentRules', 'TournamentRuleTiebreaker',
  'TournamentRuleWinnerOrder'
];

function fail(status: number, message: string): never {
  throw { status, error: { message } };
}

@Injectable()
export class MockBackendInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const isAbsolute = /^[a-z][a-z0-9+.-]*:\/\//i.test(req.url) || req.url.startsWith('//');
    if (!isAbsolute) {
      return next.handle(req); // relative: i18n json, assets
    }
    const isApi = req.url.startsWith(API);
    const path = isApi ? req.url.substring(API.length).split('?')[0] : '';

    return of(null).pipe(
      mergeMap(() => {
        if (!isApi) { fail(404, 'Mock backend: external host blocked: ' + req.url); }
        const body = this.handle(req, path, mockDb());
        return of(new HttpResponse({ status: 200, body }));
      }),
      materialize(),
      delay(LATENCY_MS),
      dematerialize(),
    ).pipe(
      // Convert thrown plain objects into HttpErrorResponse so subscribers' error callbacks work.
      (source: Observable<any>) => new Observable<any>(sub => source.subscribe({
        next: v => sub.next(v),
        complete: () => sub.complete(),
        error: e => sub.error(e instanceof HttpErrorResponse ? e : new HttpErrorResponse({
          status: e && e.status ? e.status : 500, url: req.url, error: e && e.error, statusText: 'Mock error'
        }))
      }))
    );
  }

  private handle(req: HttpRequest<any>, path: string, db: MockDb): any {
    const method = req.method.toUpperCase();
    let m: RegExpMatchArray | null;

    // ---- Auth ----
    if (method === 'POST' && /^\/api\/Authorization\/Login$/.test(path)) {
      const body = req.body || {};
      const user = (body.email && db.findUserByEmail(String(body.email))) || db.defaultUser();
      return db.session(user);
    }
    if (method === 'POST' && /^\/api\/Authorization\/Register$/.test(path)) {
      const user = db.createUser(req.body || {});
      return db.session(user);
    }

    // ---- Specific lookups ----
    if (method === 'GET' && (m = path.match(/^\/api\/City\/ByCountry\/([^/]+)$/))) {
      return db.list('City').filter(c => String(c.countryId) === m![1]);
    }

    // ---- Generic CRUD ----
    m = path.match(/^\/api\/([A-Za-z]+)(?:\/([^/]+))?$/);
    if (m && CRUD.indexOf(m[1]) >= 0) {
      const resource = m[1];
      const key = m[2] ? decodeURIComponent(m[2]) : null;
      switch (method) {
        case 'GET':
          if (key === null) { return db.list(resource).map(r => db.view(resource, r)); }
          const found = db.find(resource, key);
          if (!found) { fail(404, resource + ' not found'); }
          return db.view(resource, found);
        case 'POST':
          return db.view(resource, db.create(resource, req.body || {}));
        case 'PUT':
          if (key === null) { fail(405, 'id required'); }
          const upd = db.update(resource, key as string, req.body || {});
          if (!upd) { fail(404, resource + ' not found'); }
          return db.view(resource, upd);
        case 'DELETE':
          if (key === null) { fail(405, 'id required'); }
          const gone = db.remove(resource, key as string);
          if (!gone) { fail(404, resource + ' not found'); }
          return gone;
      }
    }

    // Fail closed: anything else aimed at the API host is a 404.
    return fail(404, 'Mock backend: no route for ' + method + ' ' + path);
  }
}
