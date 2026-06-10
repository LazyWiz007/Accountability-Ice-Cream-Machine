/* ============================================================
   THE ACCOUNTABILITY ICE CREAM MACHINE — SCRIPT
   ============================================================ */

'use strict';

/* ---- Data ------------------------------------------------- */

const ICE_CREAMS = [
  { name: 'Vanilla Cone',            emoji: '🍦', calories: 220, desc: 'Classic & deceptively harmless' },
  { name: 'Chocolate Sundae',        emoji: '🍫', calories: 450, desc: 'Dangerous levels of chocolate' },
  { name: 'Strawberry Swirl',        emoji: '🍓', calories: 310, desc: 'Pretty in pink, paid in sweat' },
  { name: 'Cookie Dough Scoop',      emoji: '🍪', calories: 380, desc: 'Baked goods in frozen form' },
  { name: 'Mint Choc Chip',          emoji: '🌿', calories: 290, desc: 'Refreshingly regrettable' },
  { name: 'Triple Choc Monster',     emoji: '🍫', calories: 650, desc: 'The machine is speechless' },
  { name: 'Caramel Crunch Delight',  emoji: '🍮', calories: 520, desc: 'Crunchy chaos in a cone' },
  { name: 'Mango Sorbet',            emoji: '🥭', calories: 180, desc: 'Tropical & almost virtuous' },
  { name: 'Rainbow Sherbet',         emoji: '🌈', calories: 260, desc: 'Colorful & consequences included' },
  { name: 'Salted Caramel Bliss',    emoji: '🧂', calories: 430, desc: 'Sweet. Salty. Sinful.' },
  { name: 'Rocky Road Rampage',      emoji: '🪨', calories: 570, desc: 'The road to fitness is rocky' },
  { name: 'Peanut Butter Madness',   emoji: '🥜', calories: 490, desc: 'Protein? Sort of? No.' },
  { name: 'Lemon Sorbet',            emoji: '🍋', calories: 150, desc: 'The noble choice. Barely.' },
  { name: 'Banana Foster Scoop',     emoji: '🍌', calories: 340, desc: 'Fancy calories are still calories' },
  { name: 'Pistachio Dream',         emoji: '🟢', calories: 320, desc: 'Green means guilt-free? Wrong.' },
  { name: 'Neapolitan Tower',        emoji: '🗼', calories: 420, desc: 'Three sins in one serving' },
  { name: 'Birthday Cake Explosion', emoji: '🎂', calories: 480, desc: 'Every day is someone\'s birthday' },
  { name: 'Cookies & Cream Castle',  emoji: '🏰', calories: 510, desc: 'A fortress of bad decisions' },
  { name: 'Blueberry Cheesecake Cup',emoji: '🫐', calories: 395, desc: 'Two desserts became one monster' },
  { name: 'Maple Walnut Wonder',     emoji: '🍁', calories: 355, desc: 'Canadian levels of sweetness' },
  { name: 'Bubblegum Overload',      emoji: '🫧', calories: 275, desc: 'Aggressively pink, aggressively sweet' },
  { name: 'Tiramisu Scoop',          emoji: '☕', calories: 460, desc: 'Italian for "pick me up & weigh me down"' },
];

