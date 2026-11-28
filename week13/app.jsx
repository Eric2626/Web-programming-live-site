/* Week 13 Monday — React Forms & Controlled Components
   Study Guide Exercises 1–3, Multi-Step Registration, Student Profile Editor.
   Made as a small React app so each task opens beside the navigation (no new tab). */
const {useState, useEffect, useRef} = React;

const TASKS = [
  {id:'character-counter', number:'01', title:'Live Character Counter', note:'Study Guide · Exercise 1', kind:'Practice'},
  {id:'contact-form', number:'02', title:'Contact Form', note:'Study Guide · Exercise 2', kind:'Practice'},
  {id:'skills-checklist', number:'03', title:'Skills Checklist', note:'Study Guide · Exercise 3', kind:'Practice'},
  {id:'registration-wizard', number:'04', title:'Multi-Step Registration', note:'Page 29 · Code Challenge', kind:'Challenge'},
  {id:'profile-editor', number:'05', title:'Student Profile Editor', note:'Page 37 · Homework', kind:'Homework'}
];

function Field({id, label, error, help, children}) {
  return <div className="field">
    <label className="field-label" htmlFor={id}>{label}</label>
    {children}
    {help && <p className="help">{help}</p>}
    {error && <p id={id + '-error'} role="alert" className="error">{error}</p>}
  </div>;
}
const described = (id, error) => error ? {'aria-invalid':true,'aria-describedby':id+'-error'} : {'aria-invalid':false};

function CharacterCounter() {
  const [text,setText]=useState('');
  const [unlocked,setUnlocked]=useState(false);
  const count=Array.from(text).length;
  const locked=count>=200 && !unlocked;
  function change(event){
    const next=Array.from(event.target.value).slice(0,200).join('');
    setText(next);
    if(Array.from(next).length<200)setUnlocked(false);
  }
  return <div>
    <div className="panel">
      <h3>Type up to 200 characters</h3>
      <Field id="characterText" label="Your text">
        <textarea id="characterText" rows="9" maxLength="200"
          value={text} disabled={locked} onChange={change}
          placeholder="Write something here..." />
      </Field>
      <div className="counter"><span>Live character count</span><strong>{count} / 200</strong></div>
      <div className="progress-track" role="progressbar" aria-label="Characters used" aria-valuenow={count} aria-valuemin="0" aria-valuemax="200">
        <div className="progress-fill" style={{width:count/2+'%'}} />
      </div>
      {locked && <p role="status" className="message warn">You reached 200 characters. The text box is disabled. Press Edit again if you want to delete some text.</p>}
      <div className="actions">
        {locked && <button type="button" className="btn" onClick={()=>setUnlocked(true)}>Edit again</button>}
        <button type="button" className="btn secondary" disabled={!text} onClick={()=>{setText('');setUnlocked(false);}}>Clear text</button>
      </div>
    </div>
  </div>;
}

