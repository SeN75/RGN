/**
 * In-memory fake database for the demo build. All names, e-mails and games are fictional.
 * State lives in module memory and is mirrored to sessionStorage so a page reload keeps edits
 * made during the session (closing the tab resets the demo).
 */
const STORAGE_KEY = 'rgn-demo-db-v1';

const IMG = {
  football: 'assets/images/games/d8b511aa-87ad-4780-9bc2-fce0e4e272cbfifa-21-intros.jpg',
  rocket: 'assets/images/games/egs-rocketleague-psyonixllc-s3-2560x1440-56d55e752216.jpg',
  legends: 'assets/images/games/league_of_legends_logo_wallpaper_by_xlzipx-d7z4i38.png',
  banner: 'assets/images/games/banner/banner.png',
  inner: 'assets/images/games/banner/inner.png',
  man1: 'assets/images/games/banner/man1.png',
  placeholder: 'assets/images/no-image-icon-23485.png',
};

/** Fields that are computed on read; never persisted when a client sends them back. */
const DERIVED = [
  'tournamentRules', 'tournamentParticipants', 'tournamentMatches', 'tournamentGroups',
  'tournamentRounds', 'tournamentWinnerOrder', 'tournamentRuleTiebreakers', 'playerNavigation',
  'userNavigation', 'gameNavigation', 'tournamentNavigation', 'typeNavigation',
  'tiebreakerNavigation', 'tournamentRuleNavigation', 'discription'
];

const DAY = 24 * 3600 * 1000;
const iso = (offsetDays: number) => new Date(Date.now() + offsetDays * DAY).toISOString();
const guid = (n: number) => '00000000-0000-4000-8000-' + String(100000000000 + n).slice(-12);