const WORKOUTS = [
  /* Light (≤200 cal) */
  { name: 'Gentle Walk',      icon: '🚶', calPerMin: 4,  label: 'min gentle walk'    },
  { name: 'Stretching',       icon: '🧘', calPerMin: 3,  label: 'min stretching'     },
  { name: 'Casual Cycling',   icon: '🚴', calPerMin: 6,  label: 'min casual cycling' },
  { name: 'Light Yoga',       icon: '🧘', calPerMin: 3.5,label: 'min light yoga'     },
  { name: 'Stair Climbing',   icon: '🏃', calPerMin: 8,  label: 'min stair climbing' },
  /* Moderate (200-400 cal) */
  { name: 'Brisk Walking',    icon: '🚶', calPerMin: 5,  label: 'min brisk walk'     },
  { name: 'Dancing',          icon: '💃', calPerMin: 7,  label: 'min dancing'        },
  { name: 'Swimming',         icon: '🏊', calPerMin: 8,  label: 'min swimming'       },
  { name: 'Cycling',          icon: '🚴', calPerMin: 9,  label: 'min cycling'        },
  { name: 'Elliptical',       icon: '⚙️', calPerMin: 8.5,label: 'min elliptical'     },
  { name: 'Hatha Yoga',       icon: '🧘', calPerMin: 4,  label: 'min hatha yoga'     },
  { name: 'Jump Rope',        icon: '🪢', calPerMin: 12, label: 'min jump rope'      },
  /* Intense (400+ cal) */
  { name: 'Jogging',          icon: '🏃', calPerMin: 10, label: 'min jogging'        },
  { name: 'HIIT',             icon: '🔥', calPerMin: 13, label: 'min HIIT'           },
  { name: 'Running',          icon: '🏃', calPerMin: 14, label: 'min running'        },
  { name: 'Boxing',           icon: '🥊', calPerMin: 12, label: 'min boxing'         },
  { name: 'Rowing',           icon: '🚣', calPerMin: 10, label: 'min rowing'         },
  { name: 'Tennis',           icon: '🎾', calPerMin: 8,  label: 'min tennis'         },
  { name: 'Hiking',           icon: '⛰️', calPerMin: 7,  label: 'min hiking'         },
  { name: 'Intense Cycling',  icon: '🚴', calPerMin: 12, label: 'min intense cycling'},
  { name: 'Kickboxing',       icon: '🥋', calPerMin: 11, label: 'min kickboxing'     },
  { name: 'Basketball',       icon: '🏀', calPerMin: 9,  label: 'min basketball'     },
];

const FUNNY_MESSAGES = [
  '"The machine believes in balance."',
  '"Dessert acquired. Consequences calculated."',
  '"Future you has received the notification."',
  '"Calories entered. Countermeasures deployed."',
  '"The machine respects your commitment."',
  '"Science has assessed the situation. Good luck."',
  '"No judgment. Just math."',
  '"The treadmill is warming up."',
  '"Accountability: activated."',
  '"Your fitness app would like a word."',
  '"Worth it? The machine does not answer that question."',
  '"Delicious. Absolutely delicious. Now run."',
  '"The machine has filed a report with your gym."',
  '"Treat acquired. Protocol: exercise.exe initiated."',
  '"Officially logged. Unofficially devastating."',
];

const DRAMATIC_WARNINGS = [
  '"The machine is concerned."',
  '"The treadmill has entered the chat."',
  '"Your fitness tracker is watching."',
  '"Perhaps a vegetable deserves a chance."',
  '"The machine is reconsidering the dispensing policy."',
  '"Sugar levels: critical. Deploy salad immediately."',
  '"The machine has alerted your personal trainer."',
  '"This is not a drill. Or maybe it should be."',
];

const CAL_DESCRIPTIONS = [
  [0,   200,  'Light indulgence 😌'],
  [201, 350,  'Mild adventure 🙂'],
  [351, 450,  'Bold choice 😅'],
  [451, 550,  'Daring decision 😬'],
  [551, Infinity, 'Maximum chaos mode 😱'],
];

/* ---- State ------------------------------------------------- */

const STATE_KEY = 'icm_session';
let state = loadState();

/* ---- DOM Refs --------------------------------------------- */

const dispenseBtn  = document.getElementById('dispense-btn');
const scoopCount   = document.getElementById('scoop-count');
const totalCals    = document.getElementById('total-cals');
const screenIdle   = document.getElementById('screen-idle');
const screenResult = document.getElementById('screen-result');
const resultEmoji  = document.getElementById('result-emoji');
const resultName   = document.getElementById('result-name');
const calNumber    = document.getElementById('cal-number');
const funnyMessage = document.getElementById('funny-message');
const resultsPanel = document.getElementById('results-panel');
const cardEmoji    = document.getElementById('card-emoji');
const cardFlavor   = document.getElementById('card-flavor');
const cardCalories = document.getElementById('card-calories');
const cardCalDesc  = document.getElementById('card-cal-desc');
const cardMessage  = document.getElementById('card-message');
const workoutGrid  = document.getElementById('workout-grid');
const warningModal = document.getElementById('warning-modal');
const modalIcon    = document.getElementById('modal-icon');
const modalTitle   = document.getElementById('modal-title');
const modalSub     = document.getElementById('modal-sub');
const modalList    = document.getElementById('modal-list');
const modalExtra   = document.getElementById('modal-extra');
const btnMore      = document.getElementById('btn-more');
const btnWalk      = document.getElementById('btn-walk');
const arcadeMachine= document.getElementById('arcade-machine');
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx          = confettiCanvas.getContext('2d');

