// ── Appointment Scheduling ──────────────────────────────────────────────────
const DOCTORS_APT = [
  { id:1,  name:"Dr. Sarah Mitchell",   spec:"Cardiology",        emoji:"👩‍⚕️", fee:150 },
  { id:2,  name:"Dr. James Ortega",     spec:"Neurology",         emoji:"👨‍⚕️", fee:180 },
  { id:3,  name:"Dr. Priya Sharma",     spec:"Pediatrics",        emoji:"👩‍⚕️", fee:120 },
  { id:4,  name:"Dr. Robert Chen",      spec:"Orthopedics",       emoji:"👨‍⚕️", fee:160 },
  { id:5,  name:"Dr. Amara Okafor",     spec:"Dermatology",       emoji:"👩‍⚕️", fee:130 },
  { id:6,  name:"Dr. William Turner",   spec:"Oncology",          emoji:"👨‍⚕️", fee:220 },
  { id:7,  name:"Dr. Li Wei",           spec:"Ophthalmology",     emoji:"👨‍⚕️", fee:140 },
  { id:8,  name:"Dr. Maria Gonzalez",   spec:"Gynecology",        emoji:"👩‍⚕️", fee:145 },
  { id:9,  name:"Dr. Ahmed Hassan",     spec:"General Medicine",  emoji:"👨‍⚕️", fee:80  },
  { id:10, name:"Dr. Rachel Kim",       spec:"Psychiatry",        emoji:"👩‍⚕️", fee:170 },
  { id:11, name:"Dr. Carlos Rivera",    spec:"ENT",               emoji:"👨‍⚕️", fee:135 },
  { id:12, name:"Dr. Fatima Al-Rashid", spec:"Endocrinology",     emoji:"👩‍⚕️", fee:155 },
];

const TIME_SLOTS = [
  "8:00 AM","8:30 AM","9:00 AM","9:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","12:00 PM","12:30 PM","2:00 PM","2:30 PM",
  "3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM",
];

// Simulated booked slots per date
function getBookedSlots(dateStr, doctorId) {
  const seed = (dateStr + doctorId).split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  return TIME_SLOTS.filter((_,i)=>((seed*31+i*17)%7===0||( seed*13+i*11)%5===0));
}

let aptState = {
  doctorId: null,
  date: null,
  slot: null,
  type: 'in-person',
};

