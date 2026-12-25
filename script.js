/* Violet Bùi — Personal Hub */

/* ── Nav: progress, active link, burger, to-top ── */
(() => {
  const nav = document.getElementById('nav');
  const bar = document.getElementById('progress');
  const top = document.getElementById('toTop');
  const links = [...document.querySelectorAll('.nav-links a')];
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
    top.classList.toggle('show', h.scrollTop > 700);
    let cur = null;
    links.forEach(a => {
      const s = document.querySelector(a.getAttribute('href'));
      if (s && s.getBoundingClientRect().top < 140) cur = a;
    });
    links.forEach(a => a.classList.toggle('on', a === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.getElementById('burger').onclick = () => nav.classList.toggle('open');
  links.forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
})();

/* ── Reveal on scroll ── */
(() => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* ── Marquees: duplicate content for seamless loop ── */
(() => {
  document.querySelectorAll('.logo-track').forEach(t => {
    const html = t.dataset.logos.split(',').map(f =>
      `<div class="logo-card"><img src="logo/${f}" alt="Brand logo" loading="lazy"></div>`).join('');
    t.innerHTML = html + html;
  });
  const g = document.querySelector('.marquee-track');
  if (g) g.innerHTML += g.innerHTML;
})();

/* ── Hobbies: swipe card stack ── */
(() => {
  const CARDS = [
    { title: 'Storytelling — Kể Chuyện Bằng Hình Ảnh', eyebrow: 'ILLUSTRATION & DESIGN', img: 'about-me/JPG/storytelling.jpg',
      detail: 'Tôi tin rằng mỗi chúng ta đều mang những câu chuyện độc bản. Qua Minh hoạ (Illustration) & Thiết kế, tôi cô đọng những cảm xúc âm thầm — từ giấc mơ, khao khát tự do đến nốt trầm burnout — thành ngôn ngữ thị giác đầy chất thơ, kết hợp cùng AI giúp mọi người tự do biến ý tưởng thành hiện thực.',
      tags: ['Storytelling', 'Illustration', 'AI & Design'] },
    { title: 'Cà Phê & Không Gian', eyebrow: 'COFFEE CULTURE', img: 'about-me/caphe.png',
      detail: "Tôi tin rằng không gian tạo nên trải nghiệm. Mỗi góc của Le'Monet được thiết kế để chạm đến cảm xúc — nơi mùi cà phê và ánh sáng tự nhiên cộng hưởng với nghệ thuật.",
      tags: ["Le'Monet", 'Interior', 'Coffee Culture'], link: ['Instagram Le\'Monet', 'https://www.instagram.com/lemonet.artcafe/'] },
    { title: 'Phim Ảnh', eyebrow: 'CINEMA', img: 'about-me/phimanh.jpeg',
      detail: 'Mỗi bộ phim là một thế giới hình ảnh và cảm xúc độc bản. Từ nhịp điệu ánh sáng, màu sắc khung hình đến góc quay — điện ảnh luôn là nguồn nuôi dưỡng giác quan và tư duy visual direction của tôi.',
      tags: ['Cinema', 'Film', 'Visual Storytelling'] },
    { title: 'Hội Hoạ', eyebrow: 'FINE ART', img: 'about-me/hoihoa.png',
      detail: 'Hội hoạ dạy tôi về sự hoà quyện của chất liệu, hình khối và bố cục. Mỗi nét cọ không chỉ tả thực mà còn gửi gắm những rung động nội tâm và ngôn ngữ cảm xúc lắng đọng.',
      tags: ['Art', 'Painting', 'Composition'], link: ['Xem tranh trên Instagram', 'https://www.instagram.com/violetcarnival/'] },
    { title: 'Đọc Sách', eyebrow: 'BOOKS', img: 'about-me/sach.jpg',
      detail: 'Sách là nguồn cảm hứng sáng tạo vô tận. Từ những chuyến phiêu lưu kỳ diệu đến tâm lý học chưa có lời giải, tất cả đều là vết tích tri thức của thời gian.',
      tags: ['Books', 'Psychology', 'Philosophy'] },
    { title: 'Biển & Thiên Nhiên', eyebrow: 'NATURE', img: 'about-me/bien.jpg',
      detail: 'Palette màu sắc chủ đạo của tôi luôn chịu ảnh hưởng từ biển. Màu xanh sâu, ánh bạc của sóng, sự tĩnh lặng bên dưới bề mặt — đó là nơi tôi tìm lại chính mình. Biển còn đại diện cho sự tự do và những điều kỳ diệu chưa được khám phá.',
      tags: ['Ocean', 'Nature', 'Mindfulness'] },
    { title: 'Nhiếp Ảnh', eyebrow: 'PHOTOGRAPHY', img: 'about-me/nhiepanh.jpg',
      detail: 'Nhiếp ảnh rèn cho tôi khả năng quan sát ánh sáng, khoảnh khắc và câu chuyện trong từng khung hình. Đó là kỹ năng nền tảng cho mọi quyết định visual direction. Violet đang chuẩn bị tạo blog để chia sẻ thêm những hình ảnh quý giá của mình đó!',
      tags: ['Photography', 'Light', 'Storytelling'] },
    { title: 'Du Lịch & Khám Phá', eyebrow: 'TRAVEL', img: 'moments/10.jpg',
      detail: 'Không chỉ khoảng thời gian du học ở Mỹ, Violet rất vui vì có cơ hội du lịch gần 20 nước trên thế giới. Và Violet lưu trữ trải nghiệm văn hoá, ẩm thực, lịch sử và kiến trúc bằng những chiếc clip nhỏ trên kênh tiktok cá nhân. Hãy follow nếu bạn cũng thích khám phá thế giới nhé.',
      tags: ['Travel', 'Culture', 'Inspiration'], link: ['Follow TikTok', 'https://www.tiktok.com/@violetbui.artist'] }
  ];
  const stage = document.getElementById('hobStage');
  if (!stage) return;
  const dots = document.getElementById('hobDots');
  const curEl = document.getElementById('hobCur');
  const n = CARDS.length;
  document.getElementById('hobTot').textContent = String(n).padStart(2, '0');
  let idx = 0;

  const els = CARDS.map((c, i) => {
    const el = document.createElement('article');
    el.className = 'hcard';
    el.innerHTML = `<div class="hc-img"><img src="${c.img}" alt="${c.title}" loading="lazy"></div>
      <div class="hc-front">
        <span class="hc-eye">${c.eyebrow}</span><h3>${c.title}</h3>
        <button class="hc-btn hc-open" type="button">Xem chi tiết</button>
      </div>
      <div class="hc-detail">
        <button class="hc-close" type="button" aria-label="Đóng">✕</button>
        <span class="hc-eye">${c.eyebrow}</span><h3>${c.title}</h3><p>${c.detail}</p>
        ${c.link ? `<a class="hc-link" href="${c.link[1]}" target="_blank" rel="noopener">${c.link[0]}</a>` : ''}
        <div class="hc-tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>`;
    el.querySelector('.hc-open').onclick = () => { el.classList.add('flipped'); stage.classList.add('has-open'); };
    el.querySelector('.hc-close').onclick = () => { el.classList.remove('flipped'); stage.classList.remove('has-open'); };
    stage.appendChild(el);
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Thẻ ' + (i + 1));
    d.onclick = () => go(i);
    dots.appendChild(d);
    return el;
  });

  function render() {
    stage.classList.remove('has-open');
    els.forEach((el, i) => {
      if (i !== idx) el.classList.remove('flipped');
      const off = (i - idx + n) % n;
      el.style.zIndex = n - off;
      if (off === 0) { el.style.transform = 'none'; el.style.opacity = 1; }
      else if (off < 3) {
        el.style.transform = `translateY(${off * 16}px) scale(${1 - off * .05}) rotate(${off % 2 ? 3 : -3}deg)`;
        el.style.opacity = 1;
      } else { el.style.transform = 'translateY(40px) scale(.85)'; el.style.opacity = 0; }
    });
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
    curEl.textContent = String(idx + 1).padStart(2, '0');
  }
  const go = i => { idx = (i + n) % n; render(); };
  document.getElementById('hobPrev').onclick = () => go(idx - 1);
  document.getElementById('hobNext').onclick = () => go(idx + 1);

  // swipe / drag top card
  let sx = null, dx = 0, top = null;
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('a,button')) return;
    top = els[idx]; sx = e.clientX; dx = 0;
    top.classList.add('dragging'); top.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    if (sx === null) return;
    dx = e.clientX - sx;
    top.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  });
  const end = () => {
    if (sx === null) return;
    top.classList.remove('dragging');
    sx = null;
    if (Math.abs(dx) > 90) go(idx + (dx < 0 ? 1 : -1)); else render();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  addEventListener('keydown', e => {
    const r = stage.getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) return;
    if (e.key === 'ArrowRight') go(idx + 1);
    if (e.key === 'ArrowLeft') go(idx - 1);
  });
  render();
})();

