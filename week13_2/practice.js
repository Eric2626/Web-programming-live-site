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
  function Code({children}) {return e("code",{className:"code"},children);}
  function LinkExercise(){
    const [clicks,setClicks]=useState(0);
    const nav=e("div",{className:"nav"},
      e(Link,{to:"/"},"Home (Link)"),
      e(Link,{to:"/profile"},"Profile (Link)"),
      e("a",{href:"link-vs-anchor.html"},"Restart Page (normal anchor)")
    );
    return e(React.Fragment,null,
      e(Box,{title:"What is the difference?"},
        e("p",null,"A React Router Link changes the page without reloading. A normal HTML anchor loads a new page."),
        e("p",null,"Press + and then visit Profile. Your number stays the same with Link."),
        e("div",{className:"buttons"},
          e("button",{type:"button",className:"btn",onClick:()=>setClicks(n=>n+1)},"+ Add one"),
          e("strong",null,"Count: "+clicks)
        ),
        nav
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(Box,{title:"Home"},e("p",null,"Try the Profile link and come back. The counter will not reset."))}),
        e(Route,{path:"/profile",element:e(Box,{title:"Profile"},e("p",null,"You moved here using Link. Count is still "+clicks+"."))}),
        e(Route,{path:"*",element:e("p",null,"Page not found.")}
      )),
      e(Code,null,'<Link to="/profile">Profile</Link> // no reload\n<a href="link-vs-anchor.html">Restart Page</a> // full reload')
    );
  }
  function Review(){
    const {productId,reviewId}=useParams();
    return e(Box,{title:"Review Details"},
      e("p",null,"Product ID: ",e("strong",null,productId)),
      e("p",null,"Review ID: ",e("strong",null,reviewId)),
      e("p",{className:"help"},"React Router reads both parts from the URL. The values are strings.")
    );
  }
  function ParamsExercise(){
    return e(React.Fragment,null,
      e(Box,{title:"Read two URL parameters"},
        e("p",null,"Select a review. The URL changes and useParams reads both values."),
        e("div",{className:"nav"},
          e(Link,{to:"/products/42/reviews/7"},"Product 42 · Review 7"),
          e(Link,{to:"/products/15/reviews/3"},"Product 15 · Review 3")
        ),
        e(Code,null,'<Route path="/products/:productId/reviews/:reviewId" ... />\nconst { productId, reviewId } = useParams();')
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(Box,{title:"Choose a review"},e("p",null,"Select one of the links above."))}),
        e(Route,{path:"/products/:productId/reviews/:reviewId",element:e(Review)}),
        e(Route,{path:"*",element:e("p",null,"Review not found.")}
      ))
    );
  }
  function RequestForm(){
    const [name,setName]=useState("");
    const nav=useNavigate();
    function submit(event){event.preventDefault();if(name.trim())nav("/success",{replace:true,state:{name:name.trim()}});}
    return e(Box,{title:"Send a short request"},
      e("form",{onSubmit:submit},
        e("div",{className:"field"},
          e("label",{className:"field-label",htmlFor:"student-name"},"Your name"),
          e("input",{id:"student-name",value:name,onChange:event=>setName(event.target.value),required:true,placeholder:"Write your name"})
        ),
        e("button",{type:"submit",className:"btn",disabled:!name.trim()},"Submit")
      ));
  }
  function Success(){
    const nav=useNavigate();
    return e(Box,{title:"Success"},
      e("p",{className:"message success"},"Your request was submitted."),
      e("p",null,"The form page was replaced in browser history."),
      e("button",{className:"btn secondary",type:"button",onClick:()=>nav("/form",{replace:true})},"Start again")
    );
  }
  function NavigateExercise(){
    return e(React.Fragment,null,
      e(Box,{title:"Redirect after submission"},
        e("p",null,"Submit the form. The app moves to Success with useNavigate and replace: true."),
        e(Code,null,"const navigate = useNavigate();\nnavigate('/success', { replace: true });")
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(RequestForm)}),
        e(Route,{path:"/form",element:e(RequestForm)}),
        e(Route,{path:"/success",element:e(Success)}),
        e(Route,{path:"*",element:e(Box,{title:"Not found"},e(Link,{to:"/form"},"Open form"))})
      )
    );
  }
  function Layout(){
    return e("div",{className:"panel"},
      e("h3",null,"Shared Layout"),
      e("nav",{className:"nav","aria-label":"Section navigation"},
        ...[["/","Home"],["/about","About"],["/projects","Projects"]].map(([to,title])=>
          e(NavLink,{key:to,to,end:to==="/","aria-label":title},title))
      ),
      e("hr"),
      e("div",{"aria-live":"polite"},e(Outlet)),
      e("hr"),
      e("p",{className:"help"},"Shared footer — shown on all pages.")
    );
  }
  function OutletExercise(){
    return e(React.Fragment,null,
      e(Box,{title:"Nested Routes and Outlet"},
        e("p",null,"The navigation and footer stay on screen. Only the middle section changes."),
        e(Code,null,"<Route path='/' element={<Layout />}>\n  <Route index element={<Home />} />\n  <Route path='about' element={<About />} />\n  <Route path='projects' element={<Projects />} />\n</Route>\n// Layout renders <Outlet />")
      ),
      e(Routes,null,
        e(Route,{path:"/",element:e(Layout)},
          e(Route,{index:true,element:e("h3",null,"Home page")}),
          e(Route,{path:"about",element:e("h3",null,"About page")}),
          e(Route,{path:"projects",element:e("h3",null,"Projects page")})
        ),
        e(Route,{path:"*",element:e("h3",null,"Page not found")})
      )
    );
  }
  const tasks={link:LinkExercise,params:ParamsExercise,navigate:NavigateExercise,outlet:OutletExercise};
  const Component=tasks[mode];
  if(!Component){root.textContent="Exercise not found.";return;}
  ReactDOM.createRoot(root).render(e(HashRouter,null,e(Component)));
}());