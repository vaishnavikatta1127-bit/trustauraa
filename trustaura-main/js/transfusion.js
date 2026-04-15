// Transfusions Module
function addTransfusion() {
  const data = {
    patient_id: currentPatientId,
    date_transfused: document.getElementById('txDate').value,
    units_transfused: parseInt(document.getElementById('txUnits').value),
    hospital: document.getElementById('txHospital').value,
    blood_type: document.getElementById('txBloodType').value
  };
  
  if (!data.date_transfused || !data.units_transfused) {
    showMsg('transfusionMsgDiv', 'Please fill all fields', 'error');
    return;
  }
  
  DB.addTransfusion(data);
  showMsg('transfusionMsgDiv', '✅ Transfusion entry recorded.', 'success');
  document.getElementById('txUnits').value = '';
  document.getElementById('txHospital').value = '';
  setTimeout(loadTransfusions, 1000);
}

function loadTransfusions() {
  const transfusions = DB.getTransfusions();
  const list = document.getElementById('transfusionList');
  
  if (transfusions.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px">No transfusions logged yet</p>';
    return;
  }
  
  list.innerHTML = transfusions.map(t => `
    <div class="info-row">
      <div>
        <div class="info-label">${t.date_transfused}</div>
        <div style="font-size:11px;color:var(--muted)">${t.blood_type} · ${t.units_transfused} units</div>
      </div>
      <div class="info-val" style="text-align:right">${t.hospital}</div>
    </div>
  `).join('');
}