/* ── Products: infinite centered carousel ── */
(() => {
  const track = document.getElementById('prd');
  if (!track) return;
  const vp = track.parentElement;
  const orig = [...track.children];
  const n = orig.length;
  // 3 copies: [clones][originals][clones]
  orig.forEach(it => track.appendChild(it.cloneNode(true)));
  orig.forEach(it => track.insertBefore(it.cloneNode(true), orig[0]));
  const items = [...track.children];
  items.forEach((it, i) => { if (i < n || i >= 2 * n) { it.setAttribute('aria-hidden', 'true'); it.tabIndex = -1; } });
  const dots = document.getElementById('prdDots');
  orig.forEach((_, i) => {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Sản phẩm ' + (i + 1));
    d.onclick = () => go(n + i);
    dots.appendChild(d);
  });
  let cur = n;
  const px = v => parseFloat(getComputedStyle(vp).getPropertyValue(v)) || 0;
  function measure(name) { // resolve calc()/min() CSS vars to px
    const t = document.createElement('div');
    t.style.cssText = `position:absolute;visibility:hidden;width:var(${name})`;
    vp.appendChild(t); const w = t.getBoundingClientRect().width; t.remove(); return w;
  }
  function place() {
    const N = measure('--n'), A = measure('--a'), G = measure('--g');
    const x = cur * (N + G) + A / 2 - vp.clientWidth / 2;
    track.style.transform = `translateX(${-x}px)`;
    items.forEach((it, i) => it.classList.toggle('active', i === cur));
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === (cur % n)));
  }
  function go(i) { cur = i; place(); }
  track.addEventListener('transitionend', e => {
    if (e.target !== track) return;
    if (cur < n || cur >= 2 * n) { // jump silently back to the middle copy
      track.classList.add('no-anim');
      cur = n + ((cur % n) + n) % n;
      place();
      track.offsetHeight;
      track.classList.remove('no-anim');
    }
  });
  items.forEach((it, i) => {
    it.addEventListener('click', e => { if (i !== cur) { e.preventDefault(); go(i); } });
    it.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && i !== cur) { e.preventDefault(); go(i); } });
  });
  document.getElementById('prdPrev').onclick = () => go(cur - 1);
  document.getElementById('prdNext').onclick = () => go(cur + 1);
  // swipe
  let sx = null;
  vp.addEventListener('pointerdown', e => { sx = e.clientX; });
  vp.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
  addEventListener('resize', () => { track.classList.add('no-anim'); place(); requestAnimationFrame(() => track.classList.remove('no-anim')); });
  track.classList.add('no-anim'); place(); requestAnimationFrame(() => track.classList.remove('no-anim'));
})();

