(() => {
  const selector = 'button:not(.pwa-toggle,.pwa-lesson-head,.pwa-brand-btn,[role=switch]), a[class*="btn"],label.btn-secondary';
  const decorate = node => {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) node.classList.add('apple-button');
    node.querySelectorAll(selector).forEach(b => b.classList.add('apple-button'));
  };
  AppleButtons.grow = 5;
  AppleButtons.lean = 6;
  decorate(document.body);
  new MutationObserver(records => records.forEach(r => {
    if (r.type === 'attributes') {
      if (!r.target.classList.contains('apple-button') && r.target.matches(selector))
        r.target.classList.add('apple-button');
    } else r.addedNodes.forEach(decorate);
  })).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});

  // Displace only the backdrop along the rounded rim, keeping the lettering sharp.
  const canvas = document.createElement('canvas');
  canvas.width = 180; canvas.height = 96;
  const ctx = canvas.getContext('2d');
  const map = ctx.createImageData(180,96);
  for (let y=0;y<96;y++) for (let x=0;x<180;x++) {
    const dx = x-89.5, dy = y-47.5;
    const u = Math.max(0, Math.abs(dx)-65)*Math.sign(dx);
    const v = Math.max(0, Math.abs(dy)-23)*Math.sign(dy);
    const scale = 4.7 * Math.min(1,Math.hypot(u,v)/24);
    map.data.set([128-u*scale,128-v*scale,128,255], (y*180+x)*4);
  }
  ctx.putImageData(map,0,0);
  const lens = document.createElement('div');
  lens.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="qwiz-rim" x="0%" y="0%" width="100%" height="100%"><feImage href="'+canvas.toDataURL()+'" width="100%" height="100%" preserveAspectRatio="none" result="rim"/><feDisplacementMap in="SourceGraphic" in2="rim" scale="17" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
  document.body.append(lens);
  const glass = '.day-pill,.pwa-day-pill,.lesson-subject,.pwa-lesson-subj';
  document.addEventListener('pointermove', e => {
    const target = e.target.closest(glass);
    if (!target || e.pointerType === 'touch') return;
    const box = target.getBoundingClientRect();
    const x = (e.clientX-box.left)/box.width, y = (e.clientY-box.top)/box.height;
    target.style.setProperty('--glint', (100*x)+'% '+(100*y)+'%');
    target.style.setProperty('--tilt', ((x-.5)*5)+'deg');
  },{passive:true});

  const post = async (path, body) => {
    const response = await fetch('https://mesh-ai-proxy.onrender.com/admin/'+path, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || 'Ошибка сервера');
    return data;
  };
  function mount(host, credentials, role) {
    const owner = role === 'owner';
    host.className = 'qw-staff';
    host.innerHTML = '<strong>Аккаунты · '+({owner:'владелец',admin:'администратор',moderator:'модератор'})[role]+'</strong>'+
      '<form><input placeholder="Найти по никнейму" aria-label="Никнейм"><button>Найти</button></form>'+
      '<output role="status"></output><section></section>';
    const list = host.querySelector('section'), info = host.querySelector('output');
    const search = host.querySelector('input');
    let sequence=0;
    async function run(action, target='', role='', new_password='') {
      const current = ++sequence;
      info.textContent = 'Загрузка…';
      try {
        const data = await post('accounts',{...credentials, action,target,role,new_password});
        if (current !== sequence) return;
        if (action !== 'list') return run('list',search.value);
        list.replaceChildren();
        info.textContent = data.accounts.length ? 'Показано записей · '+data.accounts.length : 'Нет записей';
        for (const a of data.accounts) {
          const row = document.createElement('div');
          const name = document.createElement('span');
          name.textContent = a.login+(a.banned?' · бан':'')+(a.role?' · '+a.role:'');
          row.append(name);
          function button(label,action,value) {
            const b = document.createElement('button');
            b.type='button'; b.textContent=label;
            b.onclick=()=> {
              if (b.dataset.confirm !== 'yes') {
                b.dataset.confirm='yes'; b.textContent='Подтвердить?';
                setTimeout(()=>{b.dataset.confirm=''; b.textContent=label;},4000);
              } else run(action,a.login,value);
            };
            row.append(b);
          }
          if (!a.login.startsWith('@') && (!a.role || owner))
            button(a.banned?'Разбанить':'Бан',a.banned?'unban':'ban');
          if (owner) {
            if (a.role!=='admin') button('Админ','grant','admin');
            if (a.role!=='moderator') button('Модератор','grant','moderator');
            if (a.role) button(a.login.startsWith('@')?'Удалить':'Снять права','grant','');
          }
          list.append(row);
        }
      } catch(e) { info.textContent=e.message; }
    }
    host.querySelector('form').onsubmit=e=>{e.preventDefault();run('list',search.value);};
    if (owner) {
      const create=document.createElement('form');
      create.innerHTML='<input required placeholder="Логин без @" minlength="3" maxlength="32"><input type="password" autocomplete="new-password" placeholder="Пароль от 12 знаков" required minlength="12"><select aria-label="Роль"><option value="moderator">Модератор · баны</option><option value="admin">Админ · баны, техработы и объявления</option></select><button>Создать учётку</button>';
      create.onsubmit=e=>{
        e.preventDefault();
        const [login,password,role] = create.elements;
        run('create',login.value,role.value,password.value);
        password.value='';
      };
      host.append(create);
    }
    run('list');
  }
  window.QwizStaff={post,mount};
})();
