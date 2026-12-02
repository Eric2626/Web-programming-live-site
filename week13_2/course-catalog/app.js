/* Course Catalog — Week 13 Friday Video Lecture Practice Challenge.
   Uses React Router v6, six course records, and real course photographs from Unsplash. */
(function () {
  "use strict";
  const h=React.createElement;
  const {HashRouter,Routes,Route,Link,NavLink,Outlet,useParams,useNavigate,useSearchParams}=ReactRouterDOM;
  const courses=window.WEEK13_COURSES;
  const root=document.getElementById("app");

  function Layout(){
    return h(React.Fragment,null,
      h("header",{className:"site-header"},
        h("div",{className:"container nav-shell"},
          h(Link,{to:"/",className:"brand"},"Course Catalog"),
          h("nav",{className:"site-nav","aria-label":"Main navigation"},
            ...[["/","Home"],["/courses","Courses"],["/about","About"]].map(([to,label])=>
              h(NavLink,{
                key:to,
                to,
                end:to==="/",
                className:({isActive})=>isActive?"active":""
              },label)
            )
          )
        )
      ),
      h("main",{className:"container"},h(Outlet)),
      h("footer",{className:"footer"},
        h("div",{className:"container"},
          h("span",null,"Eric Munkhtulga Davaasuren · Web Programming"),
          h("a",{href:"../../index.html#week13_2"},"Week 13_2")
        )
      )
    );
  }

  function CourseCard({course}){
    return h("article",{className:"course-card"},
      h(Link,{to:"/courses/"+course.id,"aria-label":"Details for "+course.title},
        h("img",{src:course.image,alt:course.imageAlt,loading:"lazy",width:640,height:360})
      ),
      h("div",{className:"course-card-content"},
        h("div",{className:"course-meta"},
          h("span",{className:"tag"},course.category),
          h("span",null,course.credits+" credits")
        ),
        h("h3",null,course.title),
        h("p",null,course.description),
        h("div",{className:"actions"},
          h(Link,{className:"btn",to:"/courses/"+course.id},"View Details"),
          h(Link,{className:"btn secondary",to:"/courses/"+course.id+"?apply=true"},"Apply Course")
        )
      )
    );
  }

  function Home(){
    return h(React.Fragment,null,
      h("section",{className:"panel hero"},
        h("div",null,
          h("span",{className:"eyebrow"},"Week 13_2 · Course Catalog"),
          h("h1",null,"Welcome to my Course Catalog"),
          h("p",null,"Browse six courses and view their information."),
          h("div",{className:"actions"},
            h(Link,{to:"/courses",className:"btn"},"View Courses"),
            h(Link,{to:"/about",className:"btn secondary"},"About")
          )
        ),
        h("img",{src:courses.find(c=>c.id==="web-programming").image,width:640,height:360,alt:"Real photograph of a laptop with programming code",style:{width:"100%",borderRadius:"12px",aspectRatio:"16 / 9",objectFit:"cover"}})
      ),
      h("div",{className:"section-bar"},
        h("h2",null,"My Courses"),
        h("span",{className:"count-pill"},courses.length+" courses")
      ),
      h("div",{className:"course-grid"},
        ...courses.slice(0,3).map(c=>h(CourseCard,{key:c.id,course:c}))
      ),
      h("div",{className:"actions"},h(Link,{className:"btn secondary",to:"/courses"},"All Courses"))
    );
  }

  function Courses(){
    return h("section",null,
      h("div",{className:"section-bar"},
        h("div",null,
          h("span",{className:"eyebrow"},"Courses"),
          h("h1",null,"Course List")
        ),
        h("span",{className:"count-pill"},courses.length+" courses")
      ),
      h("div",{className:"course-grid"},
        ...courses.map(course=>h(CourseCard,{key:course.id,course}))
      )
    );
  }

  function CourseDetail(){
    const {id}=useParams();
    const navigate=useNavigate();
    const [searchParams]=useSearchParams();
    const [showApplyForm,setShowApplyForm]=React.useState(searchParams.get("apply")==="true");
    const [applicationSent,setApplicationSent]=React.useState(false);
    const course=courses.find(c=>c.id===id);
    if(!course){
      return h("section",{className:"panel not-found"},
        h("h1",null,"Course not found"),
        h(Link,{className:"btn",to:"/courses"},"Back to Courses")
      );
    }
    return h("section",null,
      h("div",{className:"actions",style:{margin:"0 0 16px"}},
        h(Link,{to:"/courses",className:"btn secondary"},"← All Courses")
      ),
      h("div",{className:"panel detail"},
        h("div",{className:"detail-photo"},
          h("img",{src:course.image,alt:course.imageAlt,width:640,height:360}),
        ),
        h("div",null,
          h("span",{className:"eyebrow"},course.category),
          h("h1",null,course.title),
          h("div",{className:"info-row"},
            h("span",{className:"tag"},course.credits+" credits")
          ),
          h("p",null,course.overview),
          h("h2",null,"Topics"),
          h("ul",{className:"topic-list"},
            ...course.topics.map(topic=>h("li",{key:topic,className:"tag"},topic))
          ),
          h("div",{className:"actions"},
            h("button",{type:"button",className:"btn",onClick:()=>{setShowApplyForm(value=>!value);setApplicationSent(false);}},showApplyForm?"Close Application":"Apply Course"),
            h("button",{type:"button",className:"secondary",onClick:()=>navigate(-1)},"← Back")
          ),
          showApplyForm ? h("form",{className:"apply-form",onSubmit:event=>{event.preventDefault();setApplicationSent(true);}},
            h("h2",null,"Course Application"),
            h("p",null,"Enter your details to complete this demo application."),
            h("label",{htmlFor:"apply-full-name"},"Full Name"),
            h("input",{id:"apply-full-name",name:"fullName",type:"text",autoComplete:"name",required:true,placeholder:"Your full name"}),
            h("label",{htmlFor:"apply-email"},"Email"),
            h("input",{id:"apply-email",name:"email",type:"email",autoComplete:"email",required:true,placeholder:"you@example.com"}),
            h("label",{htmlFor:"apply-student-id"},"Student ID"),
            h("input",{id:"apply-student-id",name:"studentId",type:"text",placeholder:"Your student ID"}),
            h("button",{type:"submit",className:"btn"},"Submit Application"),
            applicationSent ? h("p",{className:"form-success",role:"status"},"Demo application completed. No information was sent.") : null
          ) : null
        )
      )
    );
  }

  function About(){
    return h("section",{className:"panel"},
      h("span",{className:"eyebrow"},"About"),
      h("h1",null,"About This Catalog"),
      h("p",null,"This is my Week 13_2 Web Programming project. It has six course pages."),
      h("p",null,"The course information is sample data for this project."),
      h("div",{className:"actions"},
        h(Link,{className:"btn",to:"/courses"},"View Courses"),
        h(Link,{className:"btn secondary",to:"/"},"Home")
      )
    );
  }

  function NotFound(){
    return h("section",{className:"panel not-found"},
      h("span",{className:"eyebrow"},"404"),
      h("h1",null,"Page Not Found"),
      h("p",null,"This page does not exist."),
      h(Link,{className:"btn",to:"/"},"Back to Home")
    );
  }

  function App(){
    return h(HashRouter,null,
      h(Routes,null,
        h(Route,{path:"/",element:h(Layout)},
          h(Route,{index:true,element:h(Home)}),
          h(Route,{path:"courses",element:h(Courses)}),
          h(Route,{path:"courses/:id",element:h(CourseDetail)}),
          h(Route,{path:"about",element:h(About)})
        ),
        h(Route,{path:"*",element:h(NotFound)})
      )
    );
  }

  ReactDOM.createRoot(root).render(h(App));
}());