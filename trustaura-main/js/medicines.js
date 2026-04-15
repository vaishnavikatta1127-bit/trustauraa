// Medicines Module

function addMedicine() {
  const data = {
    patient_id: currentPatientId,
    medicine_name: document.getElementById('medName').value,
    dose: document.getElementById('medDose').value,
    frequency: document.getElementById('medFreq').value,
    time: document.getElementById('medTime').value,
    start_date: new Date().toISOString().split('T')[0]
  };
  
  if (!data.medicine_name) {
    showMsg('medicineMsgDiv', 'Please enter medicine name', 'error');
    return;
  }
  
  DB.addMedicine(data);
  showMsg('medicineMsgDiv', '✅ Medication reminder saved.', 'success');
  document.getElementById('medName').value = '';
  document.getElementById('medDose').value = '';
  document.getElementById('medTime').value = '';
  setTimeout(loadMedicines, 1000);
}

function loadMedicines() {
  const medicines = DB.getMedicines();
  const list = document.getElementById('medicinesList');
  
  if (medicines.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px">No medicines added yet</p>';
    document.getElementById('medCount').textContent = '0';
    return;
  }
  
  list.innerHTML = medicines.map(m => `
    <div class="med-item">
      <div class="med-icon" style="background:#FEF7E6">💊</div>
      <div>
        <div class="med-name">${m.medicine_name}</div>
        <div class="med-dose">${m.dose} · ${m.frequency}</div>
      </div>
      <div class="med-time">${m.time}</div>
    </div>
  `).join('');
  document.getElementById('medCount').textContent = medicines.length;
}
