const home = 'eduardafranca.dev';
const otherAddresses = ['www.eduardafranca.dev', 'portfolio.eduardafa.workers.dev'];

export default {
  fetch(request: Request, env: { ASSETS: { fetch: typeof fetch } }) {
    const url = new URL(request.url);
    if (!otherAddresses.includes(url.hostname)) return env.ASSETS.fetch(request);
    return Response.redirect(`https://${home}${url.pathname}${url.search}`, 301);
  },
};
