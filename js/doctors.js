// ── Doctor Directory ────────────────────────────────────────────────────────
const DOCTORS = [
  { id:1, name:"Dr. Sarah Mitchell",   spec:"Cardiology",      dept:"Heart & Vascular", exp:14, rating:4.9, reviews:312, avail:"available",  emoji:"👩‍⚕️", fee:150, schedule:["Mon","Wed","Fri"], next:"Today 2:00 PM" },
  { id:2, name:"Dr. James Ortega",     spec:"Neurology",       dept:"Brain & Spine",    exp:18, rating:4.8, reviews:276, avail:"available",  emoji:"👨‍⚕️", fee:180, schedule:["Tue","Thu","Sat"], next:"Tomorrow 10:00 AM" },
  { id:3, name:"Dr. Priya Sharma",     spec:"Pediatrics",      dept:"Child Health",     exp:9,  rating:4.9, reviews:418, avail:"available",  emoji:"👩‍⚕️", fee:120, schedule:["Mon","Tue","Thu"], next:"Today 4:30 PM" },
  { id:4, name:"Dr. Robert Chen",      spec:"Orthopedics",     dept:"Bone & Joint",     exp:22, rating:4.7, reviews:203, avail:"busy",       emoji:"👨‍⚕️", fee:160, schedule:["Wed","Fri"],      next:"Wednesday 9:00 AM" },
  { id:5, name:"Dr. Amara Okafor",     spec:"Dermatology",     dept:"Skin & Hair",      exp:11, rating:4.8, reviews:389, avail:"available",  emoji:"👩‍⚕️", fee:130, schedule:["Mon","Wed","Sat"], next:"Today 5:00 PM" },
  { id:6, name:"Dr. William Turner",   spec:"Oncology",        dept:"Cancer Care",      exp:25, rating:4.9, reviews:167, avail:"available",  emoji:"👨‍⚕️", fee:220, schedule:["Tue","Thu"],      next:"Tomorrow 11:00 AM" },
  { id:7, name:"Dr. Li Wei",           spec:"Ophthalmology",   dept:"Eye Care",         exp:13, rating:4.7, reviews:245, avail:"offline",    emoji:"👨‍⚕️", fee:140, schedule:["Mon","Thu","Sat"], next:"Thursday 2:00 PM" },
  { id:8, name:"Dr. Maria Gonzalez",   spec:"Gynecology",      dept:"Women's Health",   exp:16, rating:4.9, reviews:501, avail:"available",  emoji:"👩‍⚕️", fee:145, schedule:["Mon","Tue","Fri"], next:"Today 3:00 PM" },
  { id:9, name:"Dr. Ahmed Hassan",     spec:"General Medicine",dept:"General OPD",      exp:8,  rating:4.6, reviews:623, avail:"available",  emoji:"👨‍⚕️", fee:80,  schedule:["Mon-Sat"],        next:"Today 1:00 PM" },
  { id:10,name:"Dr. Rachel Kim",       spec:"Psychiatry",      dept:"Mental Health",    exp:12, rating:4.8, reviews:188, avail:"busy",       emoji:"👩‍⚕️", fee:170, schedule:["Tue","Thu","Fri"], next:"Friday 10:00 AM" },
  { id:11,name:"Dr. Carlos Rivera",    spec:"ENT",             dept:"Ear Nose Throat",  exp:17, rating:4.7, reviews:292, avail:"available",  emoji:"👨‍⚕️", fee:135, schedule:["Mon","Wed","Fri"], next:"Wednesday 11:00 AM" },
  { id:12,name:"Dr. Fatima Al-Rashid", spec:"Endocrinology",   dept:"Diabetes & Thyroid",exp:15,rating:4.8,reviews:224, avail:"available",  emoji:"👩‍⚕️", fee:155, schedule:["Tue","Thu","Sat"], next:"Tomorrow 9:30 AM" },
];

const availColors = { available:'green', busy:'yellow', offline:'red' };
const availLabels = { available:'Available', busy:'Busy Now', offline:'Offline' };