function seed(): { [k: string]: any[] } {
  const t: { [k: string]: any[] } = {};
  const audit = (extra: any) => Object.assign({ createdDate: iso(-60), lastModifyDate: iso(-30), isDeleted: false }, extra);

  t['Country'] = [
    { id: 1, nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', latitude: '23.88', longitude: '45.07', isActive: true },
    { id: 2, nameAr: 'الإمارات العربية المتحدة', nameEn: 'United Arab Emirates', latitude: '23.42', longitude: '53.84', isActive: true },
    { id: 3, nameAr: 'الكويت', nameEn: 'Kuwait', latitude: '29.31', longitude: '47.48', isActive: true },
    { id: 4, nameAr: 'مصر', nameEn: 'Egypt', latitude: '26.82', longitude: '30.80', isActive: true },
  ];
  t['City'] = [
    { id: 3, countryId: 1, nameAr: 'الرياض', nameEn: 'Riyadh', adressLatitude: '24.70', adressLongitude: '46.73', center: [24.7, 46.73], boundaries: null, isActive: true },
    { id: 18, countryId: 1, nameAr: 'جدة', nameEn: 'Jeddah', adressLatitude: '21.54', adressLongitude: '39.17', center: [21.54, 39.17], boundaries: null, isActive: true },
    { id: 13, countryId: 1, nameAr: 'الدمام', nameEn: 'Dammam', adressLatitude: '26.43', adressLongitude: '50.10', center: [26.43, 50.1], boundaries: null, isActive: true },
    { id: 11, countryId: 1, nameAr: 'بريدة', nameEn: 'Buraydah', adressLatitude: '26.33', adressLongitude: '43.97', center: [26.33, 43.97], boundaries: null, isActive: true },
    { id: 15, countryId: 1, nameAr: 'أبها', nameEn: 'Abha', adressLatitude: '18.22', adressLongitude: '42.50', center: [18.22, 42.5], boundaries: null, isActive: true },
    { id: 1, countryId: 1, nameAr: 'تبوك', nameEn: 'Tabuk', adressLatitude: '28.41', adressLongitude: '36.53', center: [28.41, 36.53], boundaries: null, isActive: true },
  ];
  t['Game'] = [
    { id: 1, guidId: guid(1), name: 'Pro Football Arena', logo: IMG.football, banner: IMG.football },
    { id: 2, guidId: guid(2), name: 'Turbo Rocket Clash', logo: IMG.rocket, banner: IMG.rocket },
    { id: 3, guidId: guid(3), name: 'Aether Legends', logo: IMG.legends, banner: IMG.legends },
    { id: 4, guidId: guid(4), name: 'Nova Squad Tactics', logo: IMG.man1, banner: IMG.inner },
  ].map(g => audit(g));
  t['Slider'] = [
    { id: 1, title: 'Season opener is live', description: 'Register your squad for the Aether Cup and fight for the regional title.', imageOrVedioLink: IMG.banner, isVedio: false, orderSlider: 1 },
    { id: 2, title: 'Weekly rocket league nights', description: 'Open qualifiers every Thursday. Free entry, real bragging rights.', imageOrVedioLink: IMG.rocket, isVedio: false, orderSlider: 2 },
    { id: 3, title: 'Build your player profile', description: 'Pick your nickname, city and favourite games, then join a tournament in one click.', imageOrVedioLink: IMG.football, isVedio: false, orderSlider: 3 },
  ];

  const people = [
    ['Demo Admin', 'demo@rgn-demo.example', 'NovaStriker', 3, true, 'Male'],
    ['Layla Haddad', 'layla.haddad@example.com', 'LunaByte', 18, false, 'Female'],
    ['Omar Rashed', 'omar.rashed@example.com', 'DesertFox', 13, false, 'Male'],
    ['Sara Nasser', 'sara.nasser@example.com', 'PixelQueen', 3, false, 'Female'],
    ['Khalid Mansour', 'khalid.mansour@example.com', 'IronTalon', 11, false, 'Male'],
    ['Huda Salem', 'huda.salem@example.com', 'ZeroGravity', 15, false, 'Female'],
    ['Yousef Karim', 'yousef.karim@example.com', 'BlazeRunner', 18, false, 'Male'],
    ['Noor Fahad', 'noor.fahad@example.com', 'EchoWolf', 1, false, 'Female'],
  ];
  t['User'] = people.map((p: any, i) => audit({
    id: i + 1, guidId: guid(100 + i), fullname: p[0], gender: p[5], email: p[1], mobile: '05500000' + (10 + i),
    password: 'demo1234', birthday: iso(-365 * (24 + i)).substring(0, 10), isActive: true, isEmailVerified: true,
    isMobileVerified: true, isAdmin: p[4], lastLoginDate: iso(-1),
  }));
  t['Player'] = people.map((p: any, i) => audit({
    id: i + 1, guidId: guid(200 + i), userId: i + 1, username: p[2], countryId: 1, cityId: p[3], rate: 3 + (i % 3),
  }));
  t['PlayerFavoriteGame'] = [
    { id: 1, playerId: 1, gameId: 1 }, { id: 2, playerId: 1, gameId: 3 }, { id: 3, playerId: 2, gameId: 2 },
  ].map(x => audit(x));

  const tournament = (id: number, name: string, gameId: number, logo: string, start: number, end: number,
    regStart: number, regEnd: number, slots: number, isTeam: boolean, desc: string) => audit({
      id, guidId: guid(300 + id), permalink: '', name, description: desc, banner: logo, logo, gameId,
      numberOfParticipants: slots, isTeam, startDate: iso(start), endDate: iso(end),
      registrationBasedOnDates: true, startRegistrationDate: iso(regStart), endRegistrationDate: iso(regEnd),
      manuallyParticipantAccreditation: id % 2 === 1,
      registrationMessage: 'Thanks for registering! We will confirm your slot shortly.',
      approvalMessage: 'You are in. See you on match day!',
      rejectMessage: 'Sorry, the bracket is full for this edition.',
      rule: 'Standard competitive ruleset. Be online 15 minutes before kickoff. Fair play is mandatory.',
      prizes: '1st place 5,000 credits - 2nd place 2,500 credits - 3rd place 1,000 credits',
      timeZone: 'Asia/Riyadh', isPublish: true,
    });
  t['Tournament'] = [
    tournament(1, 'Aether Cup - Season 1', 3, IMG.legends, 5, 12, -20, 3, 16, true,
      'The flagship five-versus-five open championship. Group stage followed by a single-elimination bracket.'),
    tournament(2, 'Turbo Rocket Night Series', 2, IMG.rocket, 12, 14, -5, 9, 32, false,
      'Fast 1v1 rocket-powered matches. Qualify on Thursday nights, finals on the weekend.'),
    tournament(3, 'Pro Football Arena Invitational', 1, IMG.football, 20, 27, 0, 15, 24, false,
      'League format with home-and-away rounds. Top eight advance to the knockout stage.'),
    tournament(4, 'Nova Squad Winter Clash', 4, IMG.man1, -30, -23, -50, -32, 12, true,
      'A finished edition kept in the archive: squad tactics over three rounds.'),
    tournament(5, 'Community Cup: Newcomers', 2, IMG.inner, 35, 38, 10, 30, 64, false,
      'Beginners-only bracket. New accounts welcome, no entry fee.'),
  ];

  // Registrations: [tournamentId, playerId, isApproval]
  const regs: any[] = [
    [1, 1, true], [1, 2, true], [1, 3, null], [1, 4, true], [1, 5, false], [1, 6, null],
    [2, 2, true], [2, 3, true], [2, 7, null], [2, 1, true],
    [3, 4, null], [3, 8, true], [3, 5, true],
    [4, 1, true], [4, 2, true], [4, 3, true], [4, 7, true],
  ];
  t['TournamentPlayer'] = regs.map((r, i) => audit({
    id: i + 1, guidId: guid(400 + i), tournamentId: r[0], playerId: r[1], isApproval: r[2],
  }));

  t['TournamentRules'] = [
    { id: 1, guidId: guid(500), tournamentId: 1, tournamentRuleTypeId: 6, name: 'Group stage', orderItem: 1, numberOfParticipants: 16, numberOfGroups: 4, numberOfParticipantsInGroup: 4, numberOfWinnerInGroup: 2, numberOfRounds: 3, isRoundTrip: false, isRandomDistribution: true, calculatePoints: true, countOfWins: 3, countOfDraws: 1, countOflosses: 0, calculationBasedOnResult: true, pointBasedOnKill: 0 },
    { id: 2, guidId: guid(501), tournamentId: 1, tournamentRuleTypeId: 3, name: 'Knockout bracket', orderItem: 2, numberOfParticipants: 8, numberOfRounds: 3, isRoundTrip: false, isRandomDistribution: false, calculatePoints: false },
    { id: 3, guidId: guid(502), tournamentId: 2, tournamentRuleTypeId: 5, name: 'Open qualifiers', orderItem: 1, numberOfParticipants: 32, numberOfRounds: 5, calculatePoints: true, countOfWins: 3, countOfDraws: 1, countOflosses: 0, pointBasedOnKill: 1 },
    { id: 4, guidId: guid(503), tournamentId: 3, tournamentRuleTypeId: 4, name: 'Home and away league', orderItem: 1, numberOfParticipants: 24, numberOfRounds: 22, isRoundTrip: true, calculatePoints: true, countOfWins: 3, countOfDraws: 1, countOflosses: 0 },
  ].map(x => audit(x));
  t['TournamentRuleTiebreaker'] = [
    { id: 1, guidId: guid(600), tournamentRuleId: 1, tiebreakerId: 1, orderItem: 1 },
    { id: 2, guidId: guid(601), tournamentRuleId: 1, tiebreakerId: 2, orderItem: 2 },
  ].map(x => audit(x));
  t['TournamentRuleWinnerOrder'] = [
    { id: 1, guidId: guid(700), tournamentRuleId: 1, name: '1st place', countOfPoint: 10 },
    { id: 2, guidId: guid(701), tournamentRuleId: 1, name: '2nd place', countOfPoint: 6 },
  ].map(x => audit(x));
  t['TournamentRound'] = [
    { id: 1, guidId: guid(800), tournamentId: 1, name: 'Round 1' },
    { id: 2, guidId: guid(801), tournamentId: 1, name: 'Round 2' },
  ].map(x => audit(x));
  t['TournamentGroup'] = [
    { id: 1, guidId: guid(900), tournamentId: 1, roundId: 1, name: 'Group A' },
    { id: 2, guidId: guid(901), tournamentId: 1, roundId: 1, name: 'Group B' },
  ].map(x => audit(x));
  t['TournamentMatch'] = [
    { id: 1, guidId: guid(1000), tournamentId: 1, tournamentGroupId: 1, tournamentRoundId: 1, playerIdWinner: 2, dateTimeOfMatch: iso(5) },
  ].map(x => audit(x));
  t['TournamentMatchPlayer'] = [
    { id: 1, guidId: guid(1100), tournamentMatchId: 1, playerId: 2, isWin: true, isDraw: false, isLoss: false, forfeit: 0, scoreFor: 3, scoreAgainst: 1, scoreDifference: 2, points: 3, score: 3 },
    { id: 2, guidId: guid(1101), tournamentMatchId: 1, playerId: 4, isWin: false, isDraw: false, isLoss: true, forfeit: 0, scoreFor: 1, scoreAgainst: 3, scoreDifference: -2, points: 0, score: 1 },
  ].map(x => audit(x));
  return t;
}

export class MockDb {
  private tables: { [k: string]: any[] };
  private counters: { [k: string]: number } = {};

  constructor() {
    this.tables = this.load() || seed();
    Object.keys(this.tables).forEach(k => {
      this.counters[k] = this.tables[k].reduce((mx, r) => Math.max(mx, Number(r.id) || 0), 0) + 1;
    });
  }

  private load(): { [k: string]: any[] } | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  private save() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.tables)); } catch (e) { /* storage unavailable */ }
  }
  private table(res: string) {
    if (!this.tables[res]) { this.tables[res] = []; this.counters[res] = 1; }
    return this.tables[res];
  }

  list(res: string): any[] { return this.table(res).filter(r => !r.isDeleted); }
  find(res: string, key: string): any {
    return this.table(res).find(r => !r.isDeleted &&
      (String(r.id) === key || (r.guidId && r.guidId === key) || (r.permalink && r.permalink === key)));
  }

  private clean(body: any) {
    const out: any = {};
    Object.keys(body || {}).forEach(k => { if (DERIVED.indexOf(k) < 0) { out[k] = body[k]; } });
    return out;
  }

  create(res: string, body: any) {
    const row = this.clean(body);
    const id = (this.counters[res] = (this.counters[res] || 1));
    this.counters[res] = id + 1;
    row.id = id;
    row.guidId = row.guidId || guid(5000 + id + res.length * 100);
    row.createdDate = new Date().toISOString();
    row.lastModifyDate = row.createdDate;
    row.isDeleted = false;
    if (res === 'Tournament') { this.normalizeTournament(row); }
    if (res === 'Game') { this.normalizeImages(row, ['logo', 'banner']); }
    this.table(res).push(row);
    this.save();
    return row;
  }

  update(res: string, key: string, body: any) {
    const row = this.find(res, key);
    if (!row) { return null; }
    const patch = this.clean(body);
    delete patch.id; delete patch.guidId; delete patch.createdDate;
    if (res === 'User' && !patch.password) { delete patch.password; }
    Object.assign(row, patch);
    row.lastModifyDate = new Date().toISOString();
    if (res === 'Tournament') { this.normalizeTournament(row); }
    if (res === 'Game') { this.normalizeImages(row, ['logo', 'banner']); }
    this.save();
    return row;
  }

  remove(res: string, key: string) {
    const row = this.find(res, key);
    if (!row) { return null; }
    const t = this.table(res);
    t.splice(t.indexOf(row), 1);
    // Cascade a few relations so the UI never shows orphans.
    if (res === 'Tournament') {
      ['TournamentPlayer', 'TournamentRules', 'TournamentRound', 'TournamentGroup', 'TournamentMatch']
        .forEach(r => { this.tables[r] = this.table(r).filter(x => x.tournamentId !== row.id); });
    }
    if (res === 'TournamentRules') {
      ['TournamentRuleTiebreaker', 'TournamentRuleWinnerOrder']
        .forEach(r => { this.tables[r] = this.table(r).filter(x => x.tournamentRuleId !== row.id); });
    }
    this.save();
    return this.view(res, row);
  }

  /** Uploaded files cannot be serialised; real remote URLs are never kept. Always a local asset. */
  private normalizeImages(row: any, fields: string[]) {
    fields.forEach(f => {
      const v = row[f];
      const ok = typeof v === 'string' && (v.indexOf('assets/') === 0 || v.indexOf('data:image/') === 0);
      if (!ok) { row[f] = IMG.placeholder; }
    });
  }
  private normalizeTournament(row: any) {
    this.normalizeImages(row, ['logo', 'banner']);
    if (!row.banner || row.banner === IMG.placeholder) { row.banner = row.logo; }
    if (row.isPublish === undefined) { row.isPublish = false; }
    if (!row.timeZone) { row.timeZone = 'Asia/Riyadh'; }
  }

  // ---- auth helpers ----
  findUserByEmail(email: string) {
    const e = email.trim().toLowerCase();
    return this.list('User').find(u => String(u.email).toLowerCase() === e);
  }
  defaultUser() { return this.list('User')[0]; }
  createUser(body: any) {
    const user = this.create('User', Object.assign({
      fullname: 'New Player', gender: 'Male', mobile: '', birthday: '', isActive: true,
      isEmailVerified: false, isMobileVerified: false, isAdmin: false,
    }, body));
    return user;
  }
  /** Login/Register response: the app stores it as `userData`, so it embeds the full user view. */
  session(user: any) {
    return Object.assign(this.view('User', user), { accessToken: 'demo-token-' + user.id, permlink: '' });
  }

  // ---- read-side joins (mirror what the real API embeds) ----
  view(res: string, r: any): any {
    if (!r) { return r; }
    switch (res) {
      case 'User': return this.userView(r);
      case 'Player': return this.playerView(r, true);
      case 'TournamentPlayer': return this.tournamentPlayerView(r);
      case 'Tournament': return this.tournamentView(r);
      case 'TournamentRules': return this.ruleView(r);
      default: return Object.assign({}, r);
    }
  }
  private userView(u: any) {
    const out = Object.assign({}, u);
    delete out.password;
    out.playerNavigation = this.list('Player').filter(p => p.userId === u.id).map(p => this.playerView(p, false));
    return out;
  }
  private playerView(p: any, withUser: boolean) {
    const out = Object.assign({}, p);
    out.tournamentParticipants = this.list('TournamentPlayer').filter(tp => tp.playerId === p.id);
    if (withUser) {
      const u = this.list('User').find(x => x.id === p.userId);
      if (u) { const c = Object.assign({}, u); delete c.password; out.userNavigation = c; }
    }
    return out;
  }
  private tournamentPlayerView(tp: any) {
    const out = Object.assign({}, tp);
    const p = this.list('Player').find(x => x.id === tp.playerId);
    if (p) { out.playerNavigation = this.playerView(p, true); }
    const t = this.list('Tournament').find(x => x.id === tp.tournamentId);
    if (t) { out.tournamentNavigation = { id: t.id, guidId: t.guidId, name: t.name }; }
    return out;
  }
  private ruleView(r: any) {
    const out = Object.assign({}, r);
    out.tournamentRuleTiebreakers = this.list('TournamentRuleTiebreaker').filter(x => x.tournamentRuleId === r.id);
    out.tournamentWinnerOrder = this.list('TournamentRuleWinnerOrder').filter(x => x.tournamentRuleId === r.id);
    return out;
  }
  private tournamentView(t: any) {
    const out = Object.assign({}, t);
    out.discription = t.description;
    out.timezone = t.timeZone;
    out.gameNavigation = this.list('Game').find(g => g.id === Number(t.gameId)) || null;
    out.tournamentRules = this.list('TournamentRules').filter(x => x.tournamentId === t.id)
      .sort((a, b) => (a.orderItem || 0) - (b.orderItem || 0)).map(x => this.ruleView(x));
    out.tournamentParticipants = this.list('TournamentPlayer').filter(x => x.tournamentId === t.id)
      .map(x => this.tournamentPlayerView(x));
    out.tournamentRounds = this.list('TournamentRound').filter(x => x.tournamentId === t.id);
    out.tournamentGroups = this.list('TournamentGroup').filter(x => x.tournamentId === t.id);
    out.tournamentMatches = this.list('TournamentMatch').filter(x => x.tournamentId === t.id);
    return out;
  }
}

let instance: MockDb | null = null;
export function mockDb(): MockDb {
  if (!instance) { instance = new MockDb(); }
  return instance;
}
