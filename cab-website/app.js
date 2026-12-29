// Edit these to match the real business.
const WHATSAPP_NUMBER = ''; // e.g. '91XXXXXXXXXX'. Empty lets the customer pick the chat.
const DRIVER_ALLOWANCE = 300;
const CARS = [ // name, seats, bags, rupees per km
  ['Hatchback', 4, '2 small bags', 11, 'car-hatchback', 'Maruti Swift'], ['Sedan', 4, '3 bags', 13, 'car-sedan', 'Swift Dzire'],
  ['SUV', 6, '4 bags', 18, 'car-suv', 'Mahindra Scorpio'], ['Tempo Traveller', 12, '10 bags', 26, 'car-tempo', 'Force Traveller']];
const ROUTES = [ // from, to, approx road km
  ['Delhi','Agra',230],['Delhi','Jaipur',280],['Delhi','Amritsar',450],['Delhi','Manali',540],
  ['Jaipur','Agra',240],['Mumbai','Pune',150],['Mumbai','Goa',590],['Bengaluru','Mysuru',145],
  ['Chennai','Puducherry',155],['Kochi','Alappuzha',55],['Srinagar','Gulmarg',50]];
// name, state, categories, note, image (optional)
const PLACES = `
Agra|Uttar Pradesh|heritage|Taj Mahal and Agra Fort|agra
Jaipur|Rajasthan|heritage city|Forts, palaces and bazaars|jaipur
Delhi|Delhi|city heritage|India Gate and Old Delhi|delhi
Mumbai|Maharashtra|city coast|Gateway and sea front|mumbai
Goa|Goa|coast|Beaches at your own pace|goa
Kerala backwaters|Kerala|coast nature|Alappuzha houseboats|kerala
Golden Temple, Amritsar|Punjab|spiritual heritage|Sikh: Harmandir Sahib|amritsar
Kashmir|Jammu and Kashmir|hills nature|Meadows and snow peaks|kashmir
Manali|Himachal Pradesh|hills nature|Mountain roads and rivers|himachal
Bengaluru|Karnataka|city|Gardens and Vidhana Soudha|bengaluru
Hampi|Karnataka|heritage|Vijayanagara ruins|hampi
Mysuru|Karnataka|heritage city|The illuminated palace|mysuru
Udaipur|Rajasthan|heritage city|Lake palaces|udaipur
Jaisalmer|Rajasthan|heritage|Golden fort in the desert|jaisalmer
Kolkata|West Bengal|city heritage|Victoria Memorial|kolkata
Hyderabad|Telangana|city heritage|Charminar and old markets|hyderabad
Khajuraho|Madhya Pradesh|heritage|Carved temples
Konark|Odisha|heritage|Sun Temple
Sanchi|Madhya Pradesh|heritage spiritual|Buddhist: the Great Stupa
Ajanta and Ellora|Maharashtra|heritage|Rock-cut caves
Lucknow|Uttar Pradesh|city heritage|Imambaras and kebabs
Ahmedabad|Gujarat|city heritage|Old pols and stepwells
Chennai|Tamil Nadu|city coast|Marina Beach
Pune|Maharashtra|city|Forts and weekend drives
Chandigarh|Chandigarh|city|Rock Garden and lake
Guwahati|Assam|city|Gateway to the north-east
Andaman|Andaman and Nicobar|coast nature|Clear water and forests (fly in, then cab)|andaman
Puducherry|Puducherry|coast city|French quarter
Gokarna|Karnataka|coast spiritual|Hindu: temple town and beaches
Varkala|Kerala|coast|Cliff-top beach
Kanyakumari|Tamil Nadu|coast spiritual|Sunrise and sunset at the tip
Puri|Odisha|coast spiritual|Hindu: Jagannath Temple
Diu|Dadra, Nagar Haveli and Daman and Diu|coast|Quiet island beaches
Visakhapatnam|Andhra Pradesh|coast city|Beaches under the hills
Ladakh|Ladakh|hills nature|Pangong lake and high passes|ladakh
Munnar|Kerala|hills nature|Tea gardens|munnar
Shimla|Himachal Pradesh|hills|The Mall and toy train
Darjeeling|West Bengal|hills nature|Tea and Kanchenjunga views
Ooty|Tamil Nadu|hills nature|Nilgiri slopes
Gangtok|Sikkim|hills nature|Monasteries and mountain air
Shillong|Meghalaya|hills nature|Waterfalls and pine hills
Mount Abu|Rajasthan|hills spiritual|Jain: Dilwara temples
Coorg|Karnataka|hills nature|Coffee estates
Mussoorie|Uttarakhand|hills|Queen of the hills
Kaziranga|Assam|nature|One-horned rhinos
Jim Corbett|Uttarakhand|nature|Jungle safaris
Ranthambore|Rajasthan|nature heritage|Tiger reserve and fort
Sundarbans|West Bengal|nature|Mangrove forests
Gir|Gujarat|nature|Asiatic lions
Varanasi|Uttar Pradesh|spiritual heritage|Hindu: Kashi and the ghats|varanasi
Kedarnath|Uttarakhand|spiritual hills|Hindu: cab to Sonprayag, then trek|kedarnath
Madurai|Tamil Nadu|spiritual heritage|Hindu: Meenakshi Temple|madurai
Tirupati|Andhra Pradesh|spiritual|Hindu: Venkateswara Temple
Somnath|Gujarat|spiritual coast|Hindu: Jyotirlinga by the sea
Vaishno Devi|Jammu and Kashmir|spiritual hills|Hindu: cab to Katra
Rameswaram|Tamil Nadu|spiritual coast|Hindu: Ramanathaswamy Temple
Kamakhya|Assam|spiritual|Hindu: hill temple in Guwahati
Jama Masjid|Delhi|spiritual heritage|Muslim: Old Delhi|jamamasjid
Ajmer Sharif|Rajasthan|spiritual|Muslim: Sufi dargah
Haji Ali|Maharashtra|spiritual coast|Muslim: dargah in the sea
Hazratbal|Jammu and Kashmir|spiritual|Muslim: shrine on Dal Lake
Nagore Dargah|Tamil Nadu|spiritual|Muslim: coastal shrine
Basilica of Bom Jesus|Goa|spiritual heritage|Christian: Old Goa|bomjesus
Velankanni|Tamil Nadu|spiritual coast|Christian: Our Lady of Good Health
San Thome Basilica|Tamil Nadu|spiritual|Christian: Chennai
All Saints Cathedral|Uttar Pradesh|spiritual heritage|Christian: Prayagraj
Hemkund Sahib|Uttarakhand|spiritual hills|Sikh: cab to Govindghat, then trek
Anandpur Sahib|Punjab|spiritual|Sikh: Takht Sri Keshgarh Sahib
Patna Sahib|Bihar|spiritual|Sikh: birthplace of Guru Gobind Singh
Hazur Sahib, Nanded|Maharashtra|spiritual|Sikh: Takht on the Godavari
Bodh Gaya|Bihar|spiritual heritage|Buddhist: Mahabodhi Temple|bodhgaya
Sarnath|Uttar Pradesh|spiritual heritage|Buddhist: the first sermon
Tawang Monastery|Arunachal Pradesh|spiritual hills|Buddhist: high mountain monastery
Hemis Monastery|Ladakh|spiritual hills|Buddhist: near Leh
Ranakpur|Rajasthan|spiritual heritage|Jain: marble temple|ranakpur
Palitana|Gujarat|spiritual|Jain: Shatrunjaya hill temples
Shravanabelagola|Karnataka|spiritual heritage|Jain: the Bahubali statue
Udvada|Gujarat|spiritual|Parsi: Iranshah Atash Behram
Paradesi Synagogue, Kochi|Kerala|spiritual heritage|Jewish: old synagogue
Lotus Temple|Delhi|spiritual|Bahá'í House of Worship|lotus
`.trim().split('\n').map(l => l.split('|')).sort((a, b) => !!b[4] - !!a[4]);
const SERVICES = [
  ['Outstation','One way or round trip between cities. Pay only for the direction you travel on one-way routes.'],
  ['Airport transfer','We track your flight, wait if it is late, and meet you at arrivals.'],
  ['Local hire','Keep a car for 4 or 8 hours for shopping, meetings, weddings or temple visits.'],
  ['Tour packages','Golden Triangle, Char Dham, Kerala or Himachal: one driver for the whole route.'],
  ['Corporate','Staff pickups and client visits on one monthly bill with GST invoices.']];