function renderDoctorCard(doc) {
  return `
  <div class="doctor-card" data-id="${doc.id}" data-spec="${doc.spec}" data-avail="${doc.avail}">
    <div class="doc-banner"></div>
    <div class="doc-avatar">${doc.emoji}</div>
    <div class="doc-body">
      <div class="doc-name">${doc.name}</div>
      <div class="doc-spec">${doc.spec}</div>
      <div class="doc-dept">${doc.dept}</div>
      <div class="doc-meta">
        <div class="doc-meta-item">🏆 ${doc.exp} yrs exp</div>
        <div class="doc-meta-item doc-rating">
          <span class="stars">${'★'.repeat(Math.floor(doc.rating))}${'☆'.repeat(5-Math.floor(doc.rating))}</span>
          <span>${doc.rating}</span>
          <span style="color:var(--muted)">(${doc.reviews})</span>
        </div>
        <div class="doc-meta-item">💵 $${doc.fee}/visit</div>
        <div class="doc-avail">
          <span class="avail-dot ${availColors[doc.avail]}"></span>
          ${availLabels[doc.avail]}
        </div>
      </div>
      <div style="font-size:12px;color:var(--muted);margin-bottom:4px">🗓 ${doc.schedule.join(' · ')}</div>
      <div style="font-size:12px;font-weight:600;color:var(--success)">⏱ Next: ${doc.next}</div>
      <div class="doc-actions">
        <a href="appointments.html?doctor=${doc.id}" class="btn btn-primary btn-sm" style="flex:1;justify-content:center">Book Appointment</a>
        <button class="btn btn-ghost btn-sm" onclick="showDoctorProfile(${doc.id})">Profile</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(list) {
  const grid = document.getElementById('docs-grid');
  const count = document.getElementById('docs-count');
  if(!grid) return;
  grid.innerHTML = list.length
    ? list.map(renderDoctorCard).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--muted)">
        <div style="font-size:48px;margin-bottom:12px">🔍</div>
        <h3 style="margin-bottom:6px">No doctors found</h3>
        <p>Try a different filter or search term.</p>
       </div>`;
  if(count) count.textContent = `${list.length} doctor${list.length!==1?'s':''} found`;
}

function filterDoctors() {
  const spec   = document.getElementById('spec-filter')?.value || 'all';
  const avail  = document.getElementById('avail-filter')?.value || 'all';
  const search = (document.getElementById('doc-search')?.value || '').toLowerCase();
  const list = DOCTORS.filter(d =>
    (spec==='all'  || d.spec===spec) &&
    (avail==='all' || d.avail===avail) &&
    (d.name.toLowerCase().includes(search) || d.spec.toLowerCase().includes(search) || d.dept.toLowerCase().includes(search))
  );
  renderGrid(list);
}

function showDoctorProfile(id) {
  const d = DOCTORS.find(x=>x.id===id);
  if(!d) return;
  const modal = document.getElementById('doc-modal');
  if(!modal) return;
  modal.querySelector('.modal-body').innerHTML = `
    <div style="text-align:center;margin-bottom:20px">
      <div style="font-size:64px;margin-bottom:8px">${d.emoji}</div>
      <h2 style="margin-bottom:4px">${d.name}</h2>
      <p style="color:var(--primary);font-weight:600">${d.spec} · ${d.dept}</p>
    </div>
    <div class="form-grid form-grid-2" style="gap:12px;margin-bottom:20px">
      <div class="alert alert-info"><div><strong>Experience</strong><br>${d.exp} years</div></div>
      <div class="alert alert-success"><div><strong>Rating</strong><br>${d.rating}/5 (${d.reviews} reviews)</div></div>
      <div class="alert alert-warning"><div><strong>Consultation Fee</strong><br>$${d.fee} per visit</div></div>
      <div class="alert alert-${d.avail==='available'?'success':d.avail==='busy'?'warning':'danger'}">
        <div><strong>Status</strong><br>${availLabels[d.avail]}</div>
      </div>
    </div>
    <p><strong>Schedule:</strong> ${d.schedule.join(', ')}</p>
    <p style="margin-top:8px"><strong>Next Available:</strong> <span style="color:var(--success);font-weight:700">${d.next}</span></p>
    <a href="appointments.html?doctor=${d.id}" class="btn btn-primary btn-full" style="margin-top:20px">Book Appointment</a>`;
  modal.classList.add('open');
}

document.addEventListener('DOMContentLoaded', () => {
  renderGrid(DOCTORS);
  ['spec-filter','avail-filter','doc-search'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', filterDoctors);
    document.getElementById(id)?.addEventListener('change', filterDoctors);
  });
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', function(){
      document.querySelectorAll('.filter-tab').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      const s = document.getElementById('spec-filter');
      if(s){ s.value = this.dataset.spec || 'all'; filterDoctors(); }
    });
  });
  const modalClose = document.querySelectorAll('[data-close-modal]');
  modalClose.forEach(btn => btn.addEventListener('click', ()=>{
    document.getElementById('doc-modal')?.classList.remove('open');
  }));
  document.getElementById('doc-modal')?.addEventListener('click', function(e){
    if(e.target===this) this.classList.remove('open');
  });
});