const EMPTY_CONTACT={name:'',email:'',message:''};
function ContactForm() {
  const [form,setForm]=useState(EMPTY_CONTACT);
  const [errors,setErrors]=useState({});
  const [thanks,setThanks]=useState('');
  function change(event) {
    const {name,value}=event.target;
    setForm(prev=>({...prev,[name]:value}));
    setErrors(prev=>({...prev,[name]:undefined}));
    if(thanks)setThanks('');
  }
  function submit(event){
    event.preventDefault();
    const next={};
    if(!form.name.trim())next.name='Please enter your name.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))next.email='Please enter a valid email.';
    if(!form.message.trim())next.message='Please enter a message.';
    setErrors(next);
    if(Object.keys(next).length)return;
    setThanks(form.name.trim());
    console.log('Contact form submitted:', {...form});
    setForm({...EMPTY_CONTACT});
  }
  return <div className="panel">
    <h3>Send a message</h3>
    <p className="muted">All three fields are required. Errors appear beside the field.</p>
    <form onSubmit={submit} noValidate>
      <Field id="contact-name" label="Name" error={errors.name}>
        <input id="contact-name" name="name" type="text" value={form.name} onChange={change} autoComplete="name" {...described('contact-name',errors.name)}/>
      </Field>
      <Field id="contact-email" label="Email" error={errors.email}>
        <input id="contact-email" name="email" type="email" value={form.email} onChange={change} autoComplete="email" {...described('contact-email',errors.email)}/>
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea id="contact-message" name="message" rows="6" value={form.message} onChange={change} {...described('contact-message',errors.message)}/>
      </Field>
      <button type="submit" className="btn">Send message</button>
    </form>
    {thanks && <p className="message success" role="status">Thank you, {thanks}! We'll be in touch. The form is now empty.</p>}
  </div>;
}

const SKILLS=['HTML','CSS','JavaScript','React','Python','SQL'];
function SkillsChecklist(){
  const [selected,setSelected]=useState([]);
  function toggle(skill) {
    setSelected(old=>old.includes(skill)?old.filter(s=>s!==skill):[...old,skill]);
  }
  return <div className="panel">
    <h3>Choose your programming skills</h3>
    <p className="muted">Select from six skills. The number updates right away.</p>
    <fieldset>
      <legend>Skills</legend>
      <div className="option-list">{SKILLS.map(skill=>
        <label className="option" key={skill}>
          <input type="checkbox" checked={selected.includes(skill)} onChange={()=>toggle(skill)} />
          {skill}
        </label>
      )}</div>
    </fieldset>
    <p className="counter"><span>Selected skills</span><strong>{selected.length} / 6</strong></p>
    {selected.length>3 &&
      <p className="message warn" role="alert">Please select at most 3 skills.</p>}
    {selected.length>0 && <p className="help">Selected: {selected.join(', ')}</p>}
    <div className="actions"><button type="button" className="btn secondary" disabled={!selected.length} onClick={()=>setSelected([])}>Clear selections</button></div>
  </div>;
}

const BLANK_WIZARD={
  name:'',email:'',username:'',password:'',confirmPassword:'',role:'',newsletter:false
};
function MultiStepRegistration(){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({...BLANK_WIZARD});
  const [submitted,setSubmitted]=useState(false);
  const [errors,setErrors]=useState({});
  function change(event){
    const {name,type,value,checked}=event.target;
    setForm(prev=>({...prev,[name]:type==='checkbox'?checked:value}));
    setErrors({});
  }
  function validate(number){
    const next={};
    if(number===1){
      if(form.name.trim().length<2)next.name='Name must have at least 2 characters.';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))next.email='Enter a valid email address.';
    }
    if(number===2){
      if(form.username.trim().length<3 || /\s/.test(form.username))next.username='Use 3 or more characters, without spaces.';
      if(form.password.length<8)next.password='Password must have at least 8 characters.';
      if(form.confirmPassword!==form.password || !form.confirmPassword)next.confirmPassword='Passwords must match.';
    }
    if(number===3 && !form.role)next.role='Choose a role.';
    return next;
  }
  const valid=Object.keys(validate(step)).length===0;
  function nextStep(){
    const next=validate(step);
    setErrors(next);
    if(Object.keys(next).length===0 && step<3)setStep(s=>s+1);
  }
  function finalSubmit(event){
    event.preventDefault();
    const next=validate(3);
    setErrors(next);
    if(Object.keys(next).length)return;
    console.log('Multi-Step Registration — fullFormObject:', {...form});
    setSubmitted(true);
  }
  function restart(){
    setForm({...BLANK_WIZARD});
    setStep(1);
    setErrors({});
    setSubmitted(false);
  }
  if(submitted) return <div className="panel">
    <h3>Registration completed!</h3>
    <p className="message success" role="status">Thank you, {form.name}! Your registration details were printed to the browser console.</p>
    <div className="preview">
      <h3>Registration summary</h3>
      <ReviewRow label="Name" value={form.name}/>
      <ReviewRow label="Email" value={form.email}/>
      <ReviewRow label="Username" value={form.username}/>
      <ReviewRow label="Role" value={form.role}/>
      <ReviewRow label="Newsletter" value={form.newsletter?'Yes':'No'}/>
    </div>
    <div className="actions"><button type="button" className="btn" onClick={restart}>Register another</button></div>
  </div>;
  return <div className="panel">
    <div className="counter"><strong>Step {step} of 3</strong><span>{step===1?'Personal Information':step===2?'Account Setup':'Preferences & Review'}</span></div>
    <div className="steps" aria-label={'Step '+step+' of 3'}>{[1,2,3].map(n=>
      <span key={n} className={'step-bullet '+(n<step?'complete':n===step?'current':'')}/>)}</div>
    <form onSubmit={finalSubmit} noValidate>
      {step===1 && <>
        <h3>Step 1 — Personal Information</h3>
        <Field id="wizard-name" label="Full name *" error={errors.name}>
          <input id="wizard-name" name="name" type="text" value={form.name} onChange={change} autoComplete="name" {...described('wizard-name',errors.name)}/>
        </Field>
        <Field id="wizard-email" label="Email *" error={errors.email}>
          <input id="wizard-email" name="email" type="email" value={form.email} onChange={change} autoComplete="email" {...described('wizard-email',errors.email)}/>
        </Field>
      </>}
      {step===2 && <>
        <h3>Step 2 — Account Setup</h3>
        <Field id="wizard-username" label="Username *" error={errors.username} help="At least 3 characters. No spaces.">
          <input id="wizard-username" name="username" value={form.username} onChange={change} autoComplete="username" {...described('wizard-username',errors.username)}/>
        </Field>
        <Field id="wizard-password" label="Password *" error={errors.password} help="At least 8 characters.">
          <input id="wizard-password" name="password" type="password" value={form.password} onChange={change} autoComplete="new-password" {...described('wizard-password',errors.password)}/>
        </Field>
        <Field id="wizard-confirm" label="Confirm password *" error={errors.confirmPassword}>
          <input id="wizard-confirm" name="confirmPassword" type="password" value={form.confirmPassword} onChange={change} autoComplete="new-password" {...described('wizard-confirm',errors.confirmPassword)}/>
        </Field>
      </>}
      {step===3 && <>
        <h3>Step 3 — Preferences & Review</h3>
        <fieldset>
          <legend>Choose your role *</legend>
          {['Student','TA','Instructor'].map(role=>
            <label key={role} className="option">
              <input type="radio" name="role" value={role} checked={form.role===role} onChange={change}/>{role}
            </label>
          )}
          {errors.role && <p className="error" role="alert">{errors.role}</p>}
        </fieldset>
        <label className="option">
          <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={change} />
          Subscribe to newsletter (optional)
        </label>
        <div className="preview" aria-label="Read-only registration summary">
          <h3>Review your information</h3>
          <ReviewRow label="Name" value={form.name}/>
          <ReviewRow label="Email" value={form.email}/>
          <ReviewRow label="Username" value={form.username}/>
          <ReviewRow label="Password" value={form.password?'••••••••':'—'}/>
          <ReviewRow label="Confirm Password" value={form.confirmPassword?'••••••••':'—'}/>
          <ReviewRow label="Role" value={form.role||'Not selected'}/>
          <ReviewRow label="Newsletter" value={form.newsletter?'Yes':'No'}/>
        </div>
      </>}
      <div className="actions">
        <button className="btn secondary" type="button" disabled={step===1} onClick={()=>{setStep(s=>s-1);setErrors({});}}>Previous</button>
        {step<3
          ? <button className="btn" type="button" disabled={!valid} onClick={nextStep}>Next</button>
          : <button className="btn success" type="submit" disabled={!valid}>Submit Registration</button>}
      </div>
      {!valid && <p className="help" role="status">Please complete this step correctly to continue.</p>}
    </form>
  </div>;
}
function ReviewRow({label,value}) {
  return <div className="review-row"><span>{label}</span><strong>{value||'—'}</strong></div>;
}

