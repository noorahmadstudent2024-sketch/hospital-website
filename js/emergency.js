// ── Emergency Page ──────────────────────────────────────────────────────────
const CONTACTS = [
  { name:'Emergency Dispatch',    role:'24/7 Emergency',         phone:'911',          icon:'🚨', color:'#fef2f2', iconBg:'#fee2e2' },
  { name:'Hospital Main Line',    role:'Reception & Information',phone:'(800) 555-0100',icon:'🏥', color:'#eff6ff', iconBg:'#dbeafe' },
  { name:'ICU Ward',              role:'Intensive Care Unit',    phone:'(800) 555-0111',icon:'🫀', color:'#fef2f2', iconBg:'#fee2e2' },
  { name:'Ambulance Services',    role:'Medical Transport',      phone:'(800) 555-0122',icon:'🚑', color:'#fffbeb', iconBg:'#fef3c7' },
  { name:'Poison Control',        role:'Toxicology Helpline',    phone:'1-800-222-1222',icon:'☠️', color:'#f0fdf4', iconBg:'#dcfce7' },
  { name:'Mental Health Crisis',  role:'Psychiatric Emergency',  phone:'988',           icon:'🧠', color:'#fdf4ff', iconBg:'#f3e8ff' },
  { name:'Pediatric Emergency',   role:'Children\'s Emergency',  phone:'(800) 555-0133',icon:'👶', color:'#ecfdf5', iconBg:'#d1fae5' },
  { name:'Cardiology On-Call',    role:'Cardiac Emergency',      phone:'(800) 555-0144',icon:'❤️', color:'#fef2f2', iconBg:'#fee2e2' },
  { name:'Neurology On-Call',     role:'Stroke / Brain Emergency',phone:'(800) 555-0155',icon:'🧬',color:'#ede9fe', iconBg:'#ddd6fe' },
  { name:'Pharmacy 24/7',         role:'Medication Queries',     phone:'(800) 555-0166',icon:'💊', color:'#eff6ff', iconBg:'#bfdbfe' },
  { name:'Blood Bank',            role:'Emergency Blood Supply',  phone:'(800) 555-0177',icon:'🩸', color:'#fef2f2', iconBg:'#fee2e2' },
  { name:'Surgical On-Call',      role:'Emergency Surgery',       phone:'(800) 555-0188',icon:'🔪', color:'#fff7ed', iconBg:'#fed7aa' },
];

const TIPS = [
  { icon:'💊', title:'Medication Overdose',   steps:['Call 911 immediately','Do NOT induce vomiting unless instructed','Note the medication & amount taken','Stay with the person until help arrives'] },
  { icon:'❤️', title:'Cardiac Arrest',        steps:['Call 911','Start CPR – 100-120 chest compressions/min','Use AED if available','Continue until emergency help arrives'] },
  { icon:'🫁', title:'Choking (Heimlich)',     steps:['Ask "Are you choking?"','Stand behind person, make fist above navel','Give 5 upward thrusts','Repeat until object is dislodged or 911 arrives'] },
  { icon:'🩸', title:'Severe Bleeding',        steps:['Apply firm pressure with clean cloth','Elevate the injured limb above the heart','Do NOT remove cloth – add more if needed','Call 911 if bleeding doesn\'t stop in 10 min'] },
  { icon:'🧠', title:'Stroke (FAST)',          steps:['F – Face drooping?','A – Arm weakness?','S – Speech difficulty?','T – Time to call 911 immediately!'] },
  { icon:'🔥', title:'Burns',                  steps:['Remove from heat source safely','Run cool water over burn (10+ minutes)','Do NOT use ice or butter','Cover with clean bandage – call 911 for serious burns'] },
];

function renderContacts() {
  const grid = document.getElementById('contacts-grid');
  if(!grid) return;
  grid.innerHTML = CONTACTS.map(c=>`
    <div class="contact-card" style="border-left:4px solid ${c.iconBg}">
      <div class="contact-icon" style="background:${c.iconBg}">${c.icon}</div>
      <div>
        <div class="contact-name">${c.name}</div>
        <div class="contact-role">${c.role}</div>
        <a href="tel:${c.phone.replace(/[^\d+]/g,'')}" class="contact-phone">📞 ${c.phone}</a>
      </div>
    </div>`).join('');
}

function renderTips() {
  const grid = document.getElementById('tips-grid');
  if(!grid) return;
  grid.innerHTML = TIPS.map(t=>`
    <div class="card">
      <div class="card-header">
        <h3>${t.icon} ${t.title}</h3>
      </div>
      <div class="card-body" style="padding:16px">
        <ol style="padding-left:18px;display:flex;flex-direction:column;gap:8px">
          ${t.steps.map(s=>`<li style="font-size:14px;color:var(--txt-2)">${s}</li>`).join('')}
        </ol>
      </div>
    </div>`).join('');
}

// Search contacts
function searchContacts() {
  const q = document.getElementById('contact-search')?.value?.toLowerCase()||'';
  const grid = document.getElementById('contacts-grid');
  if(!grid) return;
  const filtered = CONTACTS.filter(c=>c.name.toLowerCase().includes(q)||c.role.toLowerCase().includes(q)||c.phone.includes(q));
  if(!q){ renderContacts(); return; }
  grid.innerHTML = filtered.length
    ? filtered.map(c=>`
        <div class="contact-card" style="border-left:4px solid ${c.iconBg}">
          <div class="contact-icon" style="background:${c.iconBg}">${c.icon}</div>
          <div>
            <div class="contact-name">${c.name}</div>
            <div class="contact-role">${c.role}</div>
            <a href="tel:${c.phone.replace(/[^\d+]/g,'')}" class="contact-phone">📞 ${c.phone}</a>
          </div>
        </div>`).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted)">No contacts found for "${q}"</div>`;
}

document.addEventListener('DOMContentLoaded',()=>{
  renderContacts();
  renderTips();
  document.getElementById('contact-search')?.addEventListener('input', searchContacts);
});
