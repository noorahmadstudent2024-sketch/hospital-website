// ── Patient Registration ────────────────────────────────────────────────────
const validators = {
  required: v => v.trim() !== '',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: v => /^[\d\s\-\+\(\)]{7,15}$/.test(v),
  dob: v => { const d=new Date(v); const now=new Date(); return d<now && (now-d)/(365.25*86400000)<=120; },
  minLen: n => v => v.trim().length >= n,
  zip: v => /^\d{5}(-\d{4})?$/.test(v),
  idNum: v => /^[A-Z0-9\-]{4,20}$/i.test(v.trim()),
};

const rules = {
  firstName:   [{ fn:validators.required,      msg:'First name is required' },
                { fn:validators.minLen(2),      msg:'Minimum 2 characters' }],
  lastName:    [{ fn:validators.required,      msg:'Last name is required' }],
  dob:         [{ fn:validators.required,      msg:'Date of birth is required' },
                { fn:validators.dob,           msg:'Please enter a valid date of birth' }],
  gender:      [{ fn:validators.required,      msg:'Please select gender' }],
  phone:       [{ fn:validators.required,      msg:'Phone number is required' },
                { fn:validators.phone,         msg:'Enter a valid phone number' }],
  email:       [{ fn:v=>!v||validators.email(v), msg:'Enter a valid email address' }],
  address:     [{ fn:validators.required,      msg:'Address is required' }],
  city:        [{ fn:validators.required,      msg:'City is required' }],
  bloodGroup:  [{ fn:validators.required,      msg:'Please select blood group' }],
  emergName:   [{ fn:validators.required,      msg:'Emergency contact name required' }],
  emergPhone:  [{ fn:validators.required,      msg:'Emergency contact phone required' },
                { fn:validators.phone,         msg:'Enter a valid phone number' }],
  emergRel:    [{ fn:validators.required,      msg:'Relationship is required' }],
};

let currentStep = 1;
const totalSteps = 3;

function validateField(id) {
  const el = document.getElementById(id);
  if(!el) return true;
  const fieldRules = rules[id];
  if(!fieldRules) return true;
  const val = el.value;
  const errEl = document.getElementById(`${id}-err`);
  for(const rule of fieldRules){
    if(!rule.fn(val)){
      el.classList.add('error'); el.classList.remove('success');
      if(errEl){ errEl.textContent = rule.msg; errEl.style.display='flex'; }
      return false;
    }
  }
  el.classList.remove('error'); el.classList.add('success');
  if(errEl) errEl.style.display='none';
  return true;
}

function validateStep(step) {
  const stepFields = {
    1: ['firstName','lastName','dob','gender','phone','email'],
    2: ['address','city','bloodGroup'],
    3: ['emergName','emergPhone','emergRel'],
  };
  const fields = stepFields[step] || [];
  return fields.map(validateField).every(Boolean);
}

function showStep(n) {
  document.querySelectorAll('.form-step').forEach((s,i)=>{
    s.style.display = (i+1===n) ? 'block' : 'none';
  });
  document.querySelectorAll('.step').forEach((s,i)=>{
    s.classList.remove('active','done');
    if(i+1 < n) s.classList.add('done');
    if(i+1 === n) s.classList.add('active');
  });
  document.getElementById('step-back')?.classList.toggle('hidden', n===1);
  const nextBtn = document.getElementById('step-next');
  const submitBtn = document.getElementById('step-submit');
  if(nextBtn) nextBtn.style.display = n<totalSteps ? 'inline-flex' : 'none';
  if(submitBtn) submitBtn.style.display = n===totalSteps ? 'inline-flex' : 'none';
  currentStep = n;
  window.scrollTo({top: document.getElementById('reg-form')?.offsetTop - 80, behavior:'smooth'});
}

function nextStep() {
  if(validateStep(currentStep)) showStep(currentStep+1);
  else Toast.show('Please fill all required fields correctly.','danger');
}

function prevStep() {
  if(currentStep > 1) showStep(currentStep-1);
}

function submitRegistration(e) {
  e.preventDefault();
  if(!validateStep(currentStep)){ Toast.show('Please complete all required fields.','danger'); return; }
  const pid = 'PID-' + Date.now().toString(36).toUpperCase();
  document.getElementById('confirm-pid').textContent  = pid;
  document.getElementById('confirm-name').textContent = `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`;
  document.getElementById('confirm-dept').textContent = document.getElementById('department')?.options[document.getElementById('department')?.selectedIndex]?.text || '–';
  document.getElementById('confirm-date').textContent = new Date().toLocaleDateString('en-US',{dateStyle:'full'});
  document.getElementById('reg-form').style.display    = 'none';
  document.getElementById('reg-success').style.display = 'block';
  Toast.show('Patient registered successfully!','success');
}

function resetForm() {
  document.getElementById('reg-form').style.display    = 'block';
  document.getElementById('reg-success').style.display = 'none';
  document.getElementById('patient-form').reset();
  document.querySelectorAll('.form-control').forEach(el=>el.classList.remove('error','success'));
  document.querySelectorAll('.form-error').forEach(el=>el.style.display='none');
  showStep(1);
}

document.addEventListener('DOMContentLoaded', () => {
  showStep(1);
  document.querySelectorAll('.form-control').forEach(el => {
    el.addEventListener('blur', ()=>validateField(el.id));
    el.addEventListener('input', ()=>{ if(el.classList.contains('error')) validateField(el.id); });
  });
  document.getElementById('step-next')?.addEventListener('click', nextStep);
  document.getElementById('step-back')?.addEventListener('click', prevStep);
  document.getElementById('patient-form')?.addEventListener('submit', submitRegistration);
  document.getElementById('btn-new-reg')?.addEventListener('click', resetForm);
});