const BLANK_PROFILE={name:'',studentId:'',major:'',year:'',bio:''};
const MAJORS=['Computer Engineering','Computer Science','Software Engineering','Business Administration','Electrical Engineering','Other'];
function StudentProfileEditor(){
  const [form,setForm]=useState({...BLANK_PROFILE});
  const [photo,setPhoto]=useState(null);
  const [photoUrl,setPhotoUrl]=useState('');
  const [errors,setErrors]=useState({});
  const [submitted,setSubmitted]=useState(false);
  const [skillDraft,setSkillDraft]=useState('');
  const [skills,setSkills]=useState([]);
  const fileRef=useRef(null);

  useEffect(()=>{
    if(!photo){setPhotoUrl('');return;}
    const url=URL.createObjectURL(photo);
    setPhotoUrl(url);
    return ()=>URL.revokeObjectURL(url);
  },[photo]);

  function change(event){
    const {name,value}=event.target;
    setForm(prev=>({...prev,[name]:value}));
    setErrors(prev=>({...prev,[name]:undefined}));
    if(submitted)setSubmitted(false);
  }
  function updatePhoto(event){
    const file=event.target.files && event.target.files[0];
    if(!file){setPhoto(null);return;}
    if(!file.type.startsWith('image/')){
      setErrors(prev=>({...prev,photo:'Please select an image file.'}));
      setPhoto(null);
      if(fileRef.current)fileRef.current.value='';
      return;
    }
    setPhoto(file);
    setErrors(prev=>({...prev,photo:undefined}));
    if(submitted)setSubmitted(false);
  }
  function addSkill(){
    const value=skillDraft.trim();
    if(value && skills.length<10 && !skills.some(s=>s.toLowerCase()===value.toLowerCase()))setSkills(old=>[...old,value]);
    setSkillDraft('');
    if(submitted)setSubmitted(false);
  }
  function submit(event){
    event.preventDefault();
    const next={};
    if(!form.name.trim())next.name='Name is required.';
    if(!/^\d{10}$/.test(form.studentId))next.studentId='Student ID must contain exactly 10 digits.';
    if(!form.major)next.major='Choose your major.';
    if(!form.year)next.year='Choose your year.';
    if(!form.bio.trim())next.bio='Bio is required.';
    else if(Array.from(form.bio).length>=200)next.bio='Bio must be under 200 characters.';
    if(!photo)next.photo='Please upload your photo.';
    setErrors(next);
    if(Object.keys(next).length)return;
    console.log('Student Profile Editor submitted:', {...form,photoName:photo.name,skills:[...skills]});
    setSubmitted(true);
  }
  function reset(){
    setForm({...BLANK_PROFILE});
    setPhoto(null);
    setErrors({});
    setSubmitted(false);
    setSkillDraft('');
    setSkills([]);
    if(fileRef.current)fileRef.current.value='';
  }
  const bioCount=Array.from(form.bio).length;
  return <div>
    <div className="panel">
      <h3>Student Profile Editor</h3>
      <p className="muted">Complete all required fields and submit to see your profile card.</p>
      <form onSubmit={submit} noValidate>
        <Field id="profile-name" label="Full name *" error={errors.name}>
          <input id="profile-name" name="name" value={form.name} onChange={change} autoComplete="name" {...described('profile-name',errors.name)}/>
        </Field>
        <Field id="profile-id" label="Student ID *" error={errors.studentId} help="Exactly 10 digits, for example 2024123456.">
          <input id="profile-id" name="studentId" type="text" inputMode="numeric" maxLength="10" value={form.studentId} onChange={change} placeholder="2024123456" {...described('profile-id',errors.studentId)}/>
        </Field>
        <div className="two-col">
          <Field id="profile-major" label="Major *" error={errors.major}>
            <select id="profile-major" name="major" value={form.major} onChange={change} {...described('profile-major',errors.major)}>
              <option value="">Choose major</option>
              {MAJORS.map(major=><option value={major} key={major}>{major}</option>)}
            </select>
          </Field>
          <fieldset>
            <legend>Year (1–4) *</legend>
            {['1','2','3','4'].map(year=>
              <label className="option" key={year}>
                <input type="radio" name="year" value={year} checked={form.year===year} onChange={change}/> Year {year}
              </label>)}
            {errors.year && <p className="error" role="alert">{errors.year}</p>}
          </fieldset>
        </div>
        <Field id="profile-bio" label="Bio *" error={errors.bio} help="Write a short description of yourself. Under 200 characters.">
          <textarea id="profile-bio" name="bio" rows="5" maxLength="200" value={form.bio} onChange={change} {...described('profile-bio',errors.bio)} />
        </Field>
        <p className="counter" aria-live="polite"><span>Live bio count</span><strong>{bioCount} / 200</strong></p>
        <div className="progress-track"><div className="progress-fill" style={{width:bioCount/2+'%'}} /></div>
        <Field id="profile-photo" label="Photo *" error={errors.photo} help="Choose a photo from your computer. It will be previewed in the page.">
          <input id="profile-photo" ref={fileRef} type="file" accept="image/*" onChange={updatePhoto} {...described('profile-photo',errors.photo)}/>
        </Field>
        {photoUrl && <div className="actions"><img className="photo-preview" src={photoUrl} alt="Selected profile preview"/><span className="muted">{photo.name}</span></div>}
        <fieldset>
          <legend>Skills tags (optional bonus)</legend>
          <label className="field-label" htmlFor="skill-tag">Type a skill and press Enter to add it.</label>
          <div className="tag-input">
            <input id="skill-tag" value={skillDraft} onChange={e=>setSkillDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addSkill();}}} placeholder="e.g. React" maxLength="24"/>
            <button type="button" className="btn secondary" onClick={addSkill} disabled={!skillDraft.trim()}>Add</button>
          </div>
          {skills.length>0 && <div className="tags">{skills.map(skill=><span key={skill} className="tag">{skill}
            <button type="button" aria-label={'Remove '+skill} onClick={()=>{setSkills(old=>old.filter(s=>s!==skill));setSubmitted(false);}}>×</button>
          </span>)}</div>}
        </fieldset>
        <div className="actions">
          <button type="submit" className="btn success">Show Profile Preview</button>
          <button type="button" className="btn secondary" onClick={reset}>Reset Form</button>
        </div>
      </form>
    </div>
    {submitted && <section className="preview" aria-label="Profile Preview" role="status">
      <h3>Profile Preview</h3>
      <div className="profile-header">
        {photoUrl && <img className="photo-preview" src={photoUrl} alt="Student profile photo" />}
        <div className="profile-text">
          <h3>{form.name}</h3>
          <p>ID {form.studentId} · Year {form.year}</p>
          <p>{form.major}</p>
        </div>
      </div>
      <p className="muted">Bio ({bioCount} / 200)</p>
      <p className="preview-bio">{form.bio}</p>
      {skills.length>0 && <div className="tags">{skills.map(skill=><span key={skill} className="tag">{skill}</span>)}</div>}
      <p className="help">Preview only — this demo does not send or store your private data on a server.</p>
    </section>}
  </div>;
}

