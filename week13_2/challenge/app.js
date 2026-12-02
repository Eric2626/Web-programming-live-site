/* Week 13 Friday — React Router v6 Portfolio Code Challenge.
   4 page types: Home, About, Projects, Project Detail. */
(function () {
  "use strict";
  const e=React.createElement;
  const {useState}=React;
  const {HashRouter,Routes,Route,NavLink,Link,useParams,useNavigate,Outlet}=ReactRouterDOM;
  const projects=window.WEEK13_CHALLENGE_PROJECTS;

  function Layout(){
    return e("div",{className:"container"},
      e("nav",{"aria-label":"Portfolio pages"},
        e(Link,{to:"/",style:{fontWeight:"800",marginRight:"auto"}},"Eric's Portfolio"),
        ...[["/","Home"],["/about","About"],["/projects","Projects"]].map(([url,title])=>
          e(NavLink,{key:url,to:url,end:url==="/",className:({isActive})=>isActive?"active":""},title))
      ),
      e("main",null,e(Outlet)),
      e("footer",null,"Eric Munkhtulga Davaasuren · Gachon University · Week 13_2")
    );
  }
  function Home(){
    return e(React.Fragment,null,
      e("section",{className:"card"},
        e("small",null,"Computer Engineering · Gachon University"),
        e("h1",null,"Hello, I'm Eric"),
        e("p",null,"I am learning web development and building small projects with React and JavaScript."),
        e(Link,{to:"/projects",className:"btn"},"See my projects")
      ),
      e("div",{className:"stats"},
        ...[[""+projects.length,"Projects"],["4","Technologies"],["1","Year coding"]].map(([value,label])=>
          e("div",{key:label,className:"stat"},e("strong",null,value),label))
      )
    );
  }
  function About(){
    return e("section",{className:"card"},
      e("h1",null,"About Me"),
      e("p",null,"I study Computer Engineering at Gachon University. I enjoy building useful websites and learning how React works."),
      e("h2",null,"Education"),
      e("p",null,"Gachon University · Computer Engineering"),
      e("h2",null,"Skills"),
      e("p",null,"HTML, CSS, JavaScript, React, Git, and GitHub."),
      e(Link,{to:"/projects"},"View Projects →")
    );
  }
  function ProjectCard({project}){
    return e("article",{className:"card"},
      e("span",{className:"pill"},project.tech),
      e("h3",null,project.title),
      e("p",null,project.description),
      e(Link,{to:"/projects/"+encodeURIComponent(project.id)},"View details →")
    );
  }
  function Projects(){
    const [filter,setFilter]=useState("All");
    const techs=["All",...new Set(projects.map(p=>p.tech))];
    const visible=filter==="All"?projects:projects.filter(p=>p.tech===filter);
    return e("section",null,
      e("div",{className:"card"},
        e("h1",null,"Projects"),
        e("label",{htmlFor:"tech-filter"},"Filter by technology: "),
        e("select",{id:"tech-filter",value:filter,onChange:event=>setFilter(event.target.value)},
          ...techs.map(tech=>e("option",{key:tech,value:tech},tech))
        ),
        e("p",{className:"muted","aria-live":"polite"},"Showing "+visible.length+" of "+projects.length+" projects.")
      ),
      e("div",{className:"grid"},...visible.map(p=>e(ProjectCard,{key:p.id,project:p})))
    );
  }
  function ProjectDetail(){
    const {id}=useParams();
    const navigate=useNavigate();
    const project=projects.find(p=>p.id===id);
    if(!project)return e("section",{className:"card"},e("h1",null,"Project not found"),
      e(Link,{to:"/projects"},"Back to projects"));
    return e("article",{className:"card"},
      e("span",{className:"pill"},project.tech),
      e("h1",null,project.title),
      e("p",{className:"muted"},"Year: "+project.year),
      e("p",null,project.details),
      e("div",{className:"actions"},
        e("button",{type:"button",onClick:()=>navigate(-1)},"← Back"),
        e(Link,{to:"/projects"},"All projects"),
        e("a",{className:"btn",href:project.url,target:"_blank",rel:"noopener noreferrer"},"Live project ↗")
      )
    );
  }
  function NotFound(){
    return e("section",{className:"card"},e("h1",null,"404 — Page not found"),
      e("p",null,"That page does not exist."),e(Link,{to:"/"},"Back home"));
  }
  function App(){
    return e(HashRouter,null,
      e(Routes,null,
        e(Route,{path:"/",element:e(Layout)},
          e(Route,{index:true,element:e(Home)}),
          e(Route,{path:"about",element:e(About)}),
          e(Route,{path:"projects",element:e(Projects)}),
          e(Route,{path:"projects/:id",element:e(ProjectDetail)})
        ),
        e(Route,{path:"*",element:e(NotFound)})
      )
    );
  }
  ReactDOM.createRoot(document.getElementById("app")).render(e(App));
}());