/* ---- Helpers ---------------------------------------------- */

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function pickMultiple(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    // Reset if from a different day
    const today = new Date().toDateString();
    if (saved.date !== today) return freshState();
    return saved;
  } catch { return freshState(); }
}

function freshState() {
  return { clicks: 0, totalCalories: 0, date: new Date().toDateString() };
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function updateStats() {
  scoopCount.textContent = state.clicks;
  animateNumber(totalCals, state.totalCalories);
}

function animateNumber(el, target) {
  const start = parseInt(el.textContent) || 0;
  const diff   = target - start;
  const steps  = 20;
  let i = 0;
  const step = () => {
    i++;
    el.textContent = Math.round(start + (diff * i / steps));
    if (i < steps) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function calDesc(calories) {
  for (const [min, max, label] of CAL_DESCRIPTIONS) {
    if (calories >= min && calories <= max) return label;
  }
  return 'A choice was made 🤷';
}

function buildWorkoutCards(calories) {
  workoutGrid.innerHTML = '';
  // Pick 6 workout options; prefer workouts appropriate for calorie range
  const chosen = pickMultiple(WORKOUTS, 6);
  chosen.forEach((w, i) => {
    const mins = Math.round(calories / w.calPerMin);
    const card = document.createElement('div');
    card.className = 'workout-card';
    card.style.setProperty('--anim-delay', `${i * 0.08}s`);
    card.innerHTML = `
      <div class="workout-card-icon">${w.icon}</div>
      <div class="workout-card-info">
        <div class="workout-card-name">${w.name}</div>
        <div class="workout-card-time">${mins} ${w.label}</div>
      </div>
    `;
    workoutGrid.appendChild(card);
  });
}

function animateCalCounter(target) {
  let current = 0;
  const duration = 900;
  const startTime = performance.now();
  const update = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    current = Math.round(target * eased);
    calNumber.textContent = String(current).padStart(3, '0');
    calNumber.style.animation = 'digitTick 0.05s ease';
    if (progress < 1) requestAnimationFrame(update);
    else calNumber.textContent = String(target).padStart(3, '0');
  };
  requestAnimationFrame(update);
}

/* ---- Confetti --------------------------------------------- */

let confettiParticles = [];
let confettiAnimId = null;

function launchConfetti() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ['#FF6EC7','#A855F7','#22D3EE','#FDE047','#FB923C','#4ADE80','#6EE7B7'];
  const emojis = ['🍦','🍫','🍓','🍪','⭐','💥'];
  confettiParticles = [];

  for (let i = 0; i < 80; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 80,
      vx: (Math.random() - 0.5) * 5,
      vy: 2 + Math.random() * 5,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
      size: 8 + Math.random() * 14,
      color: pick(colors),
      emoji: Math.random() > 0.6 ? pick(emojis) : null,
      opacity: 1,
    });
  }

  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
  drawConfetti();
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach(p => {
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy += 0.07; // gravity
    p.rotation += p.rotSpeed;
    if (p.y > confettiCanvas.height * 0.8) p.opacity -= 0.02;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);

    if (p.emoji) {
      ctx.font = `${p.size * 1.5}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.emoji, 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });

  confettiParticles = confettiParticles.filter(p => p.opacity > 0 && p.y < confettiCanvas.height + 50);
  if (confettiParticles.length > 0) {
    confettiAnimId = requestAnimationFrame(drawConfetti);
  } else {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

/* ---- Warning Modal ---------------------------------------- */

function shouldShowWarning() {
  return state.clicks > 0 && state.clicks % 3 === 0;
}

function buildWarning() {
  const clickCount = state.clicks;

  if (clickCount >= 9) {
    modalIcon.textContent = '☠️';
    modalExtra.textContent = pick(DRAMATIC_WARNINGS).slice(1, -1);
    modalSub.textContent   = `You've had ${clickCount} ice creams. The machine is filing a formal complaint.`;
    modalList.innerHTML = `
      <li>"The machine is reconsidering your life choices."</li>
      <li>"Your pancreas would like a meeting."</li>
      <li>"The gym has reserved a treadmill under your name."</li>
    `;
  } else if (clickCount >= 6) {
    modalIcon.textContent = '🚨';
    modalExtra.textContent = pick(DRAMATIC_WARNINGS).slice(1, -1);
    modalSub.textContent = `Ice cream number ${clickCount + 1}? The machine is alarmed.`;
    modalList.innerHTML = `
      <li>Your digestive system is filing a complaint.</li>
      <li>The treadmill has entered the chat.</li>
      <li>Water. Drink some. Seriously.</li>
    `;
  } else {
    modalIcon.textContent = '⚠️';
    modalExtra.textContent = '';
    modalSub.textContent = 'You have requested multiple ice creams.';
    modalList.innerHTML = `
      <li>Excess sugar and calories can negatively impact long-term health.</li>
      <li>Regular exercise and moderation are important.</li>
      <li>The machine recommends drinking water before ordering another.</li>
    `;
  }
}

