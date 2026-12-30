globalThis.CATALOG = (() => {
  const PRICE = globalThis.ELVERA_SOON ? [0, 275, 529, 769] : [0, 246, 471, 682];
  const REGULAR = 275;
  const FRIEND_OFF = 20, REWARD_MONTHS = 2;
  const TW = { PRICE: [0, 7800, 14800, 21600], FRIEND_OFF: 300, SHIPPING_SET: false };
  const CITIES = [['臺北市','Taipei City'],['新北市','New Taipei City'],['桃園市','Taoyuan City'],['臺中市','Taichung City'],['臺南市','Tainan City'],['高雄市','Kaohsiung City'],['基隆市','Keelung City'],['新竹市','Hsinchu City'],['新竹縣','Hsinchu County'],['苗栗縣','Miaoli County'],['彰化縣','Changhua County'],['南投縣','Nantou County'],['雲林縣','Yunlin County'],['嘉義市','Chiayi City'],['嘉義縣','Chiayi County'],['屏東縣','Pingtung County'],['宜蘭縣','Yilan County'],['花蓮縣','Hualien County'],['臺東縣','Taitung County'],['澎湖縣','Penghu County'],['金門縣','Kinmen County'],['連江縣','Lienchiang County']];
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
    TW: ['Taiwan', '台灣', [['Home delivery in Taiwan', '台灣宅配', 0]], ['TW']],
    INTL: ['Other countries', '其他國家', dhl('5–10', 44.95), 'AE AR BR CH CL CO CR ID IL IN IS KW MO MY NO NZ PA PE PH QA SA TH TR UY VN ZA'.split(' ')],
  };
  const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
  const CBE_RATE = 0.015, CBE_CAP = 1;
  const CBE_NOTE = ['Since January 1, 2026, California has charged this fee on new products with a built-in battery that is not easy to remove. The state requires it to be shown on your receipt. ELVÉRA pays it for you.', '從 2026 年 1 月 1 日起，加州對內建電池、又不容易拆下來的新產品收這筆費用。加州稅局規定要在收據上寫出來。ELVÉRA 已經替你付了。'];
  const RETURNS = {
    US: ['Return your ring within 30 days for a refund. Shipping fees are not refunded, unless we sent the wrong ring or it is faulty. We send your refund within 7 business days of getting the ring back. Your bank may take another 5 to 10 business days to show it. If the law where you live gives you more, you get that too.', '30 天內可以退貨退款。運費不退，但如果是我們寄錯或戒指有瑕疵，運費也會退。我們收到退回的戒指後，7 個工作天內退款。銀行入帳可能要再等 5 到 10 個工作天。你所在地的法律如果保障更多，就照當地的法律。'],
    TW: ['Return your ring within 7 days of delivery and we refund everything, shipping included. We send your refund within 7 business days of getting the ring back. If you paid by card, your bank may take another 7 to 14 business days to show it.', '收到後 7 天內可以退貨，全額退款，包含運費。我們收到退回的戒指後，7 個工作天內退款。刷卡的話，銀行入帳可能要再等 7 到 14 個工作天。'],
  };
  const returnsOf = region => RETURNS[region === 'TW' ? 'TW' : 'US'];
  const rewardWhen = region => { const d = region === 'TW' ? 7 : 30; return [`You get the ${REWARD_MONTHS} free months only if your friend does not return the ring within ${d} days.`, `朋友 ${d} 天內沒有退貨，你才會得到這 ${REWARD_MONTHS} 個月免費會員。`]; };
  const ringTotal = (n, P = PRICE) => Math.floor(n / 3) * P[3] + P[n % 3];
  const pricesOf = region => region === 'TW' ? TW.PRICE : PRICE, friendOff = region => region === 'TW' ? TW.FRIEND_OFF : FRIEND_OFF;
  const money = (c, region) => region === 'TW' ? 'NT$' + (c / 100).toLocaleString('en-US') : 'US$' + (c / 100).toFixed(2);
  const quote = (n, region, ship, off = 0, rate = 0, state = '') => {
    const c = x => Math.round(x * 100);
    const P = pricesOf(region), full = c(n * P[1]), was = region === 'TW' ? full : c(n * REGULAR), goods = c(ringTotal(n, P)), shipping = c(REGIONS[region][2][ship][2]), less = Math.min(off, goods), tax = Math.round((goods - less) * rate);
    const fee = region === 'US' && state === 'CA' ? n * Math.min(c(CBE_CAP), Math.round((goods - less) / n * CBE_RATE)) : 0;
    return { was, full, goods, off: less, shipping, tax, fee, feePaid: fee, total: goods - less + shipping + tax };
  };
  const TAX_STATES = ['CA'];
  return { TW, CITIES, returnsOf, rewardWhen, pricesOf, friendOff, money, CBE_NOTE, TAX_STATES, PRICE, REGULAR, FRIEND_OFF, REWARD_MONTHS, MAX_RINGS, SIZES, COLORS, REGIONS, STATES, ringTotal, quote };
})();
