/* Load the class React Router demos on GitHub Pages.
   Try two CDNs and show a useful error instead of leaving a blank page. */
(async function () {
  "use strict";
  const main=document.getElementById("root")||document.getElementById("app");
  const cfg=window.ROUTER_PAGE_CONFIG || {};
  const cdns=[
    version=>"https://cdn.jsdelivr.net/npm/"+version,
    version=>"https://unpkg.com/"+version
  ];
  function report(message){
    if(!main)return;
    const div=document.createElement("div");
    div.setAttribute("role","alert");
    div.style.cssText="margin:20px auto;padding:18px;max-width:760px;border:1px solid #eab308;border-radius:10px;background:#fff8db;color:#713f12;font:15px/1.5 Arial,sans-serif;";
    const title=document.createElement("strong");title.textContent="The page could not load.";
    const p=document.createElement("p");p.textContent=message;
    const reload=document.createElement("button");reload.type="button";reload.textContent="Try again";reload.style.cssText="padding:8px 12px;border:0;border-radius:6px;background:#2563eb;color:white;cursor:pointer;";reload.onclick=()=>location.reload();
    div.append(title,p,reload);main.replaceChildren(div);
  }
  function load(src){
    return new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src=src;
      script.onload=()=>resolve(src);
      script.onerror=()=>{script.remove();reject(Error("Script unavailable: "+src));};
      document.head.appendChild(script);
    });
  }
  async function tryProviders(path,globalName){
    if(globalName&&window[globalName])return;
    for(const cdn of cdns){
      try{
        await load(cdn(path));
        if(!globalName || window[globalName])return;
      }catch(err){}
    }
    throw Error("Could not load "+(globalName||path)+". Please check your internet or browser extensions.");
  }
  const dependencies=[
    ["react@18.3.1/umd/react.production.min.js","React"],
    ["react-dom@18.3.1/umd/react-dom.production.min.js","ReactDOM"],
    ["@remix-run/router@1.6.3/dist/router.umd.min.js","RemixRouter"],
    ["react-router@6.13.0/dist/umd/react-router.production.min.js","ReactRouter"],
    ["react-router-dom@6.13.0/dist/umd/react-router-dom.production.min.js","ReactRouterDOM"]
  ];
  try{
    for(const [path,globalName] of dependencies)await tryProviders(path,globalName);
    if(!window.ReactRouterDOM?.Routes || !window.ReactRouterDOM?.NavLink || !window.ReactDOM?.createRoot)throw Error("React Router did not load correctly.");

    window.addEventListener("error",event=>{
      const msg=(event.error&&event.error.message)||event.message||"Unknown script error";
      report("JavaScript error: "+msg);
    },{once:true});

    for(const file of (cfg.files||[]))await load(file);
    await new Promise(resolve=>setTimeout(resolve,600));
    if(main && /Loading (React Router|portfolio)/.test(main.textContent||"")){
      report("The application is still loading. Please retry or open it in another browser.");
    }
  }catch(err){
    report(String(err.message||err));
  }
}());