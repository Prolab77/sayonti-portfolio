const academicProjects = [
  {title:'Facebook Influencer Content and Sylhet Flood Funding', area:'Communication Research', meta:'MSJ 1201 · Fall 2022', desc:'A qualitative research proposal examining how Facebook influencers used live videos, posts, photographs and campaign strategies to encourage humanitarian donations.', outcomes:['Research design and proposal writing','Qualitative content analysis','Literature review and sampling','Budget and timeline planning']},
  {title:'Break the Hurdles and Establish Equal Presence in Science', area:'Communication & Technology', meta:'MSJ 2101 · Spring 2023', desc:'An analytical essay on gender disparities in STEM and the role of digital technology, remote work and freelancing in creating inclusive opportunities.', outcomes:['Issue-based analysis','Evidence-based argumentation','Technology and social inclusion','Academic writing']},
  {title:'Mass Communication Theories and Media Development', area:'Mass Communication', meta:'MSJ 2201 · Fall 2023', desc:'An assignment connecting communication theories with media effects, innovation diffusion and the development of Bangladesh’s media industry.', outcomes:['Communication theories','Media-effects analysis','Bangladesh media history','Structured argument development']},
  {title:'Evaluation of the July 2024 Student and Public Uprising', area:'Social & Political Analysis', meta:'HUM 2214 · Fall 2024', desc:'A reflective analysis of a major contemporary movement through historical, social, civic and humanitarian perspectives.', outcomes:['Critical analysis','Civic and human-rights awareness','Balanced discussion','Research and interpretation']},
  {title:'Are Men and Women Treated Equally?', area:'Argumentative Writing', meta:'GEF 1201 · Fall 2024', desc:'An argumentative essay examining gender equality across social, educational, economic and professional contexts.', outcomes:['Persuasive writing','Logical organization','Critical reasoning','Inclusive communication']},
  {title:'Love Has No Gender', area:'Convergence Communication', meta:'MSJ 11214 · Spring 2023', desc:'A collaborative trashion show combining recycled materials, visual storytelling, sustainability and social-awareness messaging.', outcomes:['Creative communication','Sustainable design','Event production','Audience feedback and reflection']},
  {title:'13 Grains — Silent Video Art', area:'Video Art & Storytelling', meta:'MSJ 2202 · Summer 2025', desc:'A one-minute silent video-art concept exploring memory, grief and human fragility through symbolism, ambient sound and cinematic composition.', outcomes:['Visual metaphor','Concept development','Sound design','Pre-production planning']},
  {title:'Invisible Workers of the City', area:'Feature Reporting', meta:'MSJ 3151 · Spring 2026', desc:'A field-based feature report documenting the experiences of rickshaw pullers, sanitation workers, delivery riders, construction workers, domestic workers and street vendors.', outcomes:['Interviewing and field reporting','Human-interest storytelling','Data and expert-source integration','Labour-rights analysis']},
  {title:'Multimedia News Story on Digital Harassment', area:'Multimedia Journalism', meta:'Academic Project 09', desc:'A multimedia news package examining digital harassment through reporting, visual assets and platform-sensitive storytelling.', outcomes:['Multimedia reporting','Digital safety awareness','Visual structuring','Cross-platform storytelling']},
  {title:'Mobile Journalism Video Production', area:'Mobile Journalism', meta:'Academic Project 10', desc:'A mobile-first video production project focused on concise field storytelling, smartphone-based capture and efficient editing.', outcomes:['Mobile video production','Shot planning','On-location storytelling','Editing for digital audiences']},
  {title:'Persuasive Public Speech on River Pollution', area:'Public Speaking', meta:'Academic Project 11', desc:'A persuasive speech project addressing river pollution and using evidence, audience awareness and structured delivery to advocate environmental responsibility.', outcomes:['Public speaking','Persuasive structure','Environmental communication','Audience engagement']},
  {title:'Data Journalism: Conceptual Overview and Practical Understanding', area:'Data Journalism', meta:'Academic Project 12', desc:'A conceptual and practical exploration of using datasets, visualization and evidence to strengthen journalistic storytelling.', outcomes:['Data literacy','Visualization concepts','Evidence-led reporting','Interpretation of quantitative information']},
  {title:'Investigative Report Analysis', area:'Investigative Journalism', meta:'Academic Project 13', desc:'A critical analysis of investigative reporting methods, evidence, source development and accountability journalism.', outcomes:['Investigative methods','Source evaluation','Evidence analysis','Public-interest reporting']},
  {title:'Fact-Checking Report on Online Misinformation', area:'Fact-Checking', meta:'Academic Project 14', desc:'A fact-check report evaluating a viral online claim through source verification, evidence comparison and transparent conclusion writing.', outcomes:['Verification workflow','Open-source research','Claim assessment','Misinformation reporting']}
];
const internshipProjects = [
  ['Alleged Assault on Former Army Member','Crime & Political News','Prepared a balanced OOV script using the district correspondent’s report, responses from accused parties and the police statement.'],
  ['59 Years Without a Permanent Bridge','Development & Public Interest','Edited a field report on a fragile bamboo footbridge and the risks faced by residents, children, women and older people.'],
  ['Missing Child Found Dead After Ransom Demand','Crime News','Organized a complex timeline into a concise and accurate broadcast script.'],
  ['Bangladeshi Student Murdered in Cyprus','International Crime News','Condensed kidnapping, ransom, police investigation and arrest developments into chronological OOV format.'],
  ['Three Bodies Recovered from the Turag River','Verification & Misinformation','Separated verified information from social-media rumours and emphasized police-confirmed facts.'],
  ['Government Culvert Occupation and Waterlogging','Public Interest News','Presented residents’ allegations, the accused person’s response and the local administration’s statement fairly.'],
  ['Khulna Schoolgirl Murder Investigation','Crime & Legal Reporting','Handled a sensitive case involving a minor, legal proceedings and a confessional statement without sensationalism.'],
  ['Teesta Water Level Near Danger Mark','Environment & Disaster News','Translated technical water-level and barrage information into clear public-safety reporting.'],
  ['Badminton Builds Community Bonds Abroad','Community Feature','Created an engaging OOV story about expatriate community connection and healthy living through sport.'],
  ['Physiotherapy Association Pays Tribute','Institutional News','Summarized ceremonial activities, official statements and future commitments for broadcast.'],
  ['Main Accused Appears at Political Gathering','Crime & Political News','Distinguished allegations from confirmed information and maintained careful attribution.'],
  ['Four Injured After Alleged Extortion Refusal','Crime News','Edited emotionally charged material into neutral, legally responsible and balanced reporting.']
].map((p,i)=>({title:p[0],area:p[1],meta:`Kalbela Internship · Project ${String(i+1).padStart(2,'0')}`,desc:p[2],outcomes:['Broadcast scriptwriting','Editorial judgment','Accuracy and attribution','Newsroom deadline management']}));

