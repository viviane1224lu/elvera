const TW = window.ELVERA_MARKET === 'TW', ROOT = window.ELVERA_ROOT || '';
const PRICE = TW ? CATALOG.TW.PRICE : CATALOG.PRICE;
const FRIEND_OFF = TW ? CATALOG.TW.FRIEND_OFF : CATALOG.FRIEND_OFF;
const { TAX_STATES, CITIES, REGULAR, REWARD_MONTHS, MAX_RINGS, SIZES, COLORS, REGIONS, STATES, ringTotal, quote } = CATALOG;
const SOON = !!window.ELVERA_SOON;
const API = '';
const LANG_KEY = TW ? 'elvera.lang.tw' : 'elvera.lang';
let lang = TW ? 'zh-TW' : 'en';
try { const l = localStorage.getItem(LANG_KEY); if (l === 'zh-TW' || l === 'en') lang = l; } catch (e) {}
const t = (en, zh) => lang === 'en' ? en : zh;
const $ = id => document.getElementById(id);
const usd = n => TW ? 'NT$' + n.toLocaleString('en-US') : 'US$' + (Number.isInteger(n) ? n : n.toFixed(2));
const colorName = c => t(...COLORS[c]);
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-zh]').forEach(e => {
    if (e.dataset.en === undefined) e.dataset.en = e.innerHTML;
    e.innerHTML = t(e.dataset.en, e.dataset.zh);
  });
  document.querySelectorAll('[data-shot]').forEach(e => { e.src = ROOT + 'img/' + t('en', 'zh') + '-' + e.dataset.shot + '.webp'; });
  $('lang').textContent = t('繁體中文', 'English');
  $('lang').lang = t('zh-TW', 'en');
  drawBag();
  if (window.onLang) window.onLang();
}
const BAG = TW ? 'elvera.test.bag.tw' : 'elvera.test.bag';
let bag = [];
try {
  bag = JSON.parse(localStorage.getItem(BAG) || '[]')
    .filter(r => r && Object.hasOwn(COLORS, r.color) && SIZES.some(s => s[0] === r.size)).slice(0, MAX_RINGS);
} catch (e) { bag = []; }
function saveBag() { try { localStorage.setItem(BAG, JSON.stringify(bag)); } catch (e) {} drawBag(); }
const ringRow = (r, i) => `<div class="row"><img src="${ROOT}img/ring-${r.color}.webp" alt=""><div><b>ELVÉRA ONE</b><small>${colorName(r.color)} · US ${r.size}</small></div>${i === null ? '' : `<button type="button" data-rm="${i}">${t('Remove', '移除')}</button>`}</div>`;
function drawBag() {
  $('bagBtn').textContent = t('Bag', '購物袋') + ' (' + bag.length + ')';
  const box = $('bagBody');
  if (!box) return;
  const n = bag.length, full = n * (TW ? PRICE[1] : REGULAR), sum = ringTotal(n, PRICE);
  box.innerHTML = n ? bag.map(ringRow).join('') + `<div class="foot"><dl class="sum">
    <div><dt>${t('Rings', '戒指')} × ${n}</dt><dd>${usd(full)}</dd></div>
    ${full > sum ? `<div><dt>${TW || SOON ? t('Family price', '家庭價') : t('Special offer', '特惠折抵')}</dt><dd>−${usd(full - sum)}</dd></div>` : ''}
    <div class="tot"><dt>${t('Subtotal', '小計')}</dt><dd>${usd(sum)}</dd></div></dl>
    <p class="note" style="margin:0 0 16px">${TW ? t('Tax is included. Shipping is being confirmed.', '已含稅，運費確認中。') : t('Shipping and tax are added at checkout.', '運費和稅金在結帳時計算。')}</p>
    ${SOON ? `<button class="btn wide" type="button" onclick="this.nextElementSibling.hidden = false">${t('Check out', '結帳')}</button>
    <p class="note" role="status" hidden style="margin:12px 0 0">${t('Checkout opens soon.', '結帳即將開放。')}</p></div>` : `<p class="note" style="margin:0 0 16px">${t('Have a friend’s code? Enter it at checkout and save ' + usd(FRIEND_OFF) + '.', '有朋友的推薦碼？結帳時輸入，折 ' + usd(FRIEND_OFF) + '。')}</p>
    <a class="btn wide" href="checkout.html">${t('Check out', '結帳')}</a></div>`}`
    : `<p>${t('Your bag is empty. Pick a color and size to start.', '購物袋是空的，先選顏色和尺寸。')}</p>`;
  box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { bag.splice(+b.dataset.rm, 1); saveBag(); });
}
$('lang').onclick = () => { lang = t('zh-TW', 'en'); try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} applyLang(); };
