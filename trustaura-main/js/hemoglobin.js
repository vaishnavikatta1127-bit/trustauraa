// Hemoglobin Tracker Module

function addHemoglobin() {
  const data = {
    patient_id: currentPatientId,
    hb_value: parseFloat(document.getElementById('hbInput').value),
    date_recorded: document.getElementById('hbDate').value,
    notes: document.getElementById('hbNotes').value
  };
  
  if (!data.hb_value || !data.date_recorded) {
    showMsg('hbMsgDiv', 'Please fill all fields', 'error');
    return;
  }
  
  DB.addHemoglobin(data);
  showMsg('hbMsgDiv', '✅ Hemoglobin reading saved.', 'success');
  document.getElementById('hbInput').value = '';
  document.getElementById('hbNotes').value = '';
  setTimeout(loadHemoglobin, 1000);
}

function loadHemoglobin() {
  const readings = DB.getHemoglobin();
  const list = document.getElementById('hbList');
  const chartCanvas = document.getElementById('hbChart');
  
  if (readings.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px">No readings recorded yet</p>';
    return;
  }
  
  if (chartCanvas) {
    setTimeout(() => renderHemoglobinChart(readings), 100);
  }
  
  list.innerHTML = readings.slice(0, 5).map(r => `
    <div class="info-row">
      <div>
        <div class="info-label">${r.date_recorded}</div>
        <div style="font-size:11px;color:var(--muted)">${r.notes}</div>
      </div>
      <div class="info-val" style="color:var(--primary)">${r.hb_value} g/dL</div>
    </div>
  `).join('');
}

function renderHemoglobinChart(readings) {
  const ctx = document.getElementById('hbChart');
  if (!ctx) return;
  
  if (window.hbChartInstance) {
    window.hbChartInstance.destroy();
  }
  
  const sortedReadings = [...readings].sort((a, b) => new Date(a.date_recorded) - new Date(b.date_recorded));
  const labels = sortedReadings.map(r => r.date_recorded);
  const data = sortedReadings.map(r => parseFloat(r.hb_value));
  
  try {
    window.hbChartInstance = new Chart(ctx.getContext('2d'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Hemoglobin Level (g/dL)',
          data: data,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: '#3B82F6',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 8,
          spanGaps: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#64748B',
              font: { size: 12, weight: 600 },
              usePointStyle: true,
              padding: 15
            }
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 5,
            max: 15,
            ticks: {
              color: '#94A3B8',
              font: { size: 11 },
              stepSize: 1
            },
            grid: {
              color: 'rgba(226, 232, 240, 0.5)',
              drawBorder: false
            }
          },
          x: {
            ticks: {
              color: '#94A3B8',
              font: { size: 11 }
            },
            grid: {
              color: 'rgba(226, 232, 240, 0.3)',
              drawBorder: false
            }
          }
        }
      }
    });
  } catch (e) {
    console.error('Chart error:', e);
  }
}

function loadProfileHemoglobin() {
  const readings = DB.getHemoglobin();
  const list = document.getElementById('profileHbList');
  const chartCanvas = document.getElementById('profileHbChart');
  
  loadProfileData();
  loadProfilePhoto();
  renderIdentityCard();
  
  if (readings.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px">No hemoglobin readings recorded yet</p>';
    return;
  }
  
  if (chartCanvas) {
    setTimeout(() => renderProfileHemoglobinChart(readings), 100);
  }
  
  list.innerHTML = readings.slice(0, 10).map(r => `
    <div class="info-row">
      <div>
        <div class="info-label">${r.date_recorded}</div>
        <div style="font-size:11px;color:var(--muted)">${r.notes || 'No notes'}</div>
      </div>
      <div class="info-val" style="color:var(--primary);font-weight:700">${r.hb_value} g/dL</div>
    </div>
  `).join('');
}

function renderProfileHemoglobinChart(readings) {
  const ctx = document.getElementById('profileHbChart');
  if (!ctx) return;
  
  if (window.profileHbChartInstance) {
    window.profileHbChartInstance.destroy();
  }
  
  const sortedReadings = [...readings].sort((a, b) => new Date(a.date_recorded) - new Date(b.date_recorded));
  const labels = sortedReadings.map(r => r.date_recorded);
  const data = sortedReadings.map(r => parseFloat(r.hb_value));
  
  try {
    window.profileHbChartInstance = new Chart(ctx.getContext('2d'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Hemoglobin Level (g/dL)',
          data: data,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: '#3B82F6',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 8,
          spanGaps: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#64748B',
              font: { size: 12, weight: 600 },
              usePointStyle: true,
              padding: 15
            }
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 5,
            max: 15,
            ticks: {
              color: '#94A3B8',
              font: { size: 11 },
              stepSize: 1
            },
            grid: {
              color: 'rgba(226, 232, 240, 0.5)',
              drawBorder: false
            }
          },
          x: {
            ticks: {
              color: '#94A3B8',
              font: { size: 11 }
            },
            grid: {
              color: 'rgba(226, 232, 240, 0.3)',
              drawBorder: false
            }
          }
        }
      }
    });
  } catch (e) {
    console.error('Chart error:', e);
  }
}
