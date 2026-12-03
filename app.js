(function(){
  const B = window.BUKU;
  const KEY = 'bukuPengadaan.v1';
  const st = load();
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {done:{},cek:{},quiz:{}} }catch(e){ return {done:{},cek:{},quiz:{}} } }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)) }catch(e){} }
  const $ = s => document.querySelector(s);
  const page = $('#page'), toc = $('#toc'), scrim = $('#scrim');

  function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

  function renderToc(cur){
    let h = '<h2>Daftar isi</h2><a href="#" class="'+(!cur?'active':'')+'"><span class="num">&#8962;</span><span>Beranda</span></a>';
    B.bab.forEach((b,i) => {
      h += '<a href="#'+b.id+'" class="'+(cur===b.id?'active':'')+'"><span class="num">'+(i+1)+'</span><span>'+esc(b.judul)+'</span>'+(st.done[b.id]?'<span class="done">&#10003;</span>':'')+'</a>';
    });
    toc.innerHTML = h;
    const n = B.bab.filter(b => st.done[b.id]).length;
    $('#progress').textContent = n+'/'+B.bab.length;
  }

  function home(){
    let h = '<h1>'+esc(B.judul)+'</h1><p class="lead">'+B.pengantar+'</p><div class="cards">';
    B.bab.forEach((b,i) => {
      h += '<a href="#'+b.id+'" class="'+(st.done[b.id]?'isdone':'')+'"><b>'+(i+1)+'. '+esc(b.judul)+'</b><small>'+esc(b.ringkas)+(st.done[b.id]?' &middot; selesai':'')+'</small></a>';
    });
    h += '</div><div class="box"><b>Cara pakai</b>Baca urut dari bab 1 kalau baru mulai. Kalau lagi pegang berkas, langsung buka bab <a href="#checklist">Checklist per paket</a>. Centang di checklist dan nilai kuis tersimpan di HP ini saja.</div>';
    page.innerHTML = h;
  }

  function order(n, seed){
    let x = 0; for (const c of String(seed)) x = (x*31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    const rnd = () => { x = (x + 0x6D2B79F5) >>> 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = n-1; i > 0; i--){ const j = Math.floor(rnd() * (i+1)); [a[i],a[j]] = [a[j],a[i]]; }
    return a;
  }

  function chapter(b){
    const i = B.bab.indexOf(b);
    let h = '<p class="tag">Bab '+(i+1)+'</p><h1>'+esc(b.judul)+'</h1>'+b.isi;
    if (b.quiz && b.quiz.length){
      h += '<h2>Kuis singkat</h2><div class="quiz" id="quiz">';
      b.quiz.forEach((q,qi) => {
        h += '<div class="q" data-q="'+qi+'"><p>'+(qi+1)+'. '+esc(q.t)+'</p>';
        order(q.p.length, b.id+qi).forEach(oi => { h += '<button class="opt" data-o="'+oi+'">'+esc(q.p[oi])+'</button>'; });
        h += '<div class="why" hidden></div></div>';
      });
      h += '<p class="score" id="score"></p></div>';
    }
    h += '<p><button class="btn ghost" id="markBtn">'+(st.done[b.id]?'&#10003; Sudah selesai (klik untuk batal)':'Tandai bab ini selesai')+'</button></p>';
    const prev = B.bab[i-1], next = B.bab[i+1];
    h += '<div class="pager">'+(prev?'<a class="btn ghost" href="#'+prev.id+'">&larr; '+esc(prev.judul)+'</a>':'<span></span>')+(next?'<a class="btn" href="#'+next.id+'">'+esc(next.judul)+' &rarr;</a>':'<a class="btn" href="#">Kembali ke beranda</a>')+'</div>';
    page.innerHTML = h;
    setupQuiz(b); setupCek(); setupGloss();
    $('#markBtn').onclick = () => { st.done[b.id] = !st.done[b.id]; save(); route(); };
  }

  function setupQuiz(b){
    const box = $('#quiz'); if(!box) return;
    const ans = st.quiz[b.id] || {};
    const show = () => {
      const n = Object.keys(ans).length, ok = Object.keys(ans).filter(k => ans[k] === b.quiz[k].a).length;
      $('#score').textContent = n ? ('Skor: '+ok+' dari '+b.quiz.length+(n<b.quiz.length?' (belum semua dijawab)':'')) : '';
    };
    box.querySelectorAll('.q').forEach(el => {
      const qi = +el.dataset.q, q = b.quiz[qi];
      const mark = chosen => {
        el.querySelectorAll('.opt').forEach(btn => {
          const oi = +btn.dataset.o;
          btn.classList.toggle('right', oi === q.a);
          btn.classList.toggle('wrong', oi === chosen && chosen !== q.a);
        });
        const w = el.querySelector('.why'); w.hidden = false;
        w.textContent = (chosen === q.a ? 'Benar. ' : 'Belum tepat. ') + q.k;
      };
      if (qi in ans) mark(ans[qi]);
      el.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
        ans[qi] = +btn.dataset.o; st.quiz[b.id] = ans;
        if (Object.keys(ans).length === b.quiz.length) st.done[b.id] = true;
        save(); mark(ans[qi]); show(); renderToc(b.id);
      });
    });
    const reset = document.createElement('button');
    reset.className = 'btn ghost'; reset.textContent = 'Ulangi kuis';
    reset.onclick = () => { delete st.quiz[b.id]; save(); route(); };
    box.appendChild(reset);
    show();
  }

  function setupCek(){
    document.querySelectorAll('ul.cek').forEach(ul => {
      const id = ul.dataset.cek; const saved = st.cek[id] || {};
      const items = [...ul.children];
      items.forEach((li,k) => {
        const txt = li.innerHTML;
        li.innerHTML = '<input type="checkbox" id="c-'+id+'-'+k+'"><span>'+txt+'</span>';
        const cb = li.querySelector('input');
        cb.checked = !!saved[k]; li.classList.toggle('checked', cb.checked);
        li.querySelector('span').onclick = () => cb.click();
        cb.onchange = () => { saved[k] = cb.checked; st.cek[id] = saved; save(); li.classList.toggle('checked', cb.checked); count(); };
      });
      const tools = document.createElement('div'); tools.className = 'cek-tools';
      tools.innerHTML = '<span></span><button type="button">Kosongkan centang</button>';
      ul.before(tools);
      const count = () => { const n = items.filter((_,k)=>saved[k]).length; tools.firstChild.textContent = n+' dari '+items.length+' sudah dicek'; };
      tools.querySelector('button').onclick = () => { st.cek[id] = {}; save(); route(); };
      count();
    });
  }

  function setupGloss(){
    const box = $('#gloss'); if(!box) return;
    const q = $('#glossQ');
    const draw = () => {
      const s = q.value.trim().toLowerCase();
      const list = B.istilah.filter(x => !s || (x[0]+' '+x[1]).toLowerCase().includes(s));
      box.innerHTML = list.length ? list.map(x => '<dt>'+esc(x[0])+'</dt><dd>'+x[1]+'</dd>').join('') : '<p>Tidak ketemu. Coba kata lain.</p>';
    };
    q.oninput = draw; draw();
  }

  function route(){
    const id = location.hash.replace(/^#\/?/, '');
    const b = B.bab.find(x => x.id === id);
    renderToc(b ? b.id : null);
    if (b) chapter(b); else home();
    toc.classList.remove('open'); scrim.classList.remove('show');
    window.scrollTo(0,0);
    document.title = (b ? b.judul+' · ' : '') + 'Buku Saku Pengadaan';
  }
  $('#menuBtn').onclick = () => { toc.classList.add('open'); scrim.classList.add('show'); };
  scrim.onclick = () => { toc.classList.remove('open'); scrim.classList.remove('show'); };
  window.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(()=>{}); }
})();
