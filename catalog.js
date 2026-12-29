globalThis.CATALOG = (() => {
  const PRICE = [0, 246, 471, 682];
  const REGULAR = 275;
  const FRIEND_OFF = 20, REWARD_MONTHS = 2;
  const MAX_RINGS = 9;
  const SIZES = [[6,16.5],[7,17.3],[8,18.1],[9,19],[10,19.8],[11,20.6],[12,21.4],[13,22.2],[14,23]];
  const COLORS = { silver: ['Silver','銀色'], black: ['Black','黑色'], gold: ['Champagne Gold','香檳金'] };
  const dhl = (d, p) => [['DHL Express, ' + d + ' business days', 'DHL 快遞，' + d + ' 個工作天', p]];
  const REGIONS = {
    US: ['United States', '美國', [['Standard, 7–10 business days', '標準，7–10 個工作天', 7.95], ['Expedited, 2–3 business days', '快速，2–3 個工作天', 14.95], ['Overnight, 1 business day', '隔日，1 個工作天', 29.95]], ['US']],
    CA: ['Canada', '加拿大', dhl('3–5', 24.95), ['CA']], MX: ['Mexico', '墨西哥', dhl('3–6', 29.95), ['MX']],
    HK: ['Hong Kong', '香港', dhl('4–7', 34.95), ['HK']], JP: ['Japan', '日本', dhl('4–7', 34.95), ['JP']],
    KR: ['South Korea', '韓國', dhl('4–7', 34.95), ['KR']], SG: ['Singapore', '新加坡', dhl('4–7', 34.95), ['SG']],
    AU: ['Australia', '澳洲', dhl('5–8', 39.95), ['AU']], UK: ['United Kingdom', '英國', dhl('4–7', 39.95), ['GB']],
    EU: ['European Union', '歐盟', dhl('4–8', 39.95), 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ')],
    INTL: ['Other countries', '其他國家', dhl('5–10', 44.95), 'AE AR BR CH CL CO CR ID IL IN IS KW MO MY NO NZ PA PE PH QA SA TH TR UY VN ZA'.split(' ')],
  };
  const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
  const CBE_RATE = 0.015, CBE_CAP = 1;
  const CBE_NOTE = ['Since January 1, 2026, California has charged this fee on new products with a built-in battery that is not easy to remove. The state requires it to be shown on your receipt. ELVÉRA pays it for you.', '從 2026 年 1 月 1 日起，加州對內建電池、又不容易拆下來的新產品收這筆費用。加州稅局規定要在收據上寫出來。ELVÉRA 已經替你付了。'];
  const ringTotal = n => Math.floor(n / 3) * PRICE[3] + PRICE[n % 3];
  const quote = (n, region, ship, off = 0, rate = 0, state = '') => {
    const c = x => Math.round(x * 100);
    const was = c(n * REGULAR), full = c(n * PRICE[1]), goods = c(ringTotal(n)), shipping = c(REGIONS[region][2][ship][2]), less = Math.min(off, goods), tax = Math.round((goods - less) * rate);
    const fee = region === 'US' && state === 'CA' ? n * Math.min(c(CBE_CAP), Math.round((goods - less) / n * CBE_RATE)) : 0;
    return { was, full, goods, off: less, shipping, tax, fee, feePaid: fee, total: goods - less + shipping + tax };
  };
  const TAX_STATES = ['CA'];
  return { CBE_NOTE, TAX_STATES, PRICE, REGULAR, FRIEND_OFF, REWARD_MONTHS, MAX_RINGS, SIZES, COLORS, REGIONS, STATES, ringTotal, quote };
})();
