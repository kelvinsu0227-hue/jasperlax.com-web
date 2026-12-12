export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404 || !request.headers.get('accept')?.includes('text/html') || !['GET','HEAD'].includes(request.method)) return response;
    const errorUrl=new URL(request.url);
    errorUrl.pathname='/404.html';errorUrl.search='';
    let error=await env.ASSETS.fetch(new Request(errorUrl,request));
    // Sites normalizes /404.html to /404; resolve only same-origin asset redirects.
    for(let redirects=0;redirects<3&&error.status>=300&&error.status<400;redirects++){
      const location=error.headers.get('location');if(!location)break;
      const next=new URL(location,errorUrl);if(next.origin!==errorUrl.origin)break;
      error=await env.ASSETS.fetch(new Request(next,request));
    }
    return new Response(request.method==='HEAD'?null:error.body,{status:404,headers:error.headers});
  }
};
