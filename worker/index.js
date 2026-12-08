// Sends www.flicksbymiao.com to flicksbymiao.com (same page), and serves the site's files for everything else.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.flicksbymiao.com") {
      url.hostname = "flicksbymiao.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