function populateDoctorSelect() {
  const sel = document.getElementById('apt-doctor');
  if(!sel) return;
  DOCTORS_APT.forEach(d=>{
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.emoji} ${d.name} — ${d.spec}`;
    sel.appendChild(opt);
  });
  // Pre-select from URL param
  const params = new URLSearchParams(location.search);
  const pre = params.get('doctor');
  if(pre) { sel.value = pre; onDoctorChange(); }
}

function onDoctorChange() {
  const sel = document.getElementById('apt-doctor');
  aptState.doctorId = +sel.value;
  aptState.slot = null;
  const doc = DOCTORS_APT.find(d=>d.id===aptState.doctorId);
  const info = document.getElementById('doctor-info');
  if(doc && info){
    info.style.display='block';
    info.querySelector('.di-name').textContent = doc.name;
    info.querySelector('.di-spec').textContent = doc.spec;
    info.querySelector('.di-fee').textContent  = `$${doc.fee} consultation fee`;
    info.querySelector('.di-emoji').textContent= doc.emoji;
  }
  renderCalendar();
  renderSlots();
  updateSummary();
}

// ── Calendar ──
let calDate = new Date();
calDate.setDate(1);

function renderCalendar() {
  const cal = document.getElementById('apt-calendar');
  if(!cal) return;
  const today = new Date(); today.setHours(0,0,0,0);
  const month = calDate.getMonth();
  const year  = calDate.getFullYear();
  const firstDay = new Date(year,month,1).getDay();
  const daysInMonth = new Date(year,month+1,0).getDate();

  document.getElementById('cal-title').textContent = new Date(year,month).toLocaleDateString('en-US',{month:'long',year:'numeric'});
  const days = cal.querySelector('.calendar-days');
  days.innerHTML = '';

  for(let i=0;i<firstDay;i++) days.innerHTML += `<div class="cal-day disabled"></div>`;
  for(let d=1;d<=daysInMonth;d++){
    const date = new Date(year,month,d);
    date.setHours(0,0,0,0);
    const isPast    = date < today;
    const isToday   = date.getTime()===today.getTime();
    const dateStr   = date.toISOString().split('T')[0];
    const isSelected= dateStr===aptState.date;
    days.innerHTML += `<div class="cal-day${isPast?' disabled':''}${isToday?' today':''}${isSelected?' selected':''} has-slots"
      ${!isPast?`onclick="selectDate('${dateStr}')" title="${dateStr}"`:''}>
      ${d}</div>`;
  }
}

function prevMonth(){ calDate.setMonth(calDate.getMonth()-1); renderCalendar(); }
function nextMonth(){ calDate.setMonth(calDate.getMonth()+1); renderCalendar(); }

function selectDate(dateStr) {
  aptState.date = dateStr;
  aptState.slot = null;
  renderCalendar();
  renderSlots();
  updateSummary();
}

// ── Time Slots ──
function renderSlots() {
  const wrap = document.getElementById('slots-wrap');
  const grid = document.getElementById('slots-grid');
  if(!grid) return;
  if(!aptState.date || !aptState.doctorId){ wrap.style.display='none'; return; }
  wrap.style.display='block';
  const booked = getBookedSlots(aptState.date, aptState.doctorId);
  grid.innerHTML = TIME_SLOTS.map(slot => {
    const isBooked   = booked.includes(slot);
    const isSelected = slot===aptState.slot;
    return `<button class="slot-btn${isBooked?' booked':isSelected?' selected':''}"
      ${isBooked?'disabled':''}
      onclick="selectSlot('${slot}')">${slot}</button>`;
  }).join('');
  document.getElementById('selected-date-label').textContent =
    new Date(aptState.date+'T00:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
}

function selectSlot(slot) {
  aptState.slot = slot;
  renderSlots();
  updateSummary();
}

// ── Summary ──
function updateSummary() {
  const doc  = DOCTORS_APT.find(d=>d.id===aptState.doctorId);
  const hasAll = doc && aptState.date && aptState.slot;
  document.getElementById('summary-card').style.display = hasAll ? 'block' : 'none';
  if(!hasAll) return;
  document.getElementById('sum-doctor').textContent = doc.name;
  document.getElementById('sum-spec').textContent   = doc.spec;
  document.getElementById('sum-date').textContent   = new Date(aptState.date+'T00:00:00').toLocaleDateString('en-US',{dateStyle:'full'});
  document.getElementById('sum-slot').textContent   = aptState.slot;
  document.getElementById('sum-type').textContent   = aptState.type==='in-person'?'In-Person Visit':'Video Consultation';
  document.getElementById('sum-fee').textContent    = `$${doc.fee}`;
}

// ── Book ──
function bookAppointment(e) {
  e.preventDefault();
  const doc = DOCTORS_APT.find(d=>d.id===aptState.doctorId);
  if(!doc||!aptState.date||!aptState.slot){ Toast.show('Please complete all fields','danger'); return; }
  const patName = document.getElementById('apt-patient-name')?.value?.trim();
  if(!patName){ Toast.show('Please enter patient name','danger'); return; }
  const aptId = 'APT-'+Date.now().toString(36).toUpperCase();
  document.getElementById('apt-id-val').textContent     = aptId;
  document.getElementById('apt-doc-val').textContent    = doc.name;
  document.getElementById('apt-date-val').textContent   = new Date(aptState.date+'T00:00:00').toLocaleDateString('en-US',{dateStyle:'full'});
  document.getElementById('apt-time-val').textContent   = aptState.slot;
  document.getElementById('apt-patient-val').textContent= patName;
  document.getElementById('apt-form-wrap').style.display   = 'none';
  document.getElementById('apt-success-wrap').style.display= 'block';
  Toast.show('Appointment booked successfully!','success',5000);
}

document.addEventListener('DOMContentLoaded',()=>{
  populateDoctorSelect();
  renderCalendar();
  document.getElementById('apt-doctor')?.addEventListener('change', onDoctorChange);
  document.getElementById('prev-month')?.addEventListener('click', prevMonth);
  document.getElementById('next-month')?.addEventListener('click', nextMonth);
  document.getElementById('apt-form')?.addEventListener('submit', bookAppointment);
  document.querySelectorAll('.type-btn').forEach(btn=>{
    btn.addEventListener('click',function(){
      document.querySelectorAll('.type-btn').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      aptState.type = this.dataset.type;
      updateSummary();
    });
  });
  document.getElementById('btn-new-apt')?.addEventListener('click',()=>{
    document.getElementById('apt-form-wrap').style.display   = 'block';
    document.getElementById('apt-success-wrap').style.display= 'none';
    aptState = { doctorId:null, date:null, slot:null, type:'in-person' };
    document.getElementById('apt-form')?.reset();
    document.getElementById('summary-card').style.display='none';
    document.getElementById('doctor-info').style.display='none';
    document.getElementById('slots-wrap').style.display='none';
  });
});
