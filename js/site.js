/* Shared behaviour: site bar, language choice, set-up video, checkpoint, previous and next, and the notebook store. */
(function(){
  var PAGES = [
    {id:'start',    file:'index.html',    title:'Start'},
    {id:'guide',    file:'guide.html',    title:'Guide'},
    {id:'rosetta',  file:'rosetta.html',  title:'Rosetta Grid', n:1, act:true},
    {id:'cold',     file:'cold.html',     title:'Read It Cold', n:2, act:true},
    {id:'predict',  file:'predict.html',  title:'Predict, Run, Explain', n:3, act:true},
    {id:'port',     file:'port.html',     title:'Port It', n:4, act:true},
    {id:'project',  file:'project.html',  title:'Same Tiny Project', n:5, act:true},
    {id:'quiz',     file:'quiz.html',     title:'Name That Language'},
    {id:'notebook', file:'notebook.html', title:'My notebook'}
  ];
  var LANG_NAMES = {ruby:'Ruby', php:'PHP', java:'Java', go:'Go'};
  var CHECK = {
    rosetta:['spot the same idea behind six different spellings','mark how much of a new language you already understand, using know it, can guess and no idea','use the six questions as a template for the next language you meet'],
    cold:['read a short program in an unfamiliar language and say what it does','use names, punctuation and shapes as clues','separate the lines you can guess from the ones you need to look up'],
    predict:['predict what a short program will print and say where your assumption came from','spot false friends, where a habit from Python or JavaScript gives the wrong answer','keep a list of surprises to check next time'],
    port:['rewrite a working program in another language one piece at a time','use an error message to find what to fix','compare two versions of the same program line by line'],
    project:['start from an empty file and build a small program in stages','check each stage against the output you expect','keep a log of what you had to look up, and wrap logic in a function'],
    quiz:['recognise a language by its shape, such as end, braces, $ on variables or typed declarations','tell related languages apart','use the giveaway lines as clues the next time you meet unfamiliar code']
  };
  var VIDEO = {
    start:{src:'videos/intro', label:'Watch the introduction'},
    rosetta:{src:'videos/rosetta', label:'Watch the set-up video'},
    cold:{src:'videos/cold', label:'Watch the set-up video'},
    predict:{src:'videos/predict', label:'Watch the set-up video'},
    port:{src:'videos/port', label:'Watch the set-up video'},
    project:{src:'videos/project', label:'Watch the set-up video'},
    quiz:{src:'videos/quiz', label:'Watch the overview video'}
  };
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  function del(k){ try{ localStorage.removeItem(k); }catch(e){} }

  var NL = window.NL = {
    PAGES: PAGES, LANG_NAMES: LANG_NAMES,
    getLang: function(){ var l = get('nl-lang'); return LANG_NAMES[l] ? l : null; },
    setLang: function(l){ if(LANG_NAMES[l]){ set('nl-lang', l); NL.refreshChip(); } },
    saveMd: function(id, md){
      if(get('nl-base-'+id) === null) set('nl-base-'+id, md);
      set('nl-md-'+id, md);
      NL.refreshTicks();
    },
    touched: function(id){
      var md = get('nl-md-'+id), base = get('nl-base-'+id);
      return md !== null && base !== null && md !== base;
    },
    getMd: function(id){ return get('nl-md-'+id); },
    clearAll: function(){
      ['rosetta-grid-v1','predict-run-explain-v1','port-it-v1','read-it-cold-v1','same-tiny-project-v1'].forEach(del);
      PAGES.forEach(function(p){ del('nl-md-'+p.id); del('nl-base-'+p.id); });
      del('nl-lang');
    },
    refreshChip: function(){
      var c = document.getElementById('nl-chip'); if(!c) return;
      var l = NL.getLang();
      c.textContent = '';
      c.appendChild(document.createTextNode('Your language: ' + (l ? LANG_NAMES[l] : 'not chosen yet')));
      var a = document.createElement('a'); a.href = 'index.html#language'; a.textContent = l ? 'change' : 'choose'; c.appendChild(a);
    },
    refreshTicks: function(){
      PAGES.forEach(function(p){
        var t = document.querySelector('[data-nl-tick="'+p.id+'"]'); if(!t) return;
        t.textContent = NL.touched(p.id) ? '✓' : '';
        t.setAttribute('aria-label', NL.touched(p.id) ? 'started' : '');
      });
    }
  };

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; }

  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    var id = document.body.getAttribute('data-nl-page') || '';
    // site bar
    var nav = el('nav','nl-nav'); nav.setAttribute('aria-label','Site');
    var inn = el('div','nl-nav-in'); nav.appendChild(inn);
    var brand = el('a','nl-brand','Learn a New Language'); brand.href = 'index.html'; inn.appendChild(brand);
    var ul = el('ul'); inn.appendChild(ul);
    PAGES.forEach(function(p){
      var li = el('li'); var a = el('a','', (p.n ? p.n + '. ' : '') + p.title); a.href = p.file;
      if(p.id === id) a.setAttribute('aria-current','page');
      var t = el('span','nl-tick'); t.setAttribute('data-nl-tick', p.id); a.appendChild(t);
      li.appendChild(a); ul.appendChild(li);
    });
    var chip = el('span','nl-lang'); chip.id = 'nl-chip'; inn.appendChild(chip);
    document.body.insertBefore(nav, document.body.firstChild);
    NL.refreshChip(); NL.refreshTicks();

    // set-up video, after the page header
    var v = VIDEO[id];
    if(v){
      var host = document.querySelector('header') || document.querySelector('.wrap');
      if(host){
        var box = el('div','nl-video'); var d = el('details'); d.open = true;
        var s = el('summary', '', v.label + ' (captions included)'); d.appendChild(s);
        var vid = document.createElement('video'); vid.controls = true; vid.preload = 'metadata'; vid.setAttribute('playsinline','');
        vid.poster = v.src + '.jpg';
        var so = document.createElement('source'); so.src = v.src + '.mp4'; so.type = 'video/mp4'; vid.appendChild(so);
        var tr = document.createElement('track'); tr.kind = 'captions'; tr.src = v.src + '.vtt'; tr.srclang = 'en'; tr.label = 'English'; tr.default = true; vid.appendChild(tr);
        d.appendChild(vid); box.appendChild(d);
        if(host.tagName === 'HEADER') host.parentNode.insertBefore(box, host.nextSibling); else host.insertBefore(box, host.firstChild);
      }
    }

    // checkpoint and previous / next
    var order = PAGES.map(function(p){ return p.id; });
    var i = order.indexOf(id);
    var foot = el('div','nl-foot');
    if(CHECK[id]){
      var c = el('div','nl-check'); c.appendChild(el('h2','','Checkpoint: what you can do now'));
      var ulc = el('ul'); CHECK[id].forEach(function(t){ ulc.appendChild(el('li','',t)); }); c.appendChild(ulc);
      c.appendChild(el('p','','Your answers are saved in this browser and gathered on the notebook page.')); foot.appendChild(c);
    }
    if(i >= 0){
      var pn = el('div','nl-pn');
      if(i > 0){ var pa = el('a','nl-prev','← ' + PAGES[i-1].title); pa.href = PAGES[i-1].file; pn.appendChild(pa); } else pn.appendChild(el('span'));
      if(i < PAGES.length - 1){ var na = el('a','','Next: ' + PAGES[i+1].title + ' →'); na.href = PAGES[i+1].file; pn.appendChild(na); }
      foot.appendChild(pn);
    }
    var sm = el('p','nl-small'); var la = el('a','','For lecturers'); la.href = 'lecturers.html'; sm.appendChild(la); foot.appendChild(sm);
    var ws = document.querySelectorAll('.wrap'); var wrapHost = ws.length ? ws[ws.length-1] : null;
    if(wrapHost && wrapHost.parentNode) wrapHost.parentNode.insertBefore(foot, wrapHost.nextSibling); else document.body.appendChild(foot);
  });
})();
