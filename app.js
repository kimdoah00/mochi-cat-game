// 모찌 고양이 게임

// 게임 상태
const state = {
  hunger: 70,   // 배부름
  happy: 70,    // 행복
  energy: 70,   // 에너지
  clean: 70,    // 깨끗함
  isBusy: false,
  lastUpdate: Date.now()
};

// 저장/불러오기
function saveGame() {
  state.lastUpdate = Date.now();
  localStorage.setItem('mochiState', JSON.stringify(state));
}

function loadGame() {
  const saved = localStorage.getItem('mochiState');
  if (saved) {
    const data = JSON.parse(saved);
    Object.assign(state, data);
    // 시간이 지나면 상태 감소
    const elapsed = (Date.now() - state.lastUpdate) / 1000 / 60; // minutes
    const decrease = Math.floor(elapsed * 0.5);
    if (decrease > 0) {
      state.hunger = Math.max(0, state.hunger - decrease);
      state.happy = Math.max(0, state.happy - decrease);
      state.energy = Math.min(100, state.energy + Math.floor(decrease * 0.3)); // 쉬면 에너지 회복
      state.clean = Math.max(0, state.clean - Math.floor(decrease * 0.3));
    }
  }
}

// UI 업데이트
function updateBars() {
  document.getElementById('hunger-bar').style.width = state.hunger + '%';
  document.getElementById('happy-bar').style.width = state.happy + '%';
  document.getElementById('energy-bar').style.width = state.energy + '%';
  document.getElementById('clean-bar').style.width = state.clean + '%';

  // 색상 변화 (낮으면 빨간색으로)
  setBarColor('hunger-bar', state.hunger);
  setBarColor('happy-bar', state.happy);
  setBarColor('energy-bar', state.energy);
  setBarColor('clean-bar', state.clean);

  updateMoodText();
}

function setBarColor(id, value) {
  const bar = document.getElementById(id);
  if (value <= 20) {
    bar.style.background = 'linear-gradient(90deg, #ef9a9a, #ef5350)';
  } else if (value <= 40) {
    bar.style.background = 'linear-gradient(90deg, #ffcc80, #ffa726)';
  }
  // 높을 때는 CSS 기본색 유지 (별도 처리)
  else {
    bar.style.background = '';
  }
}

function updateMoodText() {
  const moodEl = document.getElementById('mood-text');
  const avg = (state.hunger + state.happy + state.energy + state.clean) / 4;

  if (avg >= 80) {
    moodEl.textContent = '너무너무 행복해요! 냐옹~';
  } else if (avg >= 60) {
    moodEl.textContent = '기분이 좋아요!';
  } else if (avg >= 40) {
    moodEl.textContent = '조금 심심해요...';
  } else if (avg >= 20) {
    moodEl.textContent = '모찌가 슬퍼보여요...';
  } else {
    moodEl.textContent = '모찌가 많이 힘들어해요!';
  }
}

// 메시지 표시
function showMessage(text) {
  const box = document.getElementById('message-box');
  box.textContent = text;
  box.classList.remove('hidden');
  setTimeout(() => {
    box.classList.add('hidden');
  }, 1500);
}

// 고양이 상태 클래스 초기화
function resetCatState() {
  const cat = document.getElementById('cat');
  cat.classList.remove('bounce', 'sleeping', 'happy', 'eating');
  document.getElementById('zzz').classList.add('hidden');
  document.getElementById('food-bowl').classList.add('hidden');
  document.getElementById('toy').classList.add('hidden');
  document.getElementById('bubbles').classList.add('hidden');
  document.getElementById('sparkle').classList.add('hidden');
}

// 버블 생성 (씻기기용)
function createBubbles() {
  const container = document.getElementById('bubbles');
  container.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = 12 + Math.random() * 20;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = Math.random() * 80 + 10 + '%';
    bubble.style.top = Math.random() * 60 + 20 + '%';
    bubble.style.animationDelay = Math.random() * 2 + 's';
    bubble.style.animationDuration = (2 + Math.random() * 1.5) + 's';
    container.appendChild(bubble);
  }
  container.classList.remove('hidden');
}

// 액션
function doAction(action) {
  if (state.isBusy) return;
  state.isBusy = true;

  // 버튼 비활성화
  document.querySelectorAll('.action-btn').forEach(btn => btn.disabled = true);

  resetCatState();
  const cat = document.getElementById('cat');

  switch (action) {
    case 'feed':
      doFeed(cat);
      break;
    case 'play':
      doPlay(cat);
      break;
    case 'wash':
      doWash(cat);
      break;
    case 'sleep':
      doSleep(cat);
      break;
  }
}

function finishAction() {
  state.isBusy = false;
  document.querySelectorAll('.action-btn').forEach(btn => btn.disabled = false);
  updateBars();
  saveGame();
}

