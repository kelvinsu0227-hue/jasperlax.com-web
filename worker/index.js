export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404 || !request.headers.get('accept')?.includes('text/html') || !['GET','HEAD'].includes(request.method)) return response;
    const errorUrl=new URL(request.url);
    errorUrl.pathname='/404.html';errorUrl.search='';
    const error=await env.ASSETS.fetch(new Request(errorUrl,request));
    return new Response(request.method==='HEAD'?null:error.body,{status:404,headers:error.headers});
  }
};