const $ = id => document.getElementById(id);
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
document.documentElement.classList.add('js');

$('ticker').textContent = [...new Set(ROUTES.map(r => `${r[0]} → ${r[1]}`)), ''].join('   ✦   ').repeat(2);
$('route').innerHTML = ROUTES.map((r, i) => `<option value="${i}">${r[0]} to ${r[1]}</option>`).join('');
const carOptions = CARS.map((c, i) => `<option value="${i}">${c[0]} (${c[1]} seats)</option>`).join('');
$('car').innerHTML = $('bcar').innerHTML = carOptions;
$('car').value = $('bcar').value = 1;

const still = matchMedia('(prefers-reduced-motion: reduce)');
let shown = 0, frame;
function countTo(total) {
  cancelAnimationFrame(frame);
  if (still.matches) { shown = total; $('price').textContent = rs(total); return; }
  const start = shown, t0 = performance.now();
  (function step(t) {
    const k = Math.min(1, Math.max(0, t - t0) / 500);
    shown = start + (total - start) * k;
    $('price').textContent = rs(shown);
    if (k < 1) frame = requestAnimationFrame(step);
  })(t0);
}
function fare() {
  const [from, to, km] = ROUTES[$('route').value], car = CARS[$('car').value];
  const trip = +document.querySelector('[name=trip]:checked').value;
  const total = km * trip * car[3] + (trip === 2 ? DRIVER_ALLOWANCE : 0);
  $('routeName').textContent = `${from} ${trip === 2 ? '⇄' : '→'} ${to}, ${car[0]}`;
  countTo(total);
  $('breakup').textContent = `About ${km * trip} km × ₹${car[3]} per km` + (trip === 2 ? ` + ₹${DRIVER_ALLOWANCE} driver allowance (same day)` : '');
}
$('calc').addEventListener('change', fare); fare();

