/* app.js - Shared data and rendering logic for multi-page prototype
   Keep this file referenced by every page (index.html, teams.html, drivers.html, cars.html)
*/

const DATA = {
    TEAMS: [
      {id:'redbull',name:'Red Bull Racing',principal:'Christian Horner',engine:'RBPT',wins:48,points:784,logo:'images/logo/redbull.png',colors:['#061018','#e10600']},
      
      {id:'mercedes',name:'Mercedes-AMG',principal:'Toto Wolff',engine:'Mercedes',wins:120,points:680,logo:'images/logo/amg.png',colors:['#0b0b0d','#00e0ff']},

      {id:'ferrari',name:'Scuderia Ferrari',principal:'Fred Vasseur',engine:'Ferrari',wins:240,points:720,logo:'images/logo/ferrari.png',colors:['#0b0b0d','#ff2b2b']},

      {id:'mclaren',name:'McLaren',principal:'Andrea Stella',engine:'Mercedes',wins:183,points:580,logo:'images/logo/mclaren.png',colors:['#0b0b0d','#ff8000']},

      {id:'astonmartin',name:'Aston Martin',principal:'Mike Krack',engine:'Mercedes',wins:0,points:560,logo:'images/logo/astonm.png',colors:['#00352f','#00ffcc']},

      {id:'alpine',name:'Alpine',principal:'Bruno Famin',engine:'Renault',wins:21,points:300,logo:'images/logo/alphine.png',colors:['#005aff','#ff2bc2']},

      {id:'williams',name:'Williams',principal:'James Vowles',engine:'Mercedes',wins:114,points:200,logo:'images/logo/williams.png',colors:['#002c5f','#00a3e0']},

      {id:'haas',name:'Haas F1 Team',principal:'Ayao Komatsu',engine:'Ferrari',wins:0,points:150,logo:'images/logo/haas.png',colors:['#b6babd','#e10600']}
],

  DRIVERS: [
    {id:'verstappen',name:'Max Verstappen',team:'Red Bull Racing',country:'Netherlands',wins:60,poles:25,points:410},
    {id:'hamilton',name:'Lewis Hamilton',team:'Mercedes-AMG',country:'United Kingdom',wins:110,poles:104,points:255},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
    {id:'leclerc',name:'Charles Leclerc',team:'Scuderia Ferrari',country:'Monaco',wins:5,poles:11,points:230},
  
  ],
  CARS: [
    {team:'Red Bull Racing',model:'RB21',info:'Low-drag aero package with strong ERS deployment.'},
    {team:'Mercedes-AMG',model:'W14',info:'Innovative suspension tweaks for stable cornering.'},
    {team:'Scuderia Ferrari',model:'SF-24',info:'Powerful chassis with new sidepods design.'}
  ],
  SCHEDULE: [
    {gp:'Bahrain Grand Prix',country:'Bahrain',date:'2026-03-28',circuit:'Bahrain International Circuit'},
    {gp:'Monaco Grand Prix',country:'Monaco',date:'2026-05-24',circuit:'Circuit de Monaco'},
    {gp:'Italian Grand Prix',country:'Italy',date:'2026-09-06',circuit:'Monza'}
  ],

};

/* Utilities */
function el(tag, cls){ const e=document.createElement(tag); if(cls) e.className=cls; return e; }