function App(){
  const ids=TASKS.map(t=>t.id);
  const currentFromHash=()=>ids.includes(window.location.hash.slice(1))?window.location.hash.slice(1):TASKS[0].id;
  const [active,setActive]=useState(currentFromHash);
  useEffect(()=>{
    function hashChanged(){setActive(currentFromHash());}
    window.addEventListener('hashchange',hashChanged);
    return ()=>window.removeEventListener('hashchange',hashChanged);
  },[]);
  const item=TASKS.find(task=>task.id===active)||TASKS[0];
  function choose(id){
    if(window.location.hash==='#'+id)setActive(id);
    else window.location.hash=id;
  }
  function renderTask(){
    switch(active){
      case 'character-counter': return <CharacterCounter/>;
      case 'contact-form': return <ContactForm/>;
      case 'skills-checklist': return <SkillsChecklist/>;
      case 'registration-wizard': return <MultiStepRegistration/>;
      case 'profile-editor': return <StudentProfileEditor/>;
      default: return <CharacterCounter/>;
    }
  }
  return <>
    <nav className="topbar" aria-label="Course site">
      <a className="logo" href="../index.html#week13">ERIC<span> / WEB PROGRAMMING</span></a>
      <a className="backlink" href="../index.html#week13">← All homework</a>
    </nav>
    <header className="header">
      <div className="eyebrow">Gachon University · Week 13 Monday</div>
      <h1>React Forms &amp; Controlled Components</h1>
      <p>Study Guide exercises, a three-step registration challenge, and a student profile homework. Select a task on the left to try it here.</p>
    </header>
    <div className="layout">
      <aside className="sidebar">
        <h2>Exercises</h2>
        <p className="nav-group">Study Guide</p>
        <div className="task-nav">{TASKS.slice(0,3).map(task=>
          <button type="button" key={task.id} className="task-tab" aria-current={task.id===active?'page':undefined} onClick={()=>choose(task.id)}>
            <span className="task-index">{task.number}</span>
            <span><span className="task-label">{task.title}</span><span className="task-note">{task.note}</span></span>
          </button>)}</div>
        <p className="nav-group">Challenge &amp; Homework</p>
        <div className="task-nav">{TASKS.slice(3).map(task=>
          <button type="button" key={task.id} className="task-tab" aria-current={task.id===active?'page':undefined} onClick={()=>choose(task.id)}>
            <span className="task-index">{task.number}</span>
            <span><span className="task-label">{task.title}</span><span className="task-note">{task.note}</span></span>
          </button>)}</div>
        <div className="sidebar-foot">5 React tasks · All work runs here on this page. No new tabs required.</div>
      </aside>
      <main className="workspace" id="task-workspace">
        <div className="workspace-head">
          <div><div className="eyebrow">{item.note}</div><h2>{item.title}</h2>
            <p>{item.kind==='Practice'?'Controlled inputs and live React state.':item.kind==='Challenge'?'A complete 3-step React registration wizard.':'Student information with validation and live profile preview.'}</p>
          </div>
          <span className={'badge '+item.kind.toLowerCase()}>{item.kind}</span>
        </div>
        {renderTask()}
      </main>
    </div>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