function goBook(from, to) {
  if (from !== null) $('from').value = from;
  $('to').value = to;
  $('book').scrollIntoView();
  $(from ? 'name' : 'from').focus({preventScroll: true});
}
$('useFare').onclick = () => { $('bcar').value = $('car').value; const r = ROUTES[$('route').value]; goBook(r[0], r[1]); };

const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cards = PLACES.map(([name, state, types, note, img], i) => {
  const b = document.createElement('button');
  b.className = 'place' + (img ? '' : ` noimg c${i % 4}`);
  b.dataset.n = name; b.dataset.t = types; b.dataset.q = plain([name, state, types, note].join(' ').replace('coast', 'coast beach sea'));
  b.innerHTML = (img ? `<img src="images/${img}.jpg" alt="" loading="lazy">` : '') + `<div><b>${name}</b><em>${state}</em><br>${note}</div>`;
  return b;
});
$('grid').append(...cards);
let cat = 'all', all = false;
function showPlaces() {
  const q = plain($('search').value.trim());
  const match = cards.filter(c => (cat === 'all' || c.dataset.t.split(' ').includes(cat)) && c.dataset.q.includes(q));
  const limit = all || q ? match.length : 10;
  cards.forEach(c => c.hidden = true);
  match.slice(0, limit).forEach(c => c.hidden = false);
  $('more').hidden = !!q || match.length <= 10;
  $('more').textContent = all ? 'Show fewer' : `Show all ${match.length} places`;
  const elsewhere = q ? cards.filter(c => c.dataset.q.includes(q)).length - match.length : 0;
  $('found').innerHTML = !q ? '' : `${match.length} found` +
    (elsewhere ? ` · <button class="link" data-all>${elsewhere} more in other sections</button>` : '') +
    (match.length ? '' : ` · <button class="link" data-own>Book a cab to “${esc($('search').value.trim())}”</button>`);
}
function setCat(f) {
  cat = f; all = false;
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.f === f);
  showPlaces();
}
$('filters').innerHTML = ['all','heritage','city','coast','hills','nature','spiritual'].map(f => `<button data-f="${f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('');
$('filters').onclick = e => { if (e.target.dataset.f) setCat(e.target.dataset.f); };
$('search').oninput = showPlaces;
$('more').onclick = () => { all = !all; showPlaces(); };
$('found').onclick = e => { if ('all' in e.target.dataset) setCat('all'); if ('own' in e.target.dataset) goBook(null, $('search').value.trim()); };
$('grid').onclick = e => { const b = e.target.closest('.place'); if (b) goBook(null, b.dataset.n); };
setCat('all');

// Car suggestion
$('placeList').innerHTML = PLACES.map(p => `<option value="${p[0]}">`).join('');
let picked = 1;
$('sform').onsubmit = e => {
  e.preventDefault();
  const n = +$('people').value, to = $('dest').value.trim(), q = plain(to);
  const place = q && PLACES.find(p => plain(p[0]).includes(q));
  const hilly = place && place[2].includes('hills');
  let i = CARS.findIndex(c => c[1] >= n), count = 1;
  if (i < 0) { i = CARS.length - 1; count = Math.ceil(n / CARS[i][1]); }
  else if (n <= 2 && !hilly) i = 0;
  else if (n <= 4) i = hilly ? 2 : 1;
  picked = i;
  const [name, seats, bags, rate, img, model] = CARS[i];
  $('pickImg').src = `images/${img}.jpg`; $('pickImg').alt = `${name}, for example ${model}`;
  $('pickName').textContent = `${count > 1 ? count + ' × ' : ''}${name} to ${to}`;
  $('pickWhy').textContent = `${model} or similar. ${count > 1 ? count + ' vehicles seat' : 'Seats'} ${seats * count}, ${bags}${count > 1 ? ' each' : ''}, ₹${rate}/km.` +
    (hilly && i === 2 && n <= 4 ? ' We suggest an SUV for mountain roads.' : '');
  $('pickBook').hidden = false;
  $('pick').classList.remove('arrive'); $('pick').offsetWidth; $('pick').classList.add('arrive');
};
$('pickBook').onclick = () => { $('bcar').value = picked; goBook(null, $('dest').value.trim()); };

// Moments album
const MOMENTS = {
  Family: [['family-car','Ready, set, ghoomne chalo!'],['family-road','A stop just to stretch our legs'],['family-lake','The view was worth the detour']],
  Couples: [['couple1','Just us and a long road'],['couple3','Sunset, no hurry'],['couple2','One more photo, please']],
  Friends: [['friends1','The whole gang made it to the mountains'],['friends2','Back-seat stories'],['friends3','Who has the playlist?']]};
$('moments').innerHTML = Object.keys(MOMENTS).map(k => `<button data-m="${k}">${k}</button>`).join('');
function moment(k) {
  for (const b of $('moments').children) b.setAttribute('aria-pressed', b.dataset.m === k);
  $('album').innerHTML = MOMENTS[k].map(([img, t]) => `<figure><img src="images/${img}.jpg" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('');
}
$('moments').onclick = e => { if (e.target.dataset.m) moment(e.target.dataset.m); };
moment('Family');