function doFeed(cat) {
  if (state.hunger >= 100) {
    showMessage('모찌 배가 이미 불러요!');
    resetCatState();
    finishAction();
    return;
  }

  const foods = ['🐟', '🍗', '🥛', '🍚', '🐠'];
  const food = foods[Math.floor(Math.random() * foods.length)];
  const bowl = document.getElementById('food-bowl');
  bowl.textContent = food;
  bowl.classList.remove('hidden');
  cat.classList.add('eating');

  const messages = [
    '냠냠! 맛있다~',
    '모찌가 맛있게 먹어요!',
    '아삭아삭 냠냠!',
    '배가 불러요~'
  ];
  showMessage(messages[Math.floor(Math.random() * messages.length)]);

  state.hunger = Math.min(100, state.hunger + 25);
  state.energy = Math.min(100, state.energy + 5);
  state.happy = Math.min(100, state.happy + 5);

  setTimeout(() => {
    resetCatState();
    finishAction();
  }, 2000);
}

function doPlay(cat) {
  if (state.energy <= 10) {
    showMessage('모찌가 너무 졸려요...');
    resetCatState();
    finishAction();
    return;
  }

  document.getElementById('toy').classList.remove('hidden');
  cat.classList.add('bounce');

  const messages = [
    '야호! 재밌다~!',
    '잡아라! 냐옹~',
    '모찌가 신나서 뛰어다녀요!',
    '같이 놀자! 냐~'
  ];
  showMessage(messages[Math.floor(Math.random() * messages.length)]);

  state.happy = Math.min(100, state.happy + 25);
  state.energy = Math.max(0, state.energy - 15);
  state.hunger = Math.max(0, state.hunger - 10);
  state.clean = Math.max(0, state.clean - 5);

  setTimeout(() => {
    resetCatState();
    finishAction();
  }, 2500);
}

function doWash(cat) {
  if (state.clean >= 100) {
    showMessage('모찌가 이미 깨끗해요!');
    resetCatState();
    finishAction();
    return;
  }

  createBubbles();
  document.getElementById('sparkle').classList.remove('hidden');

  const messages = [
    '뽀득뽀득~ 깨끗해졌다!',
    '모찌가 반짝반짝 빛나요!',
    '기분 좋은 목욕 시간~',
    '보송보송~ 깨끗한 모찌!'
  ];
  showMessage(messages[Math.floor(Math.random() * messages.length)]);

  state.clean = Math.min(100, state.clean + 30);
  state.happy = Math.min(100, state.happy + 10);
  state.energy = Math.max(0, state.energy - 5);

  setTimeout(() => {
    resetCatState();
    finishAction();
  }, 2500);
}

function doSleep(cat) {
  if (state.energy >= 100) {
    showMessage('모찌가 안 졸려해요!');
    resetCatState();
    finishAction();
    return;
  }

  cat.classList.add('sleeping');
  document.getElementById('zzz').classList.remove('hidden');

  const messages = [
    '쿨쿨... 좋은 꿈 꿔, 모찌~',
    'Zzz... 모찌가 잠들었어요',
    '꿈나라로 출발~ 쿨쿨',
    '조용~ 모찌가 자고 있어요'
  ];
  showMessage(messages[Math.floor(Math.random() * messages.length)]);

  state.energy = Math.min(100, state.energy + 35);
  state.happy = Math.min(100, state.happy + 5);
  state.hunger = Math.max(0, state.hunger - 5);

  setTimeout(() => {
    resetCatState();
    finishAction();
  }, 3000);
}

// 시간에 따른 자동 감소
function tick() {
  if (!state.isBusy) {
    state.hunger = Math.max(0, state.hunger - 0.3);
    state.happy = Math.max(0, state.happy - 0.2);
    state.energy = Math.max(0, state.energy - 0.15);
    state.clean = Math.max(0, state.clean - 0.1);
    updateBars();
    saveGame();
  }
}

// 초기화
loadGame();
updateBars();
setInterval(tick, 5000);

// 모찌를 터치하면 반응
document.getElementById('cat-container').addEventListener('click', () => {
  if (state.isBusy) return;
  const cat = document.getElementById('cat');
  cat.classList.add('happy');
  state.happy = Math.min(100, state.happy + 3);

  const petMessages = [
    '그르릉~ 기분 좋다냥',
    '냐옹~!',
    '모찌가 좋아해요!',
    '뿌르르르~',
    '머리 쓰다듬어줘서 고마워!'
  ];
  showMessage(petMessages[Math.floor(Math.random() * petMessages.length)]);

  updateBars();
  saveGame();
  setTimeout(() => cat.classList.remove('happy'), 1000);
});

// Service Worker 등록
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
