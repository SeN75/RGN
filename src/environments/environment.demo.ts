// Static portfolio demo: no backend. All API calls are served by src/app/_mocks.
// The API host is deliberately an unresolvable placeholder so nothing can reach a real server.
export const environment = {
  production: true,
  api: "https://rgn-mock.invalid",
  useMocks: true,
  loginDefaults: { email: 'demo@rgn-demo.example', password: 'demo1234' },
  demoHint: 'Demo mode: no server. Any email/password works - the demo credentials are pre-filled.'
};
