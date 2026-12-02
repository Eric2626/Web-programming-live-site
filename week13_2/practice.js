/* Week 13 Friday — four practice exercises from the Study Guide.
   React Router v6 demos use HashRouter so direct links also work on GitHub Pages. */
(function(){
  "use strict";
  const e=React.createElement;
  const {useState}=React;
  const {HashRouter,Routes,Route,Link,NavLink,Outlet,useParams,useNavigate}=ReactRouterDOM;
  const mode=window.WEEK13_ROUTER_EXERCISE;
  const root=document.getElementById("root");

  function Box({title,children}){
    return e("section",{className:"panel"},
      e("h3",null,title),
      children
    );
  }
  function LinkExercise(){
    const [clicks,setClicks]=useState(0);
    return e(React.Fragment,null,
      e("section",{className:"panel"},
        e("div",{className:"buttons"},
          e("button",{type:"button",className:"btn",onClick:()=>setClicks(n=>n+1)},"+ Add one"),
          e("strong",null,"Count: "+clicks)
        ),
        e("nav",{className:"nav","aria-label":"Page navigation"},
          e(Link,{to:"/"},"Home"),
          e(Link,{to:"/profile"},"Profile"),
          e("a",{href:"link-vs-anchor.html"},"Restart page")
        )
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(Box,{title:"Home"})}),
        e(Route,{path:"/profile",element:e(Box,{title:"Profile"})}),
        e(Route,{path:"*",element:e(Box,{title:"Page not found"})})
      )
    );
  }
  function Review(){
    const {productId,reviewId}=useParams();
    return e(Box,{title:"Review Details"},
      e("p",null,"Product ID: ",e("strong",null,productId)),
      e("p",null,"Review ID: ",e("strong",null,reviewId))
    );
  }
  function ParamsExercise(){
    return e(React.Fragment,null,
      e("nav",{className:"nav","aria-label":"Reviews"},
        e(Link,{to:"/products/42/reviews/7"},"Product 42 · Review 7"),
        e(Link,{to:"/products/15/reviews/3"},"Product 15 · Review 3")
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(Box,{title:"Review Details"})}),
        e(Route,{path:"/products/:productId/reviews/:reviewId",element:e(Review)}),
        e(Route,{path:"*",element:e(Box,{title:"Review not found"})})
      )
    );
  }
  function RequestForm(){
    const [name,setName]=useState("");
    const nav=useNavigate();
    function submit(event){
      event.preventDefault();
      if(name.trim())nav("/success",{replace:true,state:{name:name.trim()}});
    }
    return e(Box,{title:"Request Form"},
      e("form",{onSubmit:submit},
        e("div",{className:"field"},
          e("label",{className:"field-label",htmlFor:"student-name"},"Your name"),
          e("input",{id:"student-name",value:name,onChange:event=>setName(event.target.value),required:true,placeholder:"Your name"})
        ),
        e("button",{type:"submit",className:"btn",disabled:!name.trim()},"Submit")
      )
    );
  }
  function Success(){
    const nav=useNavigate();
    return e(Box,{title:"Success"},
      e("p",{className:"message success"},"Your request was submitted."),
      e("button",{className:"btn secondary",type:"button",onClick:()=>nav("/form",{replace:true})},"Start again")
    );
  }
  function NavigateExercise(){
    return e(Routes,null,
      e(Route,{path:"/",element:e(RequestForm)}),
      e(Route,{path:"/form",element:e(RequestForm)}),
      e(Route,{path:"/success",element:e(Success)}),
      e(Route,{path:"*",element:e(Box,{title:"Not found"},e(Link,{to:"/form"},"Open form"))})
    );
  }
  function Layout(){
    return e("section",{className:"panel"},
      e("nav",{className:"nav","aria-label":"Section navigation"},
        ...[["/","Home"],["/about","About"],["/projects","Projects"]].map(([to,title])=>
          e(NavLink,{key:to,to,end:to==="/","aria-label":title},title)
        )
      ),
      e("hr"),
      e("div",{"aria-live":"polite"},e(Outlet)),
      e("hr"),
      e("footer",null,"Eric · Web Programming")
    );
  }
  function OutletExercise(){
    return e(Routes,null,
      e(Route,{path:"/",element:e(Layout)},
        e(Route,{index:true,element:e("h3",null,"Home page")}),
        e(Route,{path:"about",element:e("h3",null,"About page")}),
        e(Route,{path:"projects",element:e("h3",null,"Projects page")})
      ),
      e(Route,{path:"*",element:e("h3",null,"Page not found")})
    );
  }
  const tasks={link:LinkExercise,params:ParamsExercise,navigate:NavigateExercise,outlet:OutletExercise};
  const Component=tasks[mode];
  if(!Component){root.textContent="Exercise not found.";return;}
  ReactDOM.createRoot(root).render(e(HashRouter,null,e(Component)));
}());