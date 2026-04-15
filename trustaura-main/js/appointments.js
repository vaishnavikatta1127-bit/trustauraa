// Appointments Module

function addAppointment() {
  const data = {
    patient_id: currentPatientId,
    doctor_name: document.getElementById('apptDoctor').value,
    hospital: document.getElementById('apptHospital').value,
    appointment_date: document.getElementById('apptDateTime').value,
    purpose: document.getElementById('apptPurpose').value,
    status: 'scheduled'
  };
  
  if (!data.doctor_name || !data.appointment_date) {
    showMsg('apptMsgDiv', 'Please fill all fields', 'error');
    return;
  }
  
  DB.addAppointment(data);
  showMsg('apptMsgDiv', '✅ Appointment scheduled successfully.', 'success');
  document.getElementById('apptDoctor').value = '';
  document.getElementById('apptHospital').value = '';
  setTimeout(loadAppointments, 1000);
}

function loadAppointments() {
  const appointments = DB.getAppointments();
  const list = document.getElementById('appointmentsList');
  
  if (appointments.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px">No appointments scheduled</p>';
    return;
  }
  
  list.innerHTML = appointments.map(a => `
    <div class="info-row">
      <div>
        <div class="info-label">${a.doctor_name}</div>
        <div style="font-size:11px;color:var(--muted)">${a.appointment_date.split('T')[0]} · ${a.purpose}</div>
      </div>
      <div class="donor-badge">${a.status}</div>
    </div>
  `).join('');
}