$('tabs').innerHTML = SERVICES.map((s, i) => `<button role="tab" data-i="${i}">${s[0]}</button>`).join('');
function tab(i) {
  [...$('tabs').children].forEach((b, n) => b.setAttribute('aria-selected', n === i));
  const p = $('panel'); p.innerHTML = `<h3>${SERVICES[i][0]}</h3><p>${SERVICES[i][1]}</p>`;
  p.style.animation = 'none'; p.offsetWidth; p.style.animation = '';
}
$('tabs').onclick = e => { if (e.target.dataset.i) tab(+e.target.dataset.i); }; tab(0);

$('cars').innerHTML = CARS.map(c => `<article><img src="images/${c[4]}.jpg" alt="${c[0]}, for example ${c[5]}" loading="lazy"><h3>${c[0]}</h3><p>Up to ${c[1]} passengers</p><p>${c[2]}, AC</p><p>₹${c[3]}/km</p></article>`).join('');
function fit() {
  const n = +$('pax').value, best = CARS.findIndex(c => c[1] >= n);
  $('paxOut').textContent = n;
  [...$('cars').children].forEach((el, i) => { el.classList.toggle('no', CARS[i][1] < n); el.classList.toggle('best', i === best); });
}
$('pax').oninput = fit; fit();

const d = new Date();
$('date').min = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
let message = '';
$('booking').onsubmit = e => {
  e.preventDefault();
  message = `Cab booking request\nName: ${$('name').value}\nMobile: ${$('phone').value}\nPickup: ${$('from').value}\nDrop: ${$('to').value}\nDate: ${$('date').value}\nCar: ${CARS[$('bcar').value][0]}`;
  $('summary').textContent = message;
  $('wa').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  $('done').hidden = false;
  $('done').scrollIntoView({block: 'nearest'});
};
$('copy').onclick = () => navigator.clipboard.writeText(message).then(() => $('copy').textContent = 'Copied', () => $('copy').textContent = 'Select the text above to copy');

