// Sets <html lang> at prerender time (Italian pages live under /it).
export const handle = ({ event, resolve }) => {
  const it = event.url.pathname === '/it' || event.url.pathname.startsWith('/it/');
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('<html lang="en">', `<html lang="${it ? 'it' : 'en'}">`) });
};