const grid=document.getElementById('projectGrid');
const modal=document.getElementById('projectModal');
const modalContent=document.getElementById('modalContent');
function render(filter='all'){
  const items=[];
  if(filter!=='internship') academicProjects.forEach((p,i)=>items.push({...p,type:'academic',index:i}));
  if(filter!=='academic') internshipProjects.forEach((p,i)=>items.push({...p,type:'internship',index:i}));
  grid.innerHTML=items.map(p=>`<article class="project-card" data-type="${p.type}" data-index="${p.index}"><div><span class="tag">${p.type.toUpperCase()} · ${p.area.toUpperCase()}</span><h3>${p.title}</h3><p>${p.desc}</p></div><span class="arrow">↗</span></article>`).join('');
  document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>openProject(card.dataset.type,+card.dataset.index)));
}
function openProject(type,index){
  const p=type==='academic'?academicProjects[index]:internshipProjects[index];
  modalContent.innerHTML=`<div class="modal-body"><span class="tag">${type.toUpperCase()} · ${p.area.toUpperCase()}</span><h2>${p.title}</h2><div class="meta">${p.meta}</div><p>${p.desc}</p><h4>Key learning and outcomes</h4><ul>${p.outcomes.map(x=>`<li>${x}</li>`).join('')}</ul><p><a class="text-link" href="documents/${type==='academic'?'academic-portfolio.pdf':'internship-report.pdf'}" target="_blank" rel="noopener">Open the full report →</a></p></div>`;
  modal.showModal();
}
render();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');render(btn.dataset.filter)}));
document.querySelector('.modal-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openProject('academic',+el.dataset.project)));
document.querySelectorAll('[data-intern]').forEach(el=>el.addEventListener('click',()=>openProject('internship',+el.dataset.intern)));
document.querySelectorAll('[data-published]').forEach(el=>el.addEventListener('click',()=>openProject('internship',+el.dataset.published)));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(modal.open)modal.close();nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}});
