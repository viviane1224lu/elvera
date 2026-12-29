const { TAX_STATES, PRICE, REGULAR, FRIEND_OFF, REWARD_MONTHS, MAX_RINGS, SIZES, COLORS, REGIONS, STATES, ringTotal, quote } = CATALOG;
const SOON = !!window.ELVERA_SOON;
const API = '';
let lang = 'en';
try { if (localStorage.getItem('elvera.lang') === 'zh-TW') lang = 'zh-TW'; } catch (e) {}
const t = (en, zh) => lang === 'en' ? en : zh;
const $ = id => document.getElementById(id);
const usd = n => 'US$' + (Number.isInteger(n) ? n : n.toFixed(2));
const colorName = c => t(...COLORS[c]);
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-zh]').forEach(e => {
    if (e.dataset.en === undefined) e.dataset.en = e.innerHTML;
    e.innerHTML = t(e.dataset.en, e.dataset.zh);
  });
  document.querySelectorAll('[data-shot]').forEach(e => { e.src = 'img/' + t('en', 'zh') + '-' + e.dataset.shot + '.webp'; });
  $('lang').textContent = t('繁體中文', 'English');
  $('lang').lang = t('zh-TW', 'en');
  drawBag();
  if (window.onLang) window.onLang();
}
let bag = [];
try {
  bag = JSON.parse(localStorage.getItem('elvera.test.bag') || '[]')
    .filter(r => r && Object.hasOwn(COLORS, r.color) && SIZES.some(s => s[0] === r.size)).slice(0, MAX_RINGS);
} catch (e) { bag = []; }
function saveBag() { try { localStorage.setItem('elvera.test.bag', JSON.stringify(bag)); } catch (e) {} drawBag(); }
const ringRow = (r, i) => `<div class="row"><img src="img/ring-${r.color}.webp" alt=""><div><b>ELVÉRA ONE</b><small>${colorName(r.color)} · US ${r.size}</small></div>${i === null ? '' : `<button type="button" data-rm="${i}">${t('Remove', '移除')}</button>`}</div>`;
function drawBag() {
  $('bagBtn').textContent = t('Bag', '購物袋') + ' (' + bag.length + ')';
  const box = $('bagBody');
  if (!box) return;
  const n = bag.length, full = n * REGULAR, sum = ringTotal(n);
  box.innerHTML = n ? bag.map(ringRow).join('') + `<div class="foot"><dl class="sum">
    <div><dt>${t('Rings', '戒指')} × ${n}</dt><dd>${usd(full)}</dd></div>
    ${full > sum ? `<div><dt>${t('Special offer', '特惠折抵')}</dt><dd>−${usd(full - sum)}</dd></div>` : ''}
    <div class="tot"><dt>${t('Subtotal', '小計')}</dt><dd>${usd(sum)}</dd></div></dl>
    <p class="note" style="margin:0 0 16px">${t('Shipping and tax are added at checkout.', '運費和稅金在結帳時計算。')}</p>
    <p class="note" style="margin:0 0 16px">${t('Have a friend’s code? Enter it at checkout and save ' + usd(FRIEND_OFF) + '.', '有朋友的推薦碼？結帳時輸入，折 ' + usd(FRIEND_OFF) + '。')}</p>
    <a class="btn wide" href="checkout.html">${t('Check out', '結帳')}</a></div>`
    : `<p>${t('Your bag is empty. Pick a color and size to start.', '購物袋是空的，先選顏色和尺寸。')}</p>`;
  box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { bag.splice(+b.dataset.rm, 1); saveBag(); });
}
$('lang').onclick = () => { lang = t('zh-TW', 'en'); try { localStorage.setItem('elvera.lang', lang); } catch (e) {} applyLang(); };
