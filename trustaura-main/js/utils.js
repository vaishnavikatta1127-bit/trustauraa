// Utilities Module
const currentPatientId = 1;

function setDefaultDates() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('txDate').value = today;
  document.getElementById('hbDate').value = today;
  document.getElementById('apptDateTime').value = new Date().toISOString().slice(0, 16);
}

function showMsg(elementId, msg, type) {
  const el = document.getElementById(elementId);
  if (el) {
    el.innerHTML = `<div class="${type}-msg">${msg}</div>`;
    setTimeout(() => {
      el.innerHTML = '';
    }, 3000);
  }
}

function showModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function navTo(scrName) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('scr-' + scrName);
  if (el) el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('nav-' + scrName);
  if (navEl) navEl.classList.add('active');
  
  if (scrName === 'donors') searchDonors();
  if (scrName === 'medicines') loadMedicines();
  if (scrName === 'transfusion') loadTransfusions();
  if (scrName === 'hemoglobin') loadHemoglobin();
  if (scrName === 'appointments') loadAppointments();
  if (scrName === 'reports') loadMedicalReports();
  if (scrName === 'profile') loadProfileHemoglobin();
}

function loadDashboard() {
  loadMedicines();
  updateTransfusionDays();
}

function updateTransfusionDays() {
  const transfusions = DB.getTransfusions();
  
  if (transfusions.length === 0) {
    document.getElementById('transfusionDaysVal').textContent = '--';
    return;
  }
  
  const sorted = transfusions.sort((a, b) => new Date(b.date_transfused) - new Date(a.date_transfused));
  const lastDate = new Date(sorted[0].date_transfused);
  
  const nextTransfusionDate = new Date(lastDate);
  nextTransfusionDate.setDate(nextTransfusionDate.getDate() + 15);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysRemaining = Math.ceil((nextTransfusionDate - today) / (1000 * 60 * 60 * 24));
  
  document.getElementById('transfusionDaysVal').textContent = Math.max(0, daysRemaining);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (AuthSession.isLoggedIn()) {
    showMainApp();
  } else {
    document.getElementById('loginScreen').style.display = 'flex';
  }
  setDefaultDates();
});
