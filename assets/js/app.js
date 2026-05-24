(() => {
  const demo = window.INGESTION_DEMO;
  let activeSourceIndex = 0;
  let activeStageIndex = 0;
  let runState = 0;
  let runTimer = null;

  const els = {
    sourceTabs: document.getElementById('sourceTabs'),
    stageRail: document.getElementById('stageRail'),
    flowBoard: document.getElementById('flowBoard'),
    activeSourceTitle: document.getElementById('activeSourceTitle'),
    activeSourceDesc: document.getElementById('activeSourceDesc'),
    sourceStatus: document.getElementById('sourceStatus'),
    recordsProcessed: document.getElementById('recordsProcessed'),
    recordsProcessedNote: document.getElementById('recordsProcessedNote'),
    passRate: document.getElementById('passRate'),
    passRateNote: document.getElementById('passRateNote'),
    latency: document.getElementById('latency'),
    incidentCount: document.getElementById('incidentCount'),
    incidentNote: document.getElementById('incidentNote'),
    tableTitle: document.getElementById('tableTitle'),
    tableDesc: document.getElementById('tableDesc'),
    rowCount: document.getElementById('rowCount'),
    dataTable: document.getElementById('dataTable'),
    stageTitle: document.getElementById('stageTitle'),
    stageTag: document.getElementById('stageTag'),
    stageDescription: document.getElementById('stageDescription'),
    stageChecks: document.getElementById('stageChecks'),
    stageDeliverables: document.getElementById('stageDeliverables'),
    validationStatus: document.getElementById('validationStatus'),
    validationRules: document.getElementById('validationRules'),
    logStream: document.getElementById('logStream'),
    logCount: document.getElementById('logCount'),
    targetCards: document.getElementById('targetCards'),
    runPipelineBtn: document.getElementById('runPipelineBtn'),
    resetBtn: document.getElementById('resetBtn')
  };

  const fmt = new Intl.NumberFormat('en-US');

  function statusClass(status) {
    if (status === 'ok') return 'status-ok';
    if (status === 'warn') return 'status-warn';
    if (status === 'alert') return 'status-alert';
    if (status === 'running') return 'status-running';
    return 'status-idle';
  }

  function getSource() { return demo.sources[activeSourceIndex]; }
  function getStage() { return demo.stages[activeStageIndex]; }

  function renderSources() {
    els.sourceTabs.innerHTML = demo.sources.map((source, index) => `
      <button class="source-card ${index === activeSourceIndex ? 'active' : ''}" type="button" data-source-index="${index}">
        <div class="source-top">
          <span class="source-name">${source.name}</span>
          <span class="mini-badge">${source.type}</span>
        </div>
        <span class="source-meta">${source.desc}</span>
      </button>
    `).join('');
  }

  function renderStageRail() {
    els.stageRail.innerHTML = demo.stages.map((stage, index) => {
      let state = '';
      if (runState > index + 1) state = 'done';
      if (runState === index + 1) state = 'running';
      if (runState >= 4 && stage.id === 'validate' && getSource().failed > 0) state = 'issue';
      return `
        <button class="stage-step ${state} ${index === activeStageIndex ? 'active' : ''}" type="button" data-stage-index="${index}">
          <span class="stage-index">${index + 1}</span>
          <span><span class="stage-name">${stage.name}</span><span class="stage-note">${stage.note}</span></span>
        </button>
      `;
    }).join('');
  }

  function renderFlow() {
    els.flowBoard.innerHTML = demo.stages.map((stage, index) => {
      let state = '';
      if (runState > index + 1) state = 'done';
      if (runState === index + 1) state = 'active';
      if (runState >= 4 && stage.id === 'validate' && getSource().failed > 0) state = 'issue';
      const metric = stage.id === 'validate'
        ? `${fmt.format(getSource().failed)} rejected`
        : stage.id === 'load'
          ? `${fmt.format(getSource().valid)} loaded`
          : `${fmt.format(getSource().records)} rows`;
      return `
        <div class="flow-node ${state}" data-stage-index="${index}">
          <div class="flow-icon">${stage.icon}</div>
          <div class="flow-title">${stage.name}</div>
          <div class="flow-copy">${stage.note}</div>
          <div class="flow-metric"><span>${runState > index ? 'Status' : 'Planned'}</span><strong>${runState > index ? metric : 'Pending'}</strong></div>
        </div>
      `;
    }).join('');
  }

  function renderKpis() {
    const source = getSource();
    const pct = Math.round((source.valid / source.records) * 1000) / 10;
    const completed = runState >= demo.stages.length + 1;
    els.recordsProcessed.textContent = completed ? fmt.format(source.records) : runState > 0 ? fmt.format(Math.round(source.records * Math.min(runState / 6, 1))) : '0';
    els.recordsProcessedNote.textContent = completed ? `${fmt.format(source.valid)} valid, ${fmt.format(source.failed)} rejected` : 'Waiting for full run';
    els.passRate.textContent = completed ? `${pct}%` : runState >= 3 ? `${pct}%` : '0%';
    els.passRateNote.textContent = completed ? 'Validation completed' : 'Waiting for validation';
    els.latency.textContent = completed ? source.latency : `${runState * 7}s`;
    els.incidentCount.textContent = completed ? String(source.incidents) : '0';
    els.incidentNote.textContent = completed && source.incidents ? 'Review required' : 'No active incident';
    els.sourceStatus.textContent = completed ? (source.incidents ? 'Completed with warning' : 'Completed') : runState ? 'Running' : 'Idle';
    els.sourceStatus.className = `status-pill ${completed ? (source.incidents ? 'status-warn' : 'status-ok') : (runState ? 'status-running' : 'status-idle')}`;
  }

  function renderStageDetail() {
    const stage = getStage();
    els.stageTitle.textContent = stage.name;
    els.stageTag.textContent = stage.id.toUpperCase();
    els.stageDescription.textContent = stage.description;
    els.stageChecks.innerHTML = stage.checks.map(item => `<li>${item}</li>`).join('');
    els.stageDeliverables.innerHTML = stage.deliverables.map(item => `<li>${item}</li>`).join('');
  }

  function tableDataForStage() {
    const source = getSource();
    const stage = getStage();
    if (['extract', 'raw'].includes(stage.id)) return { title: 'Raw payload preview', desc: 'Original source payload before validation and mapping.', rows: source.raw };
    if (['validate', 'stage'].includes(stage.id)) return { title: 'Staging and validation preview', desc: 'Normalized staging rows with validation status.', rows: source.staged };
    return { title: 'Curated output preview', desc: 'Final rows loaded to warehouse or mart tables.', rows: source.curated };
  }

  function renderTable() {
    const table = tableDataForStage();
    const rows = table.rows;
    els.tableTitle.textContent = table.title;
    els.tableDesc.textContent = table.desc;
    els.rowCount.textContent = `${rows.length} sample rows`;
    if (!rows.length) { els.dataTable.innerHTML = ''; return; }
    const cols = Object.keys(rows[0]);
    els.dataTable.innerHTML = `
      <thead><tr>${cols.map(col => `<th>${col}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map(row => `<tr>${cols.map(col => `<td class="${String(row[col]).length > 16 ? 'code' : ''}">${row[col] === null || row[col] === '' ? '<em>missing</em>' : row[col]}</td>`).join('')}</tr>`).join('')}
      </tbody>
    `;
  }

  function renderValidation() {
    const completed = runState >= 4;
    els.validationStatus.textContent = completed ? (getSource().failed ? 'Issues found' : 'Passed') : 'Pending';
    els.validationStatus.className = `status-pill ${completed ? (getSource().failed ? 'status-warn' : 'status-ok') : 'status-idle'}`;
    els.validationRules.innerHTML = demo.validationRules.map(rule => `
      <div class="validation-rule">
        <div class="rule-top"><span class="rule-name">${rule.name}</span><span class="status-pill ${completed ? statusClass(rule.status) : 'status-idle'}">${completed ? rule.status : 'pending'}</span></div>
        <div class="rule-desc">${rule.desc}</div>
      </div>
    `).join('');
  }

  function renderLogs() {
    const visibleLogs = demo.logs.slice(0, Math.max(0, runState + 1));
    els.logCount.textContent = `${visibleLogs.length} events`;
    els.logStream.innerHTML = visibleLogs.map(([time, level, message]) => `
      <div class="log-line"><span>${time}</span><span class="log-level-${level.toLowerCase()}">${level}</span><span>${message}</span></div>
    `).join('') || '<div class="log-line"><span>--:--:--</span><span class="log-level-info">IDLE</span><span>No pipeline run yet.</span></div>';
    els.logStream.scrollTop = els.logStream.scrollHeight;
  }

  function renderTargets() {
    els.targetCards.innerHTML = demo.targets.map(target => `
      <div class="target-card">
        <div class="target-top"><span class="target-name">${target.name}</span><span class="mini-badge">${target.rows}</span></div>
        <p><strong>${target.layer}</strong><br>${target.desc}</p>
      </div>
    `).join('');
  }

  function renderAll() {
    const source = getSource();
    els.activeSourceTitle.textContent = source.name;
    els.activeSourceDesc.textContent = source.desc;
    renderSources();
    renderStageRail();
    renderFlow();
    renderKpis();
    renderStageDetail();
    renderTable();
    renderValidation();
    renderLogs();
    renderTargets();
  }

  function runPipeline() {
    clearInterval(runTimer);
    runState = 1;
    activeStageIndex = 0;
    renderAll();
    runTimer = setInterval(() => {
      runState += 1;
      activeStageIndex = Math.min(runState - 1, demo.stages.length - 1);
      renderAll();
      if (runState >= demo.stages.length + 1) clearInterval(runTimer);
    }, 850);
  }

  function reset() {
    clearInterval(runTimer);
    runState = 0;
    activeStageIndex = 0;
    renderAll();
  }

  document.addEventListener('click', event => {
    const sourceBtn = event.target.closest('[data-source-index]');
    if (sourceBtn) { activeSourceIndex = Number(sourceBtn.dataset.sourceIndex); reset(); }
    const stageBtn = event.target.closest('[data-stage-index]');
    if (stageBtn) { activeStageIndex = Number(stageBtn.dataset.stageIndex); renderAll(); }
  });
  els.runPipelineBtn.addEventListener('click', runPipeline);
  els.resetBtn.addEventListener('click', reset);

  renderAll();
})();
