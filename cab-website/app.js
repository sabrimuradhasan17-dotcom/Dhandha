// Edit these to match the real business.
const WHATSAPP_NUMBER = ''; // e.g. '91XXXXXXXXXX'. Empty lets the customer pick the chat.
const DRIVER_ALLOWANCE = 300;
const CARS = [ // name, seats, bags, rupees per km
  ['Hatchback', 4, '2 small bags', 11], ['Sedan', 4, '3 bags', 13],
  ['SUV', 6, '4 bags', 18], ['Tempo Traveller', 12, '10 bags', 26]];
const ROUTES = [ // from, to, approx road km
  ['Delhi','Agra',230],['Delhi','Jaipur',280],['Delhi','Amritsar',450],['Delhi','Manali',540],
  ['Jaipur','Agra',240],['Mumbai','Pune',150],['Mumbai','Goa',590],['Bengaluru','Mysuru',145],
  ['Chennai','Puducherry',155],['Kochi','Alappuzha',55],['Srinagar','Gulmarg',50]];
const PLACES = [ // image, name, types, text
  ['agra','Agra','heritage','Taj Mahal day trip from Delhi'],
  ['jaipur','Jaipur','heritage','Forts, palaces and bazaars'],
  ['delhi','Delhi','city heritage','Airport pickups and city tours'],
  ['mumbai','Mumbai','city','Gateway, sea front and airport runs'],
  ['bengaluru','Bengaluru','city','Office travel and Mysuru weekends'],
  ['goa','Goa','coast','Beach hopping at your own pace'],
  ['kerala','Kerala backwaters','coast nature','Kochi to the houseboats of Alappuzha'],
  ['amritsar','Amritsar','spiritual','Golden Temple and the Wagah border'],
  ['kashmir','Kashmir','hills nature','Meadows and snow peaks from Srinagar'],
  ['himachal','Himachal','hills nature','Mountain roads to Manali and beyond']];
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

$('grid').innerHTML = PLACES.map(p => `<button class="place" data-t="${p[2]}" data-n="${p[1]}"><img src="images/${p[0]}.jpg" alt="" loading="lazy"><div><b>${p[1]}</b>${p[3]}</div></button>`).join('');
$('grid').onclick = e => { const b = e.target.closest('.place'); if (b) goBook(null, b.dataset.n); };
$('filters').innerHTML = ['all','heritage','city','coast','hills','nature','spiritual'].map((f, i) => `<button data-f="${f}" aria-pressed="${!i}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('');
$('filters').onclick = e => {
  const f = e.target.dataset.f; if (!f) return;
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b === e.target);
  for (const c of $('grid').children) c.hidden = f !== 'all' && !c.dataset.t.split(' ').includes(f);
};

$('tabs').innerHTML = SERVICES.map((s, i) => `<button role="tab" data-i="${i}">${s[0]}</button>`).join('');
function tab(i) {
  [...$('tabs').children].forEach((b, n) => b.setAttribute('aria-selected', n === i));
  const p = $('panel'); p.innerHTML = `<h3>${SERVICES[i][0]}</h3><p>${SERVICES[i][1]}</p>`;
  p.style.animation = 'none'; p.offsetWidth; p.style.animation = '';
}
$('tabs').onclick = e => { if (e.target.dataset.i) tab(+e.target.dataset.i); }; tab(0);

$('cars').innerHTML = CARS.map(c => `<article><h3>${c[0]}</h3><p>Up to ${c[1]} passengers</p><p>${c[2]}, AC</p><p>₹${c[3]}/km</p></article>`).join('');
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
document.querySelectorAll('main h2,.lead,.ticket,figure,.who,.fleet article,.ticks li,.road li,details').forEach(el => { if (!el.closest('.fleet')) { el.classList.add('reveal'); io.observe(el); } });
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
