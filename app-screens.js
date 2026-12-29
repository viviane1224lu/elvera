const STAGES = {
  everyday: { name: ['Everyday', '日常'],
    text: ['Mood, energy and movement, with a few kind words for the day. Women and men each have their own page, and women can log their periods.', '記心情、精神和運動，每天有一句貼心話。女生和男生各有一頁，女生還可以記經期。'],
    shots: [['everyday-women', 'Everyday for women', '女生日常'], ['everyday-women-2', 'Mood, notes and music', '心情、日記和音樂'], ['everyday-men', 'Everyday for men', '男生日常']] },
  pregnancy: { name: ['Pregnancy', '孕期'],
    text: ['See your week and your estimated due date. Keep your visits and the questions you want to ask in one place.', '看看現在第幾週、預產期大約哪天。產檢時間和想問的問題，也都記在一起。'],
    shots: [['pregnancy', 'Your week and due date', '週數和預產期']] },
  midlife: { name: ['Midlife', '更年期'],
    text: ['Tap how today went, look back on two weeks, and pick one small thing to do for yourself. For women and for men.', '點一下記錄今天怎麼樣，回頭看看這兩週，再挑一件小事照顧自己。女生、男生都有。'],
    shots: [['midlife-women', 'Midlife for women', '女生更年期'], ['midlife-women-2', 'Care for yourself today', '今天照顧自己'], ['midlife-men', 'Midlife for men', '男生更年期']] },
  seniors: { name: ['Seniors', '長者'],
    text: ['Bigger words, and a button that reads the page aloud. Say what to remember today and set an alarm for it.', '字更大，按一下就念給你聽。今天要記得的事，用講的就好，還能設鬧鐘。'],
    shots: [['seniors', 'Read aloud and remember today', '念給我聽、今天要記得']] },
};
const ICON = {
  share: '<circle cx="9" cy="9" r="3"/><path d="M3.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500M15.500 6.300a3 3 0 0 1 0 5.400M17 14c2.200.600 3.500 2.400 3.500 5"/>',
  notes: '<path d="M4 5.500h16v11H10.500L6 20v-3.500H4z"/>',
  place: '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
  stress: '<path d="M3 10c3-5 6-5 9 0s6 5 9 0M3 16c3-5 6-5 9 0s6 5 9 0"/>',
  oxygen: '<path d="M12 3.500s-6 6.500-6 10.500a6 6 0 0 0 12 0c0-4-6-10.500-6-10.500z"/>',
  food: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 21v-7h-2.500V8c0-3 2.500-5 2.500-5z"/>',
  mood: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14.200c1.800 2.400 5.200 2.400 7 0M9 9.500v.500M15 9.500v.500"/>',
  journal: '<path d="M6 3.500h12v17H6zM9.500 8h5M9.500 12h5"/>',
  sleep: '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',
  hrv: '<path d="M3 12h4l2.500-6 4.500 12 2.500-6H21"/>',
  steps: '<path d="M5 20V13M12 20V5M19 20v-9"/>',
  move: '<path d="M3 9v6M6.500 6.500v11M17.500 6.500v11M21 9v6M6.500 12h11"/>',
  remind: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>',
};
const FAMILY = {
  share: { name: ['Share your day', '分享日常'], text: ['Sleep, heart rate, stress and steps. You can get a note when a day looks different.', '睡眠、心率、壓力和步數。家人和平常不太一樣時，也能收到通知。'], shots: [['family-group', 'Everyone in one group', '全家在同一個群組'], ['family-summary', 'Their day, and what to tell you about', '家人的一天，和想收到的通知']] },
  notes: { name: ['Leave a note', '留言給家人'], text: ['A few words for everyone in the group.', '留句話，群組裡的家人都看得到。'], shots: [['family-message']] },
  place: { name: ['Share your location', '分享位置'], text: ['Only when you choose.', '想分享時才分享。'], shots: [['family-location']] },
};
const DAY = {
  heart: { name: ['Heart rate', '心率'], text: ['Any time you want it', '想看就量'], shots: [['03-heart']] },
  oxygen: { name: ['Oxygen Trend', '血氧趨勢'], text: ['Beside your usual', '和平常比一比'], shots: [['04-oxygen']] },
  hrv: { name: ['HRV', 'HRV'], text: ['Beside your usual', '和平常比一比'], shots: [['hrv']] },
  stress: { name: ['Stress', '壓力'], text: ['One easy number', '一個數字就懂'], shots: [['stress']] },
  steps: { name: ['Steps', '步數'], text: ['When you walked most', '哪一段走最多'], shots: [['05-steps']] },
  sleep: { name: ['Sleep', '睡眠'], text: ['How long, how deeply', '睡多久、睡多深'], shots: [['02-sleep']] },
  food: { name: ['Food and calories', '飲食和熱量'], text: ['Snap your meal and see roughly how many calories.', '拍張照，看看大約幾大卡。'], shots: [['food', 'Take a photo, check the list, save', '拍照、看一下對不對、存起來'], ['calories', 'Your whole day on one page', '一整天放在同一頁']] },
};
const KEEP = {
  mood: { name: ['Mood and energy', '心情和精神'], text: ['Tap a face, and it is saved.', '點一個表情，就記好了。'], shots: [['everyday-women-2', 'Mood, notes and music', '心情、日記和音樂']] },
  journal: { name: ['Journal and photos', '日記和照片'], text: ['A few words and photos to look back on.', '寫幾句話，放上照片，以後再回來看。'], shots: [['journal', 'A few lines and photos', '幾句話和照片'], ['memories', 'Look back on a day', '回頭看那一天']] },
  move: { name: ['Workouts', '運動'], text: ['Walk, run, ride or train.', '走路、跑步、騎車、重訓。'], shots: [['06-move']] },
  remind: { name: ['Reminders', '生活提醒'], text: ['Medicine, water and moving.', '吃藥、喝水、起來動一動。'], shots: [['08-reminders']] },
};
const GALLERY = { ...STAGES, ...FAMILY, ...DAY, ...KEEP,
  today: { name: ['Today at a glance', '今天一眼看懂'], text: ['Your whole day on one page.', '一整天放在同一頁。'], shots: [['01-today']] } };
