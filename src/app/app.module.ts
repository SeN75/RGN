import { HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ToastrModule } from "ngx-toastr";

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ComponentsModule } from './components/components.module';
import { LayoutsModule } from './layout/layout.module';
import { PageModule } from './pages/pages.module';
import { TounamentsDialogComponent } from './pages/tournament/tounaments-dialog/tounaments-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatNativeDateModule } from '@angular/material/core';
import { CarouselModule } from 'ngx-owl-carousel-2';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Interceptor } from './_helper/interceptor';
import { MockBackendInterceptor } from './_mocks/mock-backend.interceptor';
import { environment } from 'src/environments/environment';

// functions for translet service {
export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient, './assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ComponentsModule,
    NgbModule,
    LayoutsModule,
    PageModule,
    MatDialogModule,
    MatNativeDateModule,
    MatSnackBarModule,
    ToastrModule.forRoot(), // ToastrModule added
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],

  entryComponents: [TounamentsDialogComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: Interceptor,
      multi: true
    },
    // Demo builds only: terminates every API request with in-memory mock data (must stay last).
    ...(environment.useMocks ? [{
      provide: HTTP_INTERCEPTORS,
      useClass: MockBackendInterceptor,
      multi: true
    }] : []),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