// Family helper: [label, people added, promise]
const WHO = [
  ['Little ones', 1, 'Tell us their age and ask for a child seat. Extra snack stops are welcome.'],
  ['Grandparents', 2, 'Help with getting in and out, gentle driving and more frequent breaks.'],
  ['Women travelling alone', 1, 'Share your live location with home, and ask for your driver\'s details early.'],
  ['A pet', 0, 'Let us know first so we can send a pet-friendly car. Carry a seat cover.'],
  ['Lots of luggage', 0, 'Count your bags and we will suggest an SUV or Tempo Traveller.']];
$('who').innerHTML = WHO.map((w, i) => `<button type="button" data-i="${i}" aria-pressed="false">${w[0]}</button>`).join('');
$('who').onclick = e => {
  if (!e.target.dataset.i) return;
  e.target.setAttribute('aria-pressed', e.target.getAttribute('aria-pressed') !== 'true');
  const picked = [...$('who').querySelectorAll('[aria-pressed=true]')].map(b => WHO[b.dataset.i]);
  $('care').innerHTML = picked.map(w => `<li>${w[2]}</li>`).join('');
  $('pax').value = Math.max(picked.reduce((n, w) => n + w[1], 2), picked.some(w => w[0] === 'Lots of luggage') ? 5 : 0);
  fit();
};

// Headline words rise one by one.
const h1 = document.querySelector('h1');
h1.innerHTML = h1.textContent.split(' ').map((w, i) => `<span class="word" style="animation-delay:${i * .08}s">${w}</span>`).join(' ');

// Motion: reveal on scroll, hero parallax, taxi progress bar.
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold: .12});
document.querySelectorAll('main h2,.lead,.ticket,.who,.fleet article,.ticks li,.road li,details').forEach(el => { if (!el.closest('.fleet')) { el.classList.add('reveal'); io.observe(el); } });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function onScroll() {
  const p = scrollY / (document.documentElement.scrollHeight - innerHeight) || 0;
  $('bar').style.width = p * 100 + '%';
  $('taxi').style.left = `calc(${p} * (100% - 62px))`;
  if (!calm && scrollY < innerHeight) $('heroImg').style.transform = `translateY(${scrollY * .15}px)`;
  const b = $('book').getBoundingClientRect();
  document.querySelector('.float').classList.toggle('off', b.top < innerHeight * .8);
}
addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', onScroll); onScroll();