const shot = n => ROOT + 'img/' + t('en', 'zh') + '-' + n + '.webp';
let stage = 'everyday';
function openGallery(key) {
  const g = GALLERY[key];
  $('galTitle').textContent = t(...g.name);
  $('galClose').setAttribute('aria-label', t('Close', '關閉'));
  $('galShots').innerHTML = g.shots.map(([img, en, zh]) => {
    const cap = en ? t(en, zh) : t(...g.text);
    return `<figure><img src="${shot(img)}" width="716" height="1535" alt="${t('App screen: ', 'App 畫面：')}${cap}"><figcaption>${cap}</figcaption></figure>`;
  }).join('');
  $('gal').showModal();
  $('gal').scrollTop = 0; $('galShots').scrollLeft = 0;
}
function drawApp() {
  const s = STAGES[stage];
  $('tabs').innerHTML = Object.keys(STAGES).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === stage}">${t(...STAGES[k].name)}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = () => { stage = b.dataset.k; drawApp(); $('tabs').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); });
  $('stageImg').src = shot(s.shots[0][0]);
  $('stageImg').alt = t('App screen: ', 'App 畫面：') + t(s.shots[0][1], s.shots[0][2]);
  $('stageTxt').innerHTML = `<p>${t(...s.text)}</p><button class="see" type="button">${s.shots.length > 1 ? t('See all ' + s.shots.length + ' screens', '看全部 ' + s.shots.length + ' 個畫面') : t('See the screen', '放大看畫面')}</button>${stage === 'seniors' ? '' : `<p class="note">${t('The dates you log here stay on your phone.', '你在這裡記的日子，只留在你的手機裡。')}</p>`}`;
  $('stageTxt').querySelector('button').onclick = $('stageBtn').onclick = () => openGallery(stage);
const rows = o => Object.keys(o).map(k => `<button class="row1 k-${k}" type="button" data-open="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg><span><b>${t(...o[k].name)}</b><small>${t(...o[k].text)}</small></span><i aria-hidden="true"></i></button>`).join('');
  $('dayTiles').innerHTML = rows(DAY); $('famRows').innerHTML = rows(FAMILY); $('keepRows').innerHTML = rows(KEEP);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openGallery(b.dataset.open); });
$('galClose').onclick = () => $('gal').close();
$('gal').addEventListener('click', e => { if (e.target === $('gal')) $('gal').close(); });