function showWarning() {
  return new Promise((resolve) => {
    buildWarning();
    warningModal.hidden = false;
    warningModal.removeAttribute('hidden');

    const onMore = () => {
      warningModal.hidden = true;
      cleanup();
      resolve(true);
    };
    const onWalk = () => {
      warningModal.hidden = true;
      cleanup();
      resolve(false);
    };
    const cleanup = () => {
      btnMore.removeEventListener('click', onMore);
      btnWalk.removeEventListener('click', onWalk);
    };

    btnMore.addEventListener('click', onMore);
    btnWalk.addEventListener('click', onWalk);
  });
}

/* ---- Core Dispense Logic ---------------------------------- */

let dispensing = false;

async function dispense() {
  if (dispensing) return;

  // Check if warning needed BEFORE incrementing
  if (shouldShowWarning()) {
    const proceed = await showWarning();
    if (!proceed) return;
  }

  dispensing = true;
  dispenseBtn.disabled = true;
  dispenseBtn.classList.add('shaking');

  // Increment state
  const cream = pick(ICE_CREAMS);
  state.clicks++;
  state.totalCalories += cream.calories;
  saveState();
  updateStats();

  // Machine shake animation
  arcadeMachine.style.animation = 'shake 0.4s ease';
  setTimeout(() => { arcadeMachine.style.animation = ''; }, 400);

  // Show idle screen briefly with "processing" feel
  screenResult.hidden = true;
  screenIdle.hidden   = false;

  await delay(350);

  // Update screen data
  resultEmoji.textContent  = cream.emoji;
  resultName.textContent   = cream.name;
  funnyMessage.textContent = pick(FUNNY_MESSAGES);

  // Transition screen
  screenIdle.hidden   = true;
  screenResult.hidden = false;

  // Animate calorie counter
  animateCalCounter(cream.calories);

  // Hide results panel, then show it
  resultsPanel.hidden = true;

  // Populate card
  cardEmoji.textContent    = cream.emoji;
  cardFlavor.textContent   = cream.name;
  cardCalories.textContent = `${cream.calories} cal`;
  cardCalDesc.textContent  = calDesc(cream.calories);
  cardMessage.textContent  = pick(FUNNY_MESSAGES);

  // Build workouts
  buildWorkoutCards(cream.calories);

  await delay(200);

  // Show results panel
  resultsPanel.removeAttribute('hidden');
  resultsPanel.hidden = false;

  // Scroll to results
  setTimeout(() => {
    resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);

  // Launch confetti
  await delay(100);
  launchConfetti();

  dispenseBtn.classList.remove('shaking');
  dispenseBtn.disabled = false;
  dispensing = false;
}

/* ---- Utility --------------------------------------------- */

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ---- Event Listeners ------------------------------------- */

dispenseBtn.addEventListener('click', dispense);

// Resize confetti canvas
window.addEventListener('resize', () => {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

// Keyboard support
dispenseBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    dispense();
  }
});

/* ---- Init ------------------------------------------------ */

updateStats();

// If returning visitor with existing data today, restore screen state hint
if (state.clicks > 0) {
  const hintEl = document.createElement('p');
  hintEl.style.cssText = `
    font-size:0.75rem;color:var(--text-dim);text-align:center;
    margin-top:8px;font-weight:700;
  `;
  hintEl.textContent = `Welcome back! You've had ${state.clicks} scoop${state.clicks !== 1 ? 's' : ''} today. 👀`;
  screenIdle.appendChild(hintEl);
}
