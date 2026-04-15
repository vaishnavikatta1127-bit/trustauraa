// Blood Donors / IRCS Blood Banks Module

function searchDonors() {
  const stateSelect = document.getElementById('searchState');
  const state = stateSelect ? stateSelect.value : '';
  const donors = DB.getDonors(state);
  const list = document.getElementById('donorsList');
  
  if (!list) return;
  
  if (!donors || donors.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--muted);padding:20px;font-size:13px">No blood banks found in this state. Try selecting a different state.</p>';
    return;
  }
  
  list.innerHTML = donors.map(d => `
    <div class="donor-item" style="flex-direction:column;align-items:flex-start">
      <div class="donor-info" style="width:100%">
        <h4>${d.name} Blood Bank</h4>
        <p style="margin:8px 0 4px">📍 ${d.state}</p>
        <p style="font-size:11px;color:var(--muted);margin:2px 0">👤 ${d.contact}</p>
        <p style="font-size:12px;color:var(--muted);margin:6px 0 2px;font-weight:600">📞 ${d.phone}</p>
        <p style="font-size:11px;color:var(--muted);margin:2px 0">✉️ ${d.email || 'N/A'}</p>
        <p style="font-size:11px;color:var(--muted);margin:6px 0 0;line-height:1.4">📍 ${d.address}</p>
      </div>
      <div style="width:100%;display:flex;gap:8px;margin-top:10px">
        <a href="tel:${d.phone.split(',')[0].trim()}" style="flex:1;padding:8px;background:var(--primary);color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;text-decoration:none;text-align:center;display:flex;align-items:center;justify-content:center">📞 Call</a>
        <a href="mailto:${d.email}" style="flex:1;padding:8px;background:var(--accent);color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;text-decoration:none;text-align:center;display:flex;align-items:center;justify-content:center">✉️ Email</a>
      </div>
    </div>
  `).join('');
}
