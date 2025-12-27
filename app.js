(function(){
  const LESSONS = window.LESSONS || [];
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const STORAGE_KEY = 'tiger_webcoach_v2';

  const defaultState = () => ({
    currentLessonId: LESSONS[0]?.id ?? 'l1',
    completed: {},
    streak: { lastDay: null, count: 0 },
    files: {},
    quiz: {},
  });

  function loadState(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return defaultState();
      const s = JSON.parse(raw);
      return { ...defaultState(), ...s };
    }catch{
      return defaultState();
    }
  }
  let state = loadState();
  function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  function mdToHtml(md){
    const esc = (s)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    md = md.replace(/```([\s\S]*?)```/g, (_, code) => `<pre><code>${esc(code.trim())}</code></pre>`);
    md = md.replace(/`([^`]+)`/g, (_, c)=>`<code>${esc(c)}</code>`);
    md = md.replace(/^###\s(.+)$/gm, '<h3>$1</h3>');
    md = md.replace(/^##\s(.+)$/gm, '<h2>$1</h2>');
    md = md.replace(/^#\s(.+)$/gm, '<h1>$1</h1>');
    md = md.replace(/^(\s*)-\s(.+)$/gm, '$1<li>$2</li>');
    md = md.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
    md = md.replace(/<\/ul>\s*<ul>/g, '');
    md = md.split(/\n\n+/).map(block=>{
      if(block.match(/^\s*<(h\d|ul|pre)/)) return block;
      return `<p>${block.replace(/\n/g,'<br/>')}</p>`;
    }).join('\n');
    return md;
  }

  function setupTabs(){
    $$('.tabs').forEach(tabBar => {
      const tabs = Array.from(tabBar.querySelectorAll('.tab'));
      tabs.forEach(t => {
        t.addEventListener('click', () => {
          const container = tabBar.parentElement;
          const panes = Array.from(container.querySelectorAll('.tabpane'));
          tabs.forEach(x=>x.classList.remove('active'));
          panes.forEach(p=>p.classList.remove('active'));
          t.classList.add('active');
          const id = 'tab-' + t.dataset.tab;
          container.querySelector('#' + id).classList.add('active');
        });
      });
    });
  }

  function renderLessonList(){
    const list = $('#lesson-list');
    list.innerHTML = '';
    LESSONS.forEach((l, idx) => {
      const div = document.createElement('div');
      div.className = 'lesson-item' + (l.id === state.currentLessonId ? ' active' : '') + (state.completed[l.id] ? ' done' : '');
      div.innerHTML = `
        <div class="badge">${state.completed[l.id] ? '✓ Done' : 'Step ' + (idx+1)}</div>
        <div class="kicker">${l.track}</div>
        <div class="name">${l.title}</div>
      `;
      div.addEventListener('click', () => {
        state.currentLessonId = l.id;
        saveState();
        loadLesson();
        renderLessonList();
      });
      list.appendChild(div);
    });
  }

  function updateProgressUI(){
    const total = LESSONS.length || 1;
    const done = Object.values(state.completed).filter(Boolean).length;
    const pct = Math.round((done/total)*100);
    $('#progress-fill').style.width = pct + '%';
    $('#progress-text').textContent = `${pct}% (${done}/${total})`;
    $('#pill-complete').textContent = `Completed: ${done}`;
    $('#pill-streak').textContent = `Streak: ${state.streak.count}`;
  }

  // Monaco
  let editor = null;
  let currentFile = null;

  function guessLanguage(filename){
    if(filename.endsWith('.html')) return 'html';
    if(filename.endsWith('.css')) return 'css';
    if(filename.endsWith('.js')) return 'javascript';
    if(filename.endsWith('.json')) return 'json';
    if(filename.endsWith('.md')) return 'markdown';
    return 'plaintext';
  }

  function initMonaco(){
    return new Promise((resolve) => {
      if(!window.require){
        $('#editor-status').textContent = 'Editor failed: RequireJS not available.';
        return resolve();
      }
      // Monaco loader defines require.config; in some environments you need to call it after loader.
      window.require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' }});
      window.require(['vs/editor/editor.main'], () => {
        editor = monaco.editor.create(document.getElementById('editor'), {
          value: '',
          language: 'html',
          theme: 'vs-dark',
          automaticLayout: true,
          minimap: { enabled: false },
          fontSize: 13,
        });
        editor.onDidChangeModelContent(() => {
          if(!currentFile) return;
          const lessonId = state.currentLessonId;
          state.files[lessonId] = state.files[lessonId] || {};
          state.files[lessonId][currentFile] = editor.getValue();
          saveState();
        });
        $('#editor-status').textContent = '';
        resolve();
      }, (err) => {
        console.error(err);
        $('#editor-status').textContent = 'Editor failed to load. If you are on iOS Safari, try Chrome/Edge on desktop.';
        resolve();
      });
    });
  }

  function setEditorFile(filename, content){
    currentFile = filename;
    if(!editor) return;
    const model = monaco.editor.createModel(content ?? '', guessLanguage(filename));
    editor.setModel(model);
  }

  function renderFileSelect(files){
    const sel = $('#file-select');
    sel.innerHTML = '';
    files.forEach(fn=>{
      const opt = document.createElement('option');
      opt.value = fn;
      opt.textContent = fn;
      sel.appendChild(opt);
    });
    sel.value = currentFile ?? files[0];
  }

  function lessonFiles(lesson){
    const lessonId = lesson.id;
    const existing = state.files[lessonId] || {};
    const files = { ...lesson.starterFiles };
    Object.keys(existing).forEach(fn => { files[fn] = existing[fn]; });
    return files;
  }

  function buildPreviewHTML(files){
    const htmlName = Object.keys(files).find(f => f.endsWith('.html')) || 'index.html';
    let html = files[htmlName] ?? '<!doctype html><meta charset="utf-8"><title>Preview</title><h1>No HTML file found</h1>';

    html = html.replace(/<link[^>]+href=["'](.+?\.css)["'][^>]*>/g, (m, href) => {
      const key = href.replace(/^\.\//,'');
      const css = files[key];
      if(typeof css !== 'string') return m;
      return `<style>\n${css}\n</style>`;
    });

    html = html.replace(/<script[^>]+src=["'](.+?\.js)["'][^>]*><\/script>/g, (m, src) => {
      const key = src.replace(/^\.\//,'');
      const js = files[key];
      if(typeof js !== 'string') return m;
      return `<script>\n${js}\n</script>`;
    });

    // If lesson HTML uses type="module", strip it for preview safety (file://).
    html = html.replace(/type=["']module["']/g, '');

    return html;
  }

  function runPreview(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const files = lessonFiles(lesson);
    const html = buildPreviewHTML(files);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    $('#preview').src = url;
    $('#preview-status').textContent = 'Preview updated.';
  }

  function openPreviewInNewTab(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const files = lessonFiles(lesson);
    const html = buildPreviewHTML(files);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function checkGoals(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const files = lessonFiles(lesson);

    let passCount = 0;
    lesson.goals.forEach((g, idx) => {
      const result = g.check(files);
      const el = document.getElementById('goal-' + idx);
      if(result.pass){
        el.textContent = '✅ ' + result.message;
        el.className = 'result good';
        passCount++;
      }else{
        el.textContent = '❌ ' + result.message;
        el.className = 'result bad';
      }
    });

    const allPass = passCount === lesson.goals.length;
    $('#check-status').textContent = allPass ? 'All goals passed — marked complete!' : `Passed ${passCount}/${lesson.goals.length}. Fix the ❌ items and check again.`;

    if(allPass) markLessonComplete();
  }

  function markLessonComplete(){
    const lessonId = state.currentLessonId;
    state.completed[lessonId] = true;

    const today = new Date().toISOString().slice(0,10);
    if(state.streak.lastDay !== today){
      if(state.streak.lastDay){
        const last = new Date(state.streak.lastDay);
        const now = new Date(today);
        const diff = Math.round((now - last) / (1000*60*60*24));
        state.streak.count = (diff === 1) ? (state.streak.count + 1) : 1;
      }else{
        state.streak.count = 1;
      }
      state.streak.lastDay = today;
    }
    saveState();
    updateProgressUI();
    renderLessonList();
  }

  function renderQuiz(lesson){
    const wrap = $('#quiz');
    wrap.innerHTML = '';
    const saved = state.quiz[lesson.id] || {};
    lesson.quiz.forEach((q, qi) => {
      const div = document.createElement('div');
      div.className = 'q';
      const opts = q.options.map((opt, oi) => {
        const key = `${qi}`;
        const checked = saved[key] === oi ? 'checked' : '';
        return `<label><input type="radio" name="q${qi}" value="${oi}" ${checked}/> ${opt}</label>`;
      }).join('');
      div.innerHTML = `<h3>Q${qi+1}. ${q.prompt}</h3>${opts}`;
      wrap.appendChild(div);
    });
    $('#quiz-status').textContent = '';
  }

  function submitQuiz(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const answers = {};
    lesson.quiz.forEach((q, qi) => {
      const picked = document.querySelector(`input[name="q${qi}"]:checked`);
      answers[`${qi}`] = picked ? Number(picked.value) : null;
    });
    state.quiz[lesson.id] = answers;
    saveState();

    let correct = 0;
    lesson.quiz.forEach((q, qi) => {
      if(answers[`${qi}`] === q.answerIndex) correct++;
    });

    $('#quiz-status').textContent = (correct === lesson.quiz.length)
      ? `✅ Perfect: ${correct}/${lesson.quiz.length}.`
      : `You got ${correct}/${lesson.quiz.length}. Review the lesson and try again.`;
  }

  function newFile(){
    const name = prompt('New filename (example: about.html or style.css)');
    if(!name) return;
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const lessonId = lesson.id;

    state.files[lessonId] = state.files[lessonId] || {};
    const filesNow = lessonFiles(lesson);
    if(filesNow[name]){
      alert('That file already exists.');
      return;
    }
    state.files[lessonId][name] = '';
    saveState();

    const fileNames = Object.keys(lessonFiles(lesson));
    renderFileSelect(fileNames);
    setEditorFile(name, '');
  }

  function crc32(buf){
    let crc = ~0;
    for (let i = 0; i < buf.length; i++){
      crc ^= buf[i];
      for (let j = 0; j < 8; j++){
        crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
      }
    }
    return ~crc >>> 0;
  }

  function concat(chunks){
    const total = chunks.reduce((a,c)=>a + c.length, 0);
    const out = new Uint8Array(total);
    let o = 0;
    chunks.forEach(c=>{ out.set(c, o); o += c.length; });
    return out;
  }

  function buildZip(files){
    const parts = [];
    const central = [];
    let offset = 0;

    const u16 = (n)=>new Uint8Array([n & 255, (n>>>8)&255]);
    const u32 = (n)=>new Uint8Array([n & 255, (n>>>8)&255, (n>>>16)&255, (n>>>24)&255]);
    const str = (s)=>new TextEncoder().encode(s);

    files.forEach(f=>{
      const nameBytes = str(f.name);
      const data = f.data;
      const c = crc32(data);

      const lf = [];
      lf.push(u32(0x04034b50));
      lf.push(u16(20));
      lf.push(u16(0));
      lf.push(u16(0));
      lf.push(u16(0));
      lf.push(u16(0));
      lf.push(u32(c));
      lf.push(u32(data.length));
      lf.push(u32(data.length));
      lf.push(u16(nameBytes.length));
      lf.push(u16(0));
      lf.push(nameBytes);
      lf.push(data);
      const localBytes = concat(lf);
      parts.push(localBytes);

      const cd = [];
      cd.push(u32(0x02014b50));
      cd.push(u16(20));
      cd.push(u16(20));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u32(c));
      cd.push(u32(data.length));
      cd.push(u32(data.length));
      cd.push(u16(nameBytes.length));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u16(0));
      cd.push(u32(0));
      cd.push(u32(offset));
      cd.push(nameBytes);
      const cdBytes = concat(cd);
      central.push(cdBytes);

      offset += localBytes.length;
    });

    const centralStart = offset;
    const centralBytes = concat(central);
    parts.push(centralBytes);
    offset += centralBytes.length;

    const eocd = [];
    eocd.push(u32(0x06054b50));
    eocd.push(u16(0));
    eocd.push(u16(0));
    eocd.push(u16(files.length));
    eocd.push(u16(files.length));
    eocd.push(u32(centralBytes.length));
    eocd.push(u32(centralStart));
    eocd.push(u16(0));
    parts.push(concat(eocd));

    return concat(parts);
  }

  function downloadZip(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId);
    const files = lessonFiles(lesson);
    const entries = Object.entries(files).map(([name, content]) => ({
      name, data: new TextEncoder().encode(content ?? '')
    }));
    const zipBytes = buildZip(entries);
    const blob = new Blob([zipBytes], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tiger-webcoach-${lesson.id}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function nextLesson(){
    const idx = LESSONS.findIndex(l=>l.id === state.currentLessonId);
    const next = LESSONS[idx+1];
    if(!next) return alert('You are at the last lesson.');
    state.currentLessonId = next.id;
    saveState();
    loadLesson();
  }
  function prevLesson(){
    const idx = LESSONS.findIndex(l=>l.id === state.currentLessonId);
    const prev = LESSONS[idx-1];
    if(!prev) return;
    state.currentLessonId = prev.id;
    saveState();
    loadLesson();
  }

  function loadLesson(){
    const lesson = LESSONS.find(l=>l.id === state.currentLessonId) || LESSONS[0];
    if(!lesson) return;

    $('#lesson-title').textContent = lesson.title;
    $('#lesson-meta').textContent = `${lesson.track} • Est. ${lesson.estimate} • Skill: ${lesson.skill}`;
    $('#lesson-instructions').innerHTML = mdToHtml(lesson.instructions);

    $('#hint').classList.add('hidden');
    $('#solution').classList.add('hidden');
    $('#hint').innerHTML = mdToHtml(`**Hint**\n\n${lesson.hint}`);
    $('#solution').innerHTML = mdToHtml(`**Solution (reference)**\n\n${lesson.solution}`);

    const checksWrap = $('#checks');
    checksWrap.innerHTML = '';
    lesson.goals.forEach((g, idx) => {
      const div = document.createElement('div');
      div.className = 'check';
      div.innerHTML = `
        <div class="label">Goal ${idx+1}: ${g.title}</div>
        <div class="desc">${g.desc}</div>
        <div class="result" id="goal-${idx}">Not checked</div>
      `;
      checksWrap.appendChild(div);
    });
    $('#check-status').textContent = '';

    renderQuiz(lesson);

    const filesMap = lessonFiles(lesson);
    const fileNames = Object.keys(filesMap);
    if(!fileNames.length) return;

    if(!currentFile || !filesMap[currentFile]) currentFile = fileNames[0];
    renderFileSelect(fileNames);

    if(editor) setEditorFile(currentFile, filesMap[currentFile]);
    else $('#editor-status').textContent = 'Editor not ready yet.';

    $('#file-select').onchange = () => {
      const fn = $('#file-select').value;
      const filesNow = lessonFiles(lesson);
      if(editor) setEditorFile(fn, filesNow[fn] ?? '');
      currentFile = fn;
    };

    updateProgressUI();
    renderLessonList();
  }

  // Buttons wiring
  function wire(){
    setupTabs();
    $('#btn-run').addEventListener('click', runPreview);
    $('#btn-open-preview').addEventListener('click', openPreviewInNewTab);
    $('#btn-check').addEventListener('click', checkGoals);
    $('#btn-quiz').addEventListener('click', submitQuiz);
    $('#btn-newfile').addEventListener('click', newFile);
    $('#btn-download').addEventListener('click', downloadZip);
    $('#btn-next').addEventListener('click', nextLesson);
    $('#btn-prev').addEventListener('click', prevLesson);

    $('#btn-hint').addEventListener('click', () => $('#hint').classList.toggle('hidden'));
    $('#btn-solution').addEventListener('click', () => $('#solution').classList.toggle('hidden'));

    $('#btn-reset').addEventListener('click', () => {
      if(confirm('Reset progress and erase saved code for all lessons?')){
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        loadLesson();
        renderLessonList();
        updateProgressUI();
      }
    });
  }

  // Start
  wire();
  renderLessonList();
  updateProgressUI();

  initMonaco().then(() => {
    loadLesson();
  });

})();