// ── Departments ─────────────────────────────────────────────────────────────
const DEPARTMENTS = [
  { id:'cardiology',   name:'Cardiology',         icon:'❤️',  floor:'3rd Floor, Wing A', doctors:6,  beds:40,  head:'Dr. Sarah Mitchell',   color:'#fee2e2', desc:'Comprehensive care for heart and cardiovascular diseases including diagnosis, treatment, and prevention of heart conditions.' },
  { id:'neurology',    name:'Neurology',           icon:'🧠',  floor:'4th Floor, Wing B', doctors:5,  beds:30,  head:'Dr. James Ortega',     color:'#ede9fe', desc:'Specialized treatment of disorders of the brain, spinal cord, nerves, and muscles including strokes, epilepsy, and Parkinson\'s.' },
  { id:'pediatrics',   name:'Pediatrics',          icon:'👶',  floor:'2nd Floor, Wing C', doctors:8,  beds:50,  head:'Dr. Priya Sharma',     color:'#ecfdf5', desc:'Complete healthcare for infants, children, and adolescents. Our child-friendly environment ensures comfortable care.' },
  { id:'orthopedics',  name:'Orthopedics',         icon:'🦴',  floor:'2nd Floor, Wing A', doctors:7,  beds:45,  head:'Dr. Robert Chen',      color:'#fff7ed', desc:'Treatment of musculoskeletal conditions including fractures, joint replacements, sports injuries, and spine disorders.' },
  { id:'oncology',     name:'Oncology',            icon:'🎗️',  floor:'5th Floor, Wing A', doctors:9,  beds:60,  head:'Dr. William Turner',   color:'#f0fdf4', desc:'Advanced cancer diagnosis and treatment including chemotherapy, radiation therapy, immunotherapy, and surgical oncology.' },
  { id:'emergency',    name:'Emergency & Trauma',  icon:'🚨',  floor:'Ground Floor',      doctors:12, beds:20,  head:'Dr. Marcus Webb',      color:'#fef2f2', desc:'24/7 emergency care for life-threatening conditions, trauma, and critical injuries with rapid response teams.' },
  { id:'gynecology',   name:'Gynecology & Obs.',   icon:'🌸',  floor:'3rd Floor, Wing C', doctors:6,  beds:35,  head:'Dr. Maria Gonzalez',   color:'#fdf4ff', desc:'Complete women\'s healthcare including prenatal care, delivery, reproductive health, and gynecological surgeries.' },
  { id:'dermatology',  name:'Dermatology',         icon:'✨',  floor:'1st Floor, Wing B', doctors:4,  beds:15,  head:'Dr. Amara Okafor',     color:'#fffbeb', desc:'Diagnosis and treatment of skin, hair, and nail conditions. Includes cosmetic dermatology and laser treatments.' },
  { id:'psychiatry',   name:'Psychiatry & Mental', icon:'🧘',  floor:'5th Floor, Wing B', doctors:5,  beds:25,  head:'Dr. Rachel Kim',       color:'#f5f3ff', desc:'Comprehensive mental health services including therapy, medication management, and in-patient psychiatric care.' },
  { id:'ent',          name:'ENT',                 icon:'👂',  floor:'1st Floor, Wing A', doctors:4,  beds:20,  head:'Dr. Carlos Rivera',    color:'#e0f2fe', desc:'Ear, nose and throat care including hearing disorders, sinus problems, throat conditions, and head & neck surgeries.' },
  { id:'ophthalmology',name:'Ophthalmology',       icon:'👁️',  floor:'1st Floor, Wing C', doctors:4,  beds:18,  head:'Dr. Li Wei',           color:'#ecfeff', desc:'Complete eye care from routine exams to complex surgeries including cataract, glaucoma, and retinal procedures.' },
  { id:'radiology',    name:'Radiology & Imaging', icon:'🔬',  floor:'Basement Level',    doctors:6,  beds:0,   head:'Dr. Nina Patel',       color:'#f8fafc', desc:'Advanced diagnostic imaging including MRI, CT scan, X-ray, ultrasound, and PET scans with rapid reporting.' },
];

let activeDept = null;

function renderDeptCards() {
  const grid = document.getElementById('dept-grid');
  if(!grid) return;
  grid.innerHTML = DEPARTMENTS.map(d => `
    <div class="dept-card${activeDept===d.id?' active-dept':''}" onclick="showDept('${d.id}')">
      <div class="dept-icon">${d.icon}</div>
      <div class="dept-name">${d.name}</div>
      <div class="dept-info">${d.floor}</div>
      <span class="dept-count">${d.doctors} Doctors${d.beds>0?` · ${d.beds} Beds`:''}</span>
    </div>`).join('');
}

function showDept(id) {
  activeDept = id;
  renderDeptCards();
  const d = DEPARTMENTS.find(x=>x.id===id);
  const panel = document.getElementById('dept-detail');
  if(!panel||!d) return;
  panel.style.display='block';
  panel.style.background=d.color||'#fff';
  panel.innerHTML = `
    <div class="card-header" style="background:${d.color||'var(--primary-l)'}">
      <div style="display:flex;align-items:center;gap:12px">
        <span style="font-size:36px">${d.icon}</span>
        <div>
          <h3 style="font-size:18px">${d.name}</h3>
          <p style="font-size:13px;color:var(--muted)">${d.floor}</p>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="closeDept()">✕ Close</button>
    </div>
    <div class="card-body">
      <p style="color:var(--txt-2);margin-bottom:20px">${d.desc}</p>
      <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">
        <div class="stat-card" style="padding:16px">
          <div class="stat-icon blue">👨‍⚕️</div>
          <div><div class="stat-val">${d.doctors}</div><div class="stat-lbl">Doctors</div></div>
        </div>
        ${d.beds>0?`<div class="stat-card" style="padding:16px">
          <div class="stat-icon green">🛏️</div>
          <div><div class="stat-val">${d.beds}</div><div class="stat-lbl">Beds</div></div>
        </div>`:''}
        <div class="stat-card" style="padding:16px">
          <div class="stat-icon sky">⭐</div>
          <div><div class="stat-val">4.8</div><div class="stat-lbl">Rating</div></div>
        </div>
      </div>
      <div class="alert alert-info" style="margin-bottom:16px">
        <span class="alert-icon">👨‍⚕️</span>
        <div><strong>Department Head:</strong> ${d.head}</div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a href="appointments.html" class="btn btn-primary">Book Appointment</a>
        <a href="doctors.html?dept=${d.id}" class="btn btn-outline">View Doctors</a>
      </div>
    </div>`;
  panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}

function closeDept() {
  activeDept = null;
  renderDeptCards();
  document.getElementById('dept-detail').style.display='none';
}

document.addEventListener('DOMContentLoaded', ()=>{ renderDeptCards(); });