/* Render helpers */
function renderTeamsGrid(root){
  root.innerHTML='';
  DATA.TEAMS.forEach(t=>{
    const card = el('div','card team-card');
    card.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px">
        <div style="width:64px;height:64px;border-radius:10px;background:#111;display:flex;align-items:center;justify-content:center;">
          <img src="${t.logo}" style="max-width:70%; max-height:70%; object-fit:contain;">
        </div>

          <h3 style="margin:0">${t.name}</h3>
          <div class="muted">Principal: ${t.principal}</div>
        </div>
        <div style="margin-left:auto;text-align:right">
          <div style="font-family:Orbitron;font-weight:800">${t.points}</div>
          <div class="muted">Points</div>
        </div>
      </div>
    `;
    // hover accent: show team colors (microbar)
    const colorbar = el('div'); colorbar.style.height='6px'; colorbar.style.borderRadius='6px'; colorbar.style.marginTop='10px';
    colorbar.style.background = `linear-gradient(90deg, ${t.colors[0]}, ${t.colors[1]})`;
    card.appendChild(colorbar);

    // subtle hover transform handled by CSS .card:hover
    root.appendChild(card);
  });
}

function renderDriversGrid(root, filter = ''){
  root.innerHTML='';
  const q = (filter||'').toLowerCase();
  DATA.DRIVERS.filter(d=>!q || d.name.toLowerCase().includes(q) || d.team.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
    .forEach(d=>{
      const card = el('div','card flip');
      card.innerHTML = `
        <div class="flip-inner">
          <div class="flip-face" style="display:flex;gap:12px;align-items:center">
            <div style="width:72px;height:72px;border-radius:12px;background:linear-gradient(135deg,var(--neon1),var(--neon2));display:grid;place-items:center;font-weight:800;font-family:Orbitron">
              ${d.name.split(' ')[0].charAt(0)}${d.name.split(' ')[1]?.charAt(0)||''}
            </div>
            <div>
              <h3 style="margin:0">${d.name}</h3>
              <div class="muted">${d.team} · ${d.country}</div>
            </div>
            <div style="margin-left:auto;text-align:right">
              <div style="font-family:Orbitron;font-weight:800">${d.points}</div>
              <div class="muted">Pts</div>
            </div>
          </div>

          <div class="flip-face flip-back">
            <h3 style="margin-top:6px">Stats</h3>
            <div class="muted">Wins: ${d.wins} · Poles: ${d.poles}</div>
            <div style="margin-top:10px;color:var(--muted);font-size:13px">Bio: Experienced driver with a modern aggressive style.</div>
          </div>
        </div>
      `;
      root.appendChild(card);
    });
}

function renderCarsGrid(root){
  root.innerHTML='';
  DATA.CARS.forEach(c=>{
    const card = el('div','card');
    card.innerHTML = `<h3>${c.team} — ${c.model}</h3><div class="muted">${c.info}</div>`;
    root.appendChild(card);
  });
}

function renderSchedule(root){
  root.innerHTML='';
  DATA.SCHEDULE.forEach(g=>{
    const gp = el('div','gp');
    const d = new Date(g.date + 'T12:00:00');
    gp.innerHTML = `
      <div class="flag">${g.country.slice(0,3).toUpperCase()}</div>
      <div style="flex:1">
        <div style="font-weight:700">${g.gp}</div>
        <div class="muted">${g.circuit}</div>
      </div>
      <div style="text-align:right">
        <div class="muted">${d.toLocaleDateString()}</div>
        <div class="countdown" data-date="${g.date}">—</div>
      </div>
    `;
    root.appendChild(gp);
  });
  updateCountdowns(); // init
}

/* countdowns */
function updateCountdowns(){
  document.querySelectorAll('.countdown').forEach(el=>{
    const date = el.dataset.date; if(!date) return;
    const diff = new Date(date+'T12:00:00') - new Date();
    if(diff<=0){ el.textContent='Race finished'; return; }
    const days = Math.floor(diff/86400000); const hrs = Math.floor((diff%86400000)/3600000);
    const mins = Math.floor((diff%3600000)/60000);
    el.textContent = `${days}d ${hrs}h ${mins}m`;
  });

  // update next race label if any
  const nextLabel = document.getElementById('nextRaceLabel');
  if(nextLabel){
    const future = DATA.SCHEDULE.map(s=>new Date(s.date+'T12:00:00')).filter(d=>d>new Date()).sort((a,b)=>a-b)[0];
    if(future){
      const s = DATA.SCHEDULE.find(sch=>new Date(sch.date+'T12:00:00').getTime()===future.getTime());
      nextLabel.textContent = `${s.gp} — ${future.toLocaleDateString()}`;
    } else nextLabel.textContent = '—';
  }
}

/* small animated counters for home stats */
function animateCounters(){
  document.querySelectorAll('[data-counter]').forEach(el=>{
    const to = Number(el.dataset.counter) || 0;
    const duration = 900;
    const start = 0;
    const startTime = performance.now();
    function step(now){
      const p = Math.min((now - startTime) / duration, 1);
      const val = Math.floor(start + (to - start) * p);
      el.textContent = val;
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* bootstrap render depending on page */
document.addEventListener('DOMContentLoaded',()=>{
  // attach nav behavior
  document.querySelectorAll('.nav-btn').forEach(btn=>{
    btn.addEventListener('click',()=> {
      document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // page-specific mounts (existence check)
  const teamsRoot = document.getElementById('teamsGrid');
  if(teamsRoot){ renderTeamsGrid(teamsRoot); }

  const driversRoot = document.getElementById('driversGrid');
  if(driversRoot){
    const filterInput = document.getElementById('driverFilter');
    renderDriversGrid(driversRoot, filterInput?.value||'');
    if(filterInput) filterInput.addEventListener('input', e=>renderDriversGrid(driversRoot,e.target.value));
  }

  const carsRoot = document.getElementById('carsGrid');
  if(carsRoot){ renderCarsGrid(carsRoot); }

  const scheduleRoot = document.getElementById('scheduleList');
  if(scheduleRoot){ renderSchedule(scheduleRoot); setInterval(updateCountdowns,60*1000); }

  // home-specific
  const homeStats = document.getElementById('homeStats');
  if(homeStats){
    // inject aggregated stats
    
    const totalDrivers = DATA.DRIVERS.length;
    const totalPoints = DATA.TEAMS.reduce((s,t)=>s+t.points,0);
    homeStats.innerHTML = `
      
      <div class="stat"><div class="muted">Season Schedule</div><div class="num" data-counter="${totalDrivers}">0</div></div>
      <div class="stat"><div class="muted">Total Points (season)</div><div class="num" data-counter="${totalPoints}">0</div></div>
    `;
    animateCounters();
  }

  // car tilt micro-interaction if present
  const carCard = document.getElementById('carCard');
  if(carCard){
    carCard.addEventListener('mousemove',e=>{
      const rect = carCard.getBoundingClientRect();
      const cx = rect.left + rect.width/2; const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width*20; const dy = (e.clientY - cy)/rect.height*10;
      carCard.style.transform = `rotateY(${dx}deg) rotateX(${ -dy }deg) translateZ(8px)`;
    });
    carCard.addEventListener('mouseleave',()=>{carCard.style.transform='none'});
  }

  // reveal page
  document.querySelectorAll('.page').forEach(p=>setTimeout(()=>p.classList.add('show'),80));
});

/* Render Highlights Carousel */
function renderHighlights(root) {
  root.innerHTML = ''; // Clear existing content
  const carouselInner = el('div', 'carousel-inner'); // Create an inner container
  root.appendChild(carouselInner);

  DATA.HIGHLIGHTS.forEach((h, index) => {
    const card = el('div', 'highlight-card');
    card.dataset.id = h.id; // Store ID for potential linking/tracking

    const bg = el('div', 'highlight-card-bg');
    bg.style.backgroundImage = `url('${h.image}')`;
    card.appendChild(bg);

    const content = el('div', 'highlight-card-content');
    content.innerHTML = `
      <h3>${h.title}</h3>
      <p>${h.subtitle}</p>
      <p class="full-desc">${h.description}</p>
    `;
    card.appendChild(content);

    // Click to expand logic
    card.addEventListener('click', () => {
      const overlay = document.querySelector('.overlay');
      if (card.classList.contains('expanded')) {
        // Collapse
        card.classList.remove('expanded');
        overlay.classList.remove('show');
        // Re-enable carousel functionality
        startAutoSpin();
      } else {
        // Expand
        // First, collapse any other expanded card
        document.querySelectorAll('.highlight-card.expanded').forEach(c => {
          c.classList.remove('expanded');
        });
        card.classList.add('expanded');
        overlay.classList.add('show');
        stopAutoSpin(); // Stop auto-spin when expanded
      }
    });

    carouselInner.appendChild(card);
  });

  // Add the overlay dynamically
  if (!document.querySelector('.overlay')) {
    const overlay = el('div', 'overlay');
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => {
      document.querySelectorAll('.highlight-card.expanded').forEach(c => c.classList.remove('expanded'));
      overlay.classList.remove('show');
      startAutoSpin();
    });
  }

  // Carousel navigation
  const prevBtn = root.querySelector('.carousel-control.prev');
  const nextBtn = root.querySelector('.carousel-control.next');

  prevBtn.addEventListener('click', () => scrollCarousel(-1));
  nextBtn.addEventListener('click', () => scrollCarousel(1));

  // Initial active card and auto-spin
  updateCarouselActiveCard();
  startAutoSpin();
}

let autoSpinInterval;
let currentHighlightIndex = 0; // Track the currently visible card

function scrollCarousel(direction) {
  const carousel = document.querySelector('.highlight-carousel .carousel-inner');
  const cardWidth = document.querySelector('.highlight-card').offsetWidth + 20; // Card width + gap
  carousel.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  
  // Update current index (handle wrapping)
  currentHighlightIndex += direction;
  const numCards = DATA.HIGHLIGHTS.length;
  if (currentHighlightIndex < 0) currentHighlightIndex = numCards - 1;
  if (currentHighlightIndex >= numCards) currentHighlightIndex = 0;

  updateCarouselActiveCard();
  stopAutoSpin(); // Stop auto-spin on manual scroll
  startAutoSpin(); // Restart after a delay
}

function updateCarouselActiveCard() {
  const carouselInner = document.querySelector('.highlight-carousel .carousel-inner');
  if (!carouselInner) return;

  const cards = Array.from(carouselInner.children);
  
  // Remove 'active' from all
  cards.forEach(card => card.classList.remove('active'));

  // Determine which card is most visible in the center
  let closestCard = null;
  let minDistance = Infinity;

  const carouselRect = carouselInner.getBoundingClientRect();

  cards.forEach(card => {
    const cardRect = card.getBoundingClientRect();
    // Calculate distance from card's center to carousel's center
    const cardCenter = cardRect.left + cardRect.width / 2;
    const carouselCenter = carouselRect.left + carouselRect.width / 2;
    const distance = Math.abs(cardCenter - carouselCenter);

    if (distance < minDistance) {
      minDistance = distance;
      closestCard = card;
    }
  });

  if (closestCard) {
    closestCard.classList.add('active');
  } else if (cards.length > 0) {
    // Fallback if no card is precisely centered (e.g., on initial load)
    cards[currentHighlightIndex].classList.add('active');
  }
}

function autoScrollHighlights() {
  const carousel = document.querySelector('.highlight-carousel .carousel-inner');
  if (!carousel) return;

  const scrollAmount = document.querySelector('.highlight-card').offsetWidth + 20; // Card width + gap
  
  // Check if we are at the end, if so, reset to beginning
  if (carousel.scrollWidth - carousel.scrollLeft <= carousel.clientWidth + 1) { // +1 for tolerance
    carousel.scrollTo({ left: 0, behavior: 'smooth' });
    currentHighlightIndex = 0;
  } else {
    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    currentHighlightIndex++;
  }
  updateCarouselActiveCard();
}

function startAutoSpin() {
  stopAutoSpin(); // Clear any existing interval
  autoSpinInterval = setInterval(autoScrollHighlights, 4000); // Change card every 4 seconds
}

function stopAutoSpin() {
  clearInterval(autoSpinInterval);
}


document.addEventListener('DOMContentLoaded', () => {
  // attach nav behavior
  document.querySelectorAll('.nav-btn').forEach(btn=>{
    btn.addEventListener('click',()=> {
      document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // page-specific mounts (existence check)
  const teamsRoot = document.getElementById('teamsGrid');
  if(teamsRoot){ renderTeamsGrid(teamsRoot); }

  const driversRoot = document.getElementById('driversGrid');
  if(driversRoot){
    const filterInput = document.getElementById('driverFilter');
    renderDriversGrid(driversRoot, filterInput?.value||'');
    if(filterInput) filterInput.addEventListener('input', e=>renderDriversGrid(driversRoot,e.target.value));
  }

  const carsRoot = document.getElementById('carsGrid');
  if(carsRoot){ renderCarsGrid(carsRoot); }

  const scheduleRoot = document.getElementById('scheduleList');
  if(scheduleRoot){ renderSchedule(scheduleRoot); setInterval(updateCountdowns,60*1000); }

  // home-specific
  const homeStats = document.getElementById('homeStats');
  if(homeStats){
    // inject aggregated stats
    const totalTeams = DATA.TEAMS.length;
    const totalDrivers = DATA.DRIVERS.length;
    const totalPoints = DATA.TEAMS.reduce((s,t)=>s+t.points,0);
    homeStats.innerHTML = `
      <div class="stat"><div class="muted">Teams</div><div class="num" data-counter="${totalTeams}">0</div></div>
      <div class="stat"><div class="muted">Drivers</div><div class="num" data-counter="${totalDrivers}">0</div></div>
      <div class="stat"><div class="muted">Total Points (season)</div><div class="num" data-counter="${totalPoints}">0</div></div>
    `;
    animateCounters();
  }

  // car tilt micro-interaction if present
  const carCard = document.getElementById('carCard');
  if(carCard){
    carCard.addEventListener('mousemove',e=>{
      const rect = carCard.getBoundingClientRect();
      const cx = rect.left + rect.width/2; const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width*20; const dy = (e.clientY - cy)/rect.height*10;
      carCard.style.transform = `rotateY(${dx}deg) rotateX(${ -dy }deg) translateZ(8px)`;
    });
    carCard.addEventListener('mouseleave',()=>{carCard.style.transform='none'});
  }

  // 👈 NEW: Render the Highlights Carousel and start interactions
  const highlightsRoot = document.getElementById('highlights');
  if(highlightsRoot) {
    // You must place the definition for renderHighlights, startAutoSpin, etc. above this line
    renderHighlights(highlightsRoot.querySelector('.highlight-carousel')); 
    const carouselInner = highlightsRoot.querySelector('.carousel-inner');
    if (carouselInner) {
      carouselInner.addEventListener('scroll', updateCarouselActiveCard);
    }
  }

  // reveal page
  document.querySelectorAll('.page').forEach(p=>setTimeout(()=>p.classList.add('show'),80));
});
/* ================= COOKIE CONSENT SYSTEM ================= */

/* ================= STRICT COOKIE CONSENT ================= */

const cookieBox = document.getElementById("cookieBox");
const acceptBtn = document.getElementById("acceptCookies");
const rejectBtn = document.getElementById("rejectCookies");

if (cookieBox && acceptBtn && rejectBtn) {

  // Always show until user chooses
  if (!localStorage.getItem("cookiesChoice")) {
    cookieBox.classList.remove("hidden");
  }

  function closeCookieBox(choice) {
    localStorage.setItem("cookiesChoice", choice);
    cookieBox.style.opacity = "0";
    setTimeout(() => {
      cookieBox.style.display = "none";
    }, 300);
  }

  acceptBtn.onclick = () => closeCookieBox("accepted");
  rejectBtn.onclick = () => closeCookieBox("rejected");
}
/* ================= COOKIE CONSENT (HOME PAGE DELAY) ================= */

document.addEventListener("DOMContentLoaded", () => {

  const cookieBox = document.getElementById("cookieBox");
  const acceptBtn = document.getElementById("acceptCookies");
  const rejectBtn = document.getElementById("rejectCookies");

  // Run only if cookie UI exists
  if (!cookieBox || !acceptBtn || !rejectBtn) return;

  // Detect HOME page (index.html)
  const isHome = window.location.pathname.includes("index") || window.location.pathname === "/" ;

  if (!isHome) return; // ❌ Do NOT show on other pages

  // If user already chose, never show again
  if (localStorage.getItem("cookiesChoice")) return;

  // ⏳ Show after 3 seconds
  setTimeout(() => {
    cookieBox.classList.remove("hidden");
  }, 2000);

  function closeCookieBox(choice) {
    localStorage.setItem("cookiesChoice", choice);
    cookieBox.style.opacity = "0";
    setTimeout(() => {
      cookieBox.style.display = "none";
    }, 300);
  }

  acceptBtn.onclick = () => closeCookieBox("accepted");
  rejectBtn.onclick = () => closeCookieBox("rejected");

});
localStorage.clear()

