// Profile Module

function handlePhotoUpload() {
  const input = document.getElementById('pPhoto');
  const preview = document.getElementById('photoPreview');
  
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const photoData = e.target.result;
      localStorage.setItem('thalCareProfilePhoto', photoData);
      preview.innerHTML = `<img src="${photoData}" style="width:100%;height:100%;object-fit:cover">`;
      renderIdentityCard();
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function loadProfilePhoto() {
  const photoData = localStorage.getItem('thalCareProfilePhoto');
  const preview = document.getElementById('photoPreview');
  
  if (photoData && preview) {
    preview.innerHTML = `<img src="${photoData}" style="width:100%;height:100%;object-fit:cover">`;
  }
}

function loadProfileData() {
  const storedData = localStorage.getItem('thalCareProfile');
  if (!storedData) return;
  
  const profile = JSON.parse(storedData);
  
  if (profile.name) document.getElementById('pName').value = profile.name;
  if (profile.email) document.getElementById('pEmail').value = profile.email;
  if (profile.age) document.getElementById('pAge').value = profile.age;
  if (profile.blood_group) document.getElementById('pBloodGroup').value = profile.blood_group;
  if (profile.thalassemia_type) document.getElementById('pThalType').value = profile.thalassemia_type;
  if (profile.weight) document.getElementById('pWeight').value = profile.weight;
  if (profile.city) document.getElementById('pCity').value = profile.city;
  if (profile.doctor_name) document.getElementById('pDoctor').value = profile.doctor_name;
  if (profile.doctor_phone) document.getElementById('pDoctorPhone').value = profile.doctor_phone;
  if (profile.hospital) document.getElementById('pHospital').value = profile.hospital;
}

function saveProfile() {
  const data = {
    name: document.getElementById('pName').value || 'Arjun',
    email: document.getElementById('pEmail').value,
    age: parseInt(document.getElementById('pAge').value) || 24,
    blood_group: document.getElementById('pBloodGroup').value,
    thalassemia_type: document.getElementById('pThalType').value,
    weight: parseFloat(document.getElementById('pWeight').value) || 58,
    city: document.getElementById('pCity').value,
    doctor_name: document.getElementById('pDoctor').value,
    doctor_phone: document.getElementById('pDoctorPhone').value,
    hospital: document.getElementById('pHospital').value
  };
  
  localStorage.setItem('thalCareProfile', JSON.stringify(data));
  showMsg('profileMsgDiv', '✅ Profile updated successfully.', 'success');
  document.getElementById('greetingName').textContent = data.name;
  renderIdentityCard();
}

function renderIdentityCard() {
  const storedData = localStorage.getItem('thalCareProfile');
  const profile = storedData ? JSON.parse(storedData) : {};
  const photoData = localStorage.getItem('thalCareProfilePhoto');
  const idCardDiv = document.getElementById('identityCard');
  
  if (!idCardDiv) return;
  
  if (!profile.name) {
    idCardDiv.innerHTML = '<div class="identity-card"><div class="id-empty">Complete your profile to see your identity card</div></div>';
    return;
  }
  
  const photoHtml = photoData ? 
    `<img src="${photoData}" class="id-photo">` :
    `<div class="id-photo">📷</div>`;
  
  idCardDiv.innerHTML = `
    <div class="identity-card">
      ${photoHtml}
      <div class="id-content">
        <div class="id-name">${profile.name}</div>
        <div class="id-detail">
          <span class="id-label">Age:</span>
          <span class="id-value">${profile.age} years</span>
        </div>
        <div class="id-detail">
          <span class="id-label">Blood Group:</span>
          <span class="id-value">${profile.blood_group}</span>
        </div>
        <div class="id-detail">
          <span class="id-label">Thalassemia Type:</span>
          <span class="id-value">${profile.thalassemia_type}</span>
        </div>
        <div class="id-detail">
          <span class="id-label">Doctor:</span>
          <span class="id-value">${profile.doctor_name || 'N/A'}</span>
        </div>
      </div>
    </div>
  `;
}