/* ── Timeline: lamp glow follows scroll, nodes light up ── */
(() => {
  const tl = document.getElementById('tl');
  if (!tl) return;
  const fill = document.getElementById('tlFill');
  const runner = document.getElementById('tlRunner');
  const items = [...tl.querySelectorAll('.tl-item')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: .1 });
  items.forEach(i => io.observe(i));
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = tl.getBoundingClientRect();
    const y = Math.max(0, Math.min(r.height, innerHeight * .55 - r.top));
    fill.style.height = y + 'px';
    runner.style.top = y + 'px';
    runner.style.opacity = y > 0 && y < r.height ? 1 : (y <= 0 ? 0 : 1);
    items.forEach(it => {
      const mid = it.offsetTop + it.offsetHeight / 2;
      it.classList.toggle('lit', y >= mid);
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();

/* ── Card liên hệ ──
   Thư đi qua Google Apps Script (mã ở google-sheet/Code.gs): lưu Google Sheet, nhắn Telegram, gửi mail.
   Sửa Code.gs thì vào Deploy → Manage deployments → sửa bản đang có (New version) để giữ nguyên link này. */
const CONTACT = { sheet: 'https://script.google.com/macros/s/AKfycbx5gYE9Woy1NmLKtrvoY93dO4WwGSWP_vqmmk-r3uvxqNNTT7HAP02NvvJpBysrkDDw/exec' };
(() => {
  const form = document.getElementById('contact');
  if (!form) return;
  const msg = form.querySelector('.g-msg');
  const btn = form.querySelector('button');

  // vệt sáng tráng kính: chỉ lóe một lần, khi cuộn tới lần đầu
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { form.classList.add('shine'); o.disconnect(); } }), { threshold: .45 }).observe(form);
  // nút lên đầu trang tránh đè lên con dấu
  new IntersectionObserver(es => es.forEach(e => { document.getElementById('toTop').style.visibility = e.isIntersecting ? 'hidden' : ''; })).observe(form);
  form.addEventListener('pointermove', e => {
    const r = form.getBoundingClientRect();
    form.style.setProperty('--mx', e.clientX - r.left + 'px');
    form.style.setProperty('--my', e.clientY - r.top + 'px');
  });

  const say = (t, err) => { msg.textContent = t; msg.classList.toggle('err', !!err); };
  const fields = [...form.querySelectorAll('[required]')];
  const ok = f => f.value.trim() !== '' && f.checkValidity();
  fields.forEach(f => f.addEventListener('input', () => { if (ok(f)) { f.classList.remove('bad'); f.removeAttribute('aria-invalid'); } }));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return; // bot
    const bad = fields.filter(f => !ok(f));
    fields.forEach(f => { f.classList.toggle('bad', bad.includes(f)); f.toggleAttribute('aria-invalid', bad.includes(f)); });
    if (bad.length) {
      say(bad[0].name === 'email' && bad[0].value.trim() ? 'Email chưa đúng, bạn kiểm tra lại nhé.' : 'Bạn điền giúp Violet các ô còn trống nhé.', true);
      bad[0].focus();
      return;
    }
    const [name, email, problem, help] = ['name', 'email', 'problem', 'help'].map(k => form.elements[k].value.trim());
    btn.disabled = true; say('Đang gửi…');
    try {
        // text/plain: Apps Script không nhận preflight CORS của application/json
        const r = await fetch(CONTACT.sheet, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name, email, problem, help }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || r.status); // lỗi vẫn trả về 200, nên phải xem success
        form.reset();
        say(`Cảm ơn ${name}, Violet đã nhận được thư.`);
      } catch (err) { console.warn('Contact form:', err.message); say('Thư chưa gửi được. Bạn thử lại, hoặc nhắn Violet qua Instagram nhé.', true); }
      btn.disabled = false;
  });
})();
