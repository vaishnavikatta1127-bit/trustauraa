// Medical Reports Module

function loadMedicalReports() {
  const today = new Date().toISOString().split('T')[0];
  const dateField = document.getElementById('reportDate');
  if (dateField && !dateField.value) {
    dateField.value = today;
  }

  renderMedicalReports();
  const latest = DB.getReports()[0];
  if (latest) {
    showReportAnalysis(latest);
  } else {
    document.getElementById('reportAnalysis').innerHTML = '<div class="error-msg">No reports uploaded yet. Upload a report to see analysis.</div>';
  }
}

function handleReportUpload() {
  const fileInput = document.getElementById('reportFile');
  const titleInput = document.getElementById('reportTitle');
  const dateInput = document.getElementById('reportDate');
  const notesInput = document.getElementById('reportNotes');

  if (!fileInput || !fileInput.files || !fileInput.files[0]) {
    showMsg('reportMsgDiv', '❌ Please select a report file before uploading.', 'error');
    return;
  }

  const file = fileInput.files[0];
  const reader = new FileReader();
  reader.onload = (event) => {
    const fileData = event.target.result;
    const report = {
      title: titleInput.value.trim() || file.name,
      filename: file.name,
      mime_type: file.type || 'application/octet-stream',
      report_date: dateInput.value || new Date().toISOString().split('T')[0],
      notes: notesInput.value.trim(),
      data: fileData,
      uploaded_at: new Date().toISOString()
    };

    DB.addReport(report);
    showMsg('reportMsgDiv', '✅ Medical report uploaded and analyzed.', 'success');
    renderMedicalReports();
    showReportAnalysis(report);

    fileInput.value = '';
    titleInput.value = '';
    notesInput.value = '';
  };
  reader.readAsDataURL(file);
}

function renderMedicalReports() {
  const reports = DB.getReports();
  const container = document.getElementById('reportsList');
  if (!container) return;

  if (!reports.length) {
    container.innerHTML = '<div style="color:var(--muted);font-size:13px;line-height:1.6">No medical reports saved yet. Upload a report to keep it here.</div>';
    return;
  }

  const items = reports.map(report => {
    const date = report.report_date || report.uploaded_at.split('T')[0];
    const title = report.title || report.filename;
    const safeId = report.id;
    return `
      <div class="card" style="padding:14px;margin-bottom:12px;">
        <div class="info-row" style="padding:0;border:none;">
          <div>
            <div style="font-size:14px;font-weight:700;color:var(--text);">${title}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:6px;">${report.filename} · ${date}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
            <button class="btn-outline" type="button" style="padding:10px 12px;min-width:120px;" onclick="showReportAnalysisById(${safeId})">View Analysis</button>
            <a class="btn-outline" style="padding:10px 12px;min-width:120px;text-decoration:none;display:inline-block;text-align:center;" href="${report.data}" download="${report.filename}">Download</a>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = items;
}

function showReportAnalysisById(reportId) {
  const report = DB.getReports().find(r => r.id === reportId);
  if (!report) return;
  showReportAnalysis(report);
}

function showReportAnalysis(report) {
  const analysis = analyzeReportLocally(report);
  const keyFindingsHtml = analysis.keyFindings.length ? `<ul style="padding-left:18px;margin:10px 0 0;color:var(--text);">${analysis.keyFindings.map(item=>`<li style="margin-bottom:6px;">${item}</li>`).join('')}</ul>` : '<p style="color:var(--muted);">No specific findings detected.</p>';
  const recommendationsHtml = analysis.recommendations.length ? `<ul style="padding-left:18px;margin:10px 0 0;color:var(--text);">${analysis.recommendations.map(item=>`<li style="margin-bottom:6px;">${item}</li>`).join('')}</ul>` : '';
  document.getElementById('reportAnalysis').innerHTML = `
    <div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:10px;">${analysis.category}</div>
    <div style="font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:14px;">${analysis.summary}</div>
    <div style="margin-top:14px;font-size:12px;font-weight:800;color:var(--text);">Key Findings</div>
    ${keyFindingsHtml}
    ${recommendationsHtml ? `<div style="margin-top:14px;font-size:12px;font-weight:800;color:var(--text);">Recommended Actions</div>${recommendationsHtml}` : ''}
    <div style="margin-top:14px;padding:12px;background:var(--info-light);border-radius:8px;font-size:12px;color:var(--text);">
      <strong>When to Contact Doctor:</strong> ${analysis.contactDoctor}
    </div>
  `;
}

function analyzeReportLocally(report) {
  const sourceText = `${report.filename} ${report.title} ${report.notes}`.toLowerCase();
  const result = {
    category: 'General Medical Report',
    summary: 'This report has been uploaded to your TrustAura medical records. Review the key findings and share them with your care team.',
    keyFindings: [],
    recommendations: [],
    contactDoctor: 'If you have any concerns'
  };

  if (sourceText.includes('cbc') || sourceText.includes('hemoglobin') || sourceText.includes('hb')) {
    result.category = 'Hemoglobin / CBC Report';
    result.summary = 'The file looks like a hemoglobin or complete blood count report. Keep tracking hemoglobin values regularly for thalassemia management.';
    result.keyFindings.push('Hemoglobin-related report detected. Follow up with your latest Hb values if they are low.');
    result.recommendations.push('Note any Hb values below 9.0 g/dL and discuss transfusion timing with your doctor.');
  }

  if (sourceText.includes('ferritin') || sourceText.includes('iron') || sourceText.includes('serum ferritin')) {
    result.category = 'Iron / Ferritin Report';
    result.summary = 'This file appears to include iron status or ferritin data. Regular monitoring helps guide chelation therapy.';
    result.keyFindings.push('Iron overload indicators may be present in this report.');
    result.recommendations.push('Share the ferritin value with your hematologist to confirm chelation dosage.');
  }

  if (sourceText.includes('ecg') || sourceText.includes('echo') || sourceText.includes('echocardiography')) {
    result.category = 'Cardiac Report';
    result.summary = 'A heart-related report has been recognized. Cardiac screening is important for long-term thalassemia care.';
    result.keyFindings.push('Cardiac monitoring may be needed from this report.');
    result.recommendations.push('Review the report with your physician and track any follow-up cardiology appointments.');
  }

  if (sourceText.includes('liver') || sourceText.includes('sgpt') || sourceText.includes('sgot') || sourceText.includes('alt')) {
    result.category = 'Liver Function Report';
    result.summary = 'The report may include liver function tests. Liver health is important when using chelation medicines.';
    result.keyFindings.push('Liver enzyme or function testing could be reflected in this file.');
    result.recommendations.push('Compare the report against your last liver panel and report any abnormal values to your doctor.');
  }

  if (sourceText.includes('low') || sourceText.includes('below') || sourceText.includes('decreased')) {
    result.keyFindings.push('The notes indicate a potential abnormal finding.');
    result.recommendations.push('If the report notes low values, schedule a review with your healthcare provider.');
  }

  if (!result.keyFindings.length) {
    result.summary = 'Uploaded report was saved successfully. You can review it and share it with your care team.';
    result.recommendations.push('Keep the report for reference and upload a new one after your next lab visit.');
  } else {
    if (!result.recommendations.length) {
      result.recommendations.push('Review this report with your doctor to confirm next steps.');
    }
  }

  return result;
}
