// =======================================
// 모찌 고양이 돌보기 게임 v2
// =======================================

// ===== 게임 데이터 =====

const CLOTHES = [
  { id: 'crown',   slot: 'hat',     icon: '👑', name: '왕관',     price: 0,  desc: '기본 아이템' },
  { id: 'ribbon',  slot: 'hat',     icon: '🎀', name: '리본',     price: 30, desc: '귀여운 리본' },
  { id: 'flower',  slot: 'hat',     icon: '🌸', name: '꽃',       price: 20, desc: '봄꽃 머리띠' },
  { id: 'tophat',  slot: 'hat',     icon: '🎩', name: '모자',     price: 40, desc: '멋진 모자' },
  { id: 'beret',   slot: 'hat',     icon: '🧢', name: '베레모',   price: 35, desc: '화가 모자' },
  { id: 'star',    slot: 'hat',     icon: '⭐', name: '별',       price: 25, desc: '반짝 별' },
  { id: 'glasses', slot: 'glasses', icon: '🕶️', name: '선글라스', price: 25, desc: '멋쟁이 안경' },
  { id: 'nerd',    slot: 'glasses', icon: '🤓', name: '안경',     price: 20, desc: '똑똑해 보여요' },
  { id: 'scarf1',  slot: 'scarf',   icon: '🧣', name: '목도리',   price: 30, desc: '따뜻한 목도리' },
  { id: 'bow',     slot: 'scarf',   icon: '🎀', name: '나비넥타이', price: 35, desc: '멋진 나비넥타이' },
  { id: 'cape-r',  slot: 'cape',    icon: '🦸', name: '빨간 망토', price: 50, desc: '슈퍼 히어로!', color: '#ef5350' },
  { id: 'cape-b',  slot: 'cape',    icon: '🧙', name: '파란 망토', price: 50, desc: '마법사 망토', color: '#42a5f5' },
];

const ROOMS = [
  { id: 'default', name: '기본 방',   icon: '🏠', price: 0,  class: 'room-default', decos: [] },
  { id: 'flower',  name: '꽃 동산',   icon: '🌷', price: 40, class: 'room-flower',  decos: ['🌸','🌺','🌻','🌹','🌼','🦋'] },
  { id: 'space',   name: '우주',      icon: '🚀', price: 60, class: 'room-space',   decos: ['⭐','🌟','💫','🪐','🌙','✨'] },
  { id: 'ocean',   name: '바다 속',   icon: '🐠', price: 50, class: 'room-ocean',   decos: ['🐟','🐠','🐙','🦀','🫧','🐚'] },
  { id: 'forest',  name: '숲속',      icon: '🌲', price: 45, class: 'room-forest',  decos: ['🌲','🍄','🦊','🐿️','🍃','🌿'] },
];

const FRIENDS_DATA = [
  { id: 'nabi',   name: '나비',   avatar: '🐱', color: '#ffcc80', desc: '활발한 줄무늬 고양이', personality: '장난꾸러기' },
  { id: 'choco',  name: '초코',   avatar: '😺', color: '#bcaaa4', desc: '초콜릿색 고양이', personality: '먹보' },
  { id: 'haru',   name: '하루',   avatar: '😸', color: '#90caf9', desc: '파란 눈의 고양이', personality: '조용한 성격' },
  { id: 'ddong',  name: '똥이',   avatar: '😻', color: '#fff59d', desc: '노란 고양이', personality: '애교쟁이' },
  { id: 'sori',   name: '소리',   avatar: '😽', color: '#ce93d8', desc: '보라빛 고양이', personality: '노래를 잘해요' },
  { id: 'cloud',  name: '구름',   avatar: '🙀', color: '#e0e0e0', desc: '회색 솜사탕 고양이', personality: '겁쟁이' },
  { id: 'ttan',   name: '딴이',   avatar: '😼', color: '#a5d6a7', desc: '초록 눈의 검은 고양이', personality: '도도한 성격' },
  { id: 'cheese', name: '치즈',   avatar: '😹', color: '#ffe082', desc: '치즈색 고양이', personality: '웃음이 많아요' },
];

const WALK_EVENTS = [
  { icon: '🌸', text: '예쁜 꽃을 발견했어요!', coins: 5, type: 'item' },
  { icon: '🍀', text: '네잎클로버를 찾았어요! 행운이 올거야!', coins: 10, type: 'item' },
  { icon: '🦋', text: '나비가 모찌 코에 앉았어요!', coins: 3, happy: 10, type: 'event' },
  { icon: '🐦', text: '새가 모찌에게 노래를 불러줘요~', coins: 5, happy: 8, type: 'event' },
  { icon: '🪙', text: '반짝이는 코인을 발견!', coins: 15, type: 'coin' },
  { icon: '💎', text: '와! 보석을 찾았어요!', coins: 25, type: 'coin' },
  { icon: '🐛', text: '벌레를 발견! 모찌가 쫓아가요~', coins: 3, happy: 5, type: 'event' },
  { icon: '🌈', text: '무지개가 떴어요! 너무 예뻐~', coins: 8, happy: 15, type: 'event' },
  { icon: '🎁', text: '누가 선물을 놓고 갔어요!', coins: 20, type: 'coin' },
  { icon: '🍦', text: '아이스크림 가게를 발견!', coins: 2, happy: 12, type: 'event' },
  { icon: '☁️', text: '구름 모양이 고양이 같아요!', coins: 3, happy: 5, type: 'event' },
  { icon: '🏵️', text: '예쁜 낙엽을 주웠어요!', coins: 6, type: 'item' },
];

// ===== 게임 상태 =====

const state = {
  hunger: 70,
  happy: 70,
  energy: 70,
  clean: 70,
  coins: 50,
  isBusy: false,
  lastUpdate: Date.now(),
  ownedClothes: ['crown'],
  equipped: { hat: '', glasses: '', scarf: '', cape: '' },
  ownedRooms: ['default'],
  currentRoom: 'default',
  friends: [],
  walkCount: 0,
};

// ===== 저장/불러오기 =====

function saveGame() {
  state.lastUpdate = Date.now();
  localStorage.setItem('mochiState2', JSON.stringify(state));
}

function loadGame() {
  const saved = localStorage.getItem('mochiState2');
  if (saved) {
    Object.assign(state, JSON.parse(saved));
    const elapsed = (Date.now() - state.lastUpdate) / 1000 / 60;
    const decrease = Math.floor(elapsed * 0.5);
    if (decrease > 0) {
      state.hunger = Math.max(0, state.hunger - decrease);
      state.happy = Math.max(0, state.happy - decrease);
      state.energy = Math.min(100, state.energy + Math.floor(decrease * 0.3));
      state.clean = Math.max(0, state.clean - Math.floor(decrease * 0.3));
    }
  }
}

// ===== 화면 전환 =====

function switchScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach((btn, i) => {
    btn.classList.toggle('active', btn.getAttribute('onclick').includes(name));
  });
  if (name === 'closet') renderCloset();
  if (name === 'room') renderRoomShop();
  if (name === 'friends') renderFriends();
  syncCoins();
}

function syncCoins() {
  document.getElementById('coin-count').textContent = state.coins;
  document.querySelectorAll('.coin-sync').forEach(el => el.textContent = state.coins);
}

// ===== 메시지 =====

function showMessage(text) {
  const box = document.getElementById('message-box');
  box.textContent = text;
  box.classList.remove('hidden');
  setTimeout(() => box.classList.add('hidden'), 1500);
}

// ===== 홈 화면: 돌봄 =====

function updateBars() {
  document.getElementById('hunger-bar').style.width = state.hunger + '%';
  document.getElementById('happy-bar').style.width = state.happy + '%';
  document.getElementById('energy-bar').style.width = state.energy + '%';
  document.getElementById('clean-bar').style.width = state.clean + '%';
  ['hunger-bar','happy-bar','energy-bar','clean-bar'].forEach(id => {
    const bar = document.getElementById(id);
    const v = parseFloat(bar.style.width);
    bar.style.background = v <= 20 ? 'linear-gradient(90deg,#ef9a9a,#ef5350)' :
                            v <= 40 ? 'linear-gradient(90deg,#ffcc80,#ffa726)' : '';
  });
  updateMoodText();
  syncCoins();
}

function updateMoodText() {
  const el = document.getElementById('mood-text');
  const avg = (state.hunger + state.happy + state.energy + state.clean) / 4;
  el.textContent = avg >= 80 ? '너무너무 행복해요! 냐옹~' :
                   avg >= 60 ? '기분이 좋아요!' :
                   avg >= 40 ? '조금 심심해요...' :
                   avg >= 20 ? '모찌가 슬퍼보여요...' : '모찌가 많이 힘들어해요!';
}

function resetCatState() {
  const cat = document.getElementById('cat');
  cat.classList.remove('bounce','sleeping','happy','eating');
  ['zzz','food-bowl','toy','bubbles','sparkle'].forEach(id =>
    document.getElementById(id).classList.add('hidden'));
}

function createBubbles() {
  const c = document.getElementById('bubbles');
  c.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const s = 12 + Math.random() * 18;
    b.style.cssText = `width:${s}px;height:${s}px;left:${10+Math.random()*80}%;top:${20+Math.random()*60}%;animation-delay:${Math.random()*2}s;animation-duration:${2+Math.random()*1.5}s`;
    c.appendChild(b);
  }
  c.classList.remove('hidden');
}

function doAction(action) {
  if (state.isBusy) return;
  state.isBusy = true;
  document.querySelectorAll('.action-btn').forEach(b => b.disabled = true);
  resetCatState();
  const cat = document.getElementById('cat');
  const actions = { feed: doFeed, play: doPlay, wash: doWash, sleep: doSleep };
  actions[action](cat);
}

function finishAction() {
  state.isBusy = false;
  document.querySelectorAll('.action-btn').forEach(b => b.disabled = false);
  updateBars();
  saveGame();
}

function doFeed(cat) {
  if (state.hunger >= 100) { showMessage('모찌 배가 이미 불러요!'); finishAction(); return; }
  const foods = ['🐟','🍗','🥛','🍚','🐠','🍰'];
  document.getElementById('food-bowl').textContent = foods[Math.floor(Math.random() * foods.length)];
  document.getElementById('food-bowl').classList.remove('hidden');
  cat.classList.add('eating');
  showMessage(['냠냠! 맛있다~','모찌가 맛있게 먹어요!','아삭아삭 냠냠!'][Math.floor(Math.random()*3)]);
  state.hunger = Math.min(100, state.hunger + 25);
  state.energy = Math.min(100, state.energy + 5);
  state.happy = Math.min(100, state.happy + 5);
  setTimeout(() => { resetCatState(); finishAction(); }, 2000);
}

function doPlay(cat) {
  if (state.energy <= 10) { showMessage('모찌가 너무 졸려요...'); finishAction(); return; }
  document.getElementById('toy').classList.remove('hidden');
  cat.classList.add('bounce');
  showMessage(['야호! 재밌다~!','잡아라! 냐옹~','같이 놀자! 냐~'][Math.floor(Math.random()*3)]);
  state.happy = Math.min(100, state.happy + 25);
  state.energy = Math.max(0, state.energy - 15);
  state.hunger = Math.max(0, state.hunger - 10);
  state.clean = Math.max(0, state.clean - 5);
  state.coins += 3;
  setTimeout(() => { resetCatState(); finishAction(); }, 2500);
}

function doWash(cat) {
  if (state.clean >= 100) { showMessage('모찌가 이미 깨끗해요!'); finishAction(); return; }
  createBubbles();
  document.getElementById('sparkle').classList.remove('hidden');
  showMessage(['뽀득뽀득~ 깨끗!','반짝반짝 모찌!','보송보송~'][Math.floor(Math.random()*3)]);
  state.clean = Math.min(100, state.clean + 30);
  state.happy = Math.min(100, state.happy + 10);
  state.energy = Math.max(0, state.energy - 5);
  setTimeout(() => { resetCatState(); finishAction(); }, 2500);
}

function doSleep(cat) {
  if (state.energy >= 100) { showMessage('모찌가 안 졸려해요!'); finishAction(); return; }
  cat.classList.add('sleeping');
  document.getElementById('zzz').classList.remove('hidden');
  showMessage(['쿨쿨... 좋은 꿈 꿔~','Zzz... 잠들었어요','꿈나라로~'][Math.floor(Math.random()*3)]);
  state.energy = Math.min(100, state.energy + 35);
  state.happy = Math.min(100, state.happy + 5);
  state.hunger = Math.max(0, state.hunger - 5);
  setTimeout(() => { resetCatState(); finishAction(); }, 3000);
}

// 터치 반응
document.getElementById('cat-container').addEventListener('click', () => {
  if (state.isBusy) return;
  const cat = document.getElementById('cat');
  cat.classList.add('happy');
  state.happy = Math.min(100, state.happy + 3);
  showMessage(['그르릉~','냐옹~!','뿌르르르~','좋아해요!'][Math.floor(Math.random()*4)]);
  updateBars(); saveGame();
  setTimeout(() => cat.classList.remove('happy'), 1000);
});

// ===== 옷장 =====

function renderCloset() {
  const grid = document.getElementById('closet-grid');
  grid.innerHTML = '';
  CLOTHES.forEach(item => {
    const owned = state.ownedClothes.includes(item.id);
    const equipped = state.equipped[item.slot] === item.id;
    const card = document.createElement('div');
    card.className = 'item-card' + (equipped ? ' equipped' : owned ? ' owned' : '');
    card.innerHTML = `
      <div class="item-icon">${item.icon}</div>
      <div class="item-name">${item.name}</div>
      ${owned ? (equipped ? '<div class="item-badge">착용중</div>' : '<div class="item-price free">탭해서 착용</div>')
              : `<div class="item-price">${item.price === 0 ? '무료' : '🪙 ' + item.price}</div>`}
    `;
    card.onclick = () => handleClothesClick(item);
    grid.appendChild(card);
  });
  updateClosetPreview();
}

function handleClothesClick(item) {
  if (!state.ownedClothes.includes(item.id)) {
    if (state.coins < item.price) {
      showMessage('코인이 부족해요!');
      return;
    }
    state.coins -= item.price;
    state.ownedClothes.push(item.id);
    showMessage(`${item.name} 구매 완료!`);
  } else {
    // 이미 착용 중이면 벗기
    if (state.equipped[item.slot] === item.id) {
      state.equipped[item.slot] = '';
      showMessage(`${item.name} 벗었어요!`);
    } else {
      state.equipped[item.slot] = item.id;
      showMessage(`${item.name} 착용!`);
    }
  }
  saveGame();
  renderCloset();
  applyAccessories();
}

function updateClosetPreview() {
  const slots = { hat: 'preview-hat', glasses: 'preview-glasses', scarf: 'preview-scarf', cape: 'preview-cape' };
  Object.entries(slots).forEach(([slot, elId]) => {
    const el = document.getElementById(elId);
    const itemId = state.equipped[slot];
    const item = CLOTHES.find(c => c.id === itemId);
    if (item && slot !== 'cape') {
      el.textContent = item.icon;
    } else if (item && slot === 'cape') {
      el.textContent = '';
      el.style.background = item.color || '#ef5350';
    } else {
      el.textContent = '';
      if (slot === 'cape') el.style.background = 'none';
    }
  });
}

function applyAccessories() {
  const slots = { hat: 'acc-hat', glasses: 'acc-glasses', scarf: 'acc-scarf', cape: 'acc-cape' };
  Object.entries(slots).forEach(([slot, elId]) => {
    const el = document.getElementById(elId);
    const itemId = state.equipped[slot];
    const item = CLOTHES.find(c => c.id === itemId);
    if (item && slot !== 'cape') {
      el.textContent = item.icon;
    } else if (item && slot === 'cape') {
      el.textContent = '';
      el.style.background = item.color || '#ef5350';
    } else {
      el.textContent = '';
      if (slot === 'cape') el.style.background = 'none';
    }
  });
}

// ===== 방 꾸미기 =====

function renderRoomShop() {
  const grid = document.getElementById('room-grid');
  grid.innerHTML = '';
  ROOMS.forEach(room => {
    const owned = state.ownedRooms.includes(room.id);
    const active = state.currentRoom === room.id;
    const card = document.createElement('div');
    card.className = 'item-card' + (active ? ' active-room' : owned ? ' owned' : '');
    card.innerHTML = `
      <div class="item-icon">${room.icon}</div>
      <div class="item-name">${room.name}</div>
      ${owned ? (active ? '<div class="item-badge">사용중</div>' : '<div class="item-price free">탭해서 변경</div>')
              : `<div class="item-price">${room.price === 0 ? '무료' : '🪙 ' + room.price}</div>`}
    `;
    card.onclick = () => handleRoomClick(room);
    grid.appendChild(card);
  });
}

function handleRoomClick(room) {
  if (!state.ownedRooms.includes(room.id)) {
    if (state.coins < room.price) {
      showMessage('코인이 부족해요!');
      return;
    }
    state.coins -= room.price;
    state.ownedRooms.push(room.id);
    showMessage(`${room.name} 구매 완료!`);
  }
  state.currentRoom = room.id;
  showMessage(`${room.name}(으)로 변경!`);
  saveGame();
  renderRoomShop();
  applyRoom();
}

function applyRoom() {
  const room = ROOMS.find(r => r.id === state.currentRoom) || ROOMS[0];
  const bg = document.getElementById('room-bg');
  bg.className = room.class;
  const deco = document.getElementById('room-deco');
  deco.innerHTML = '';
  if (room.decos.length > 0) {
    room.decos.forEach((emoji, i) => {
      const d = document.createElement('div');
      d.className = 'deco-item';
      d.textContent = emoji;
      d.style.cssText = `left:${5+Math.random()*85}%;top:${5+Math.random()*80}%;animation-delay:${i*0.5}s;font-size:${16+Math.random()*12}px`;
      deco.appendChild(d);
    });
  }
}

// ===== 산책 =====

let isWalking = false;

function goWalk() {
  if (isWalking) return;
  if (state.energy < 10) {
    showMessage('에너지가 부족해요! 먼저 재워주세요.');
    return;
  }

  isWalking = true;
  document.getElementById('btn-walk').disabled = true;
  document.getElementById('walk-message').textContent = '모찌가 산책을 나갔어요~';
  document.getElementById('walk-log').innerHTML = '';

  state.energy = Math.max(0, state.energy - 10);
  state.clean = Math.max(0, state.clean - 5);
  state.walkCount++;

  const walkCat = document.getElementById('walk-cat');
  walkCat.style.animation = 'walkMove 3s ease-in-out';

  // 1~3개 이벤트 발생
  const eventCount = 1 + Math.floor(Math.random() * 3);
  const events = [];
  for (let i = 0; i < eventCount; i++) {
    events.push(WALK_EVENTS[Math.floor(Math.random() * WALK_EVENTS.length)]);
  }

  // 친구 만남 체크 (30% 확률)
  let metFriend = null;
  const unmetFriends = FRIENDS_DATA.filter(f => !state.friends.includes(f.id));
  if (unmetFriends.length > 0 && Math.random() < 0.35) {
    metFriend = unmetFriends[Math.floor(Math.random() * unmetFriends.length)];
  }

  let delay = 800;
  events.forEach((ev, i) => {
    setTimeout(() => {
      const icon = document.getElementById('walk-event-icon');
      icon.textContent = ev.icon;
      icon.style.opacity = '1';
      document.getElementById('walk-message').textContent = ev.text;

      state.coins += ev.coins;
      if (ev.happy) state.happy = Math.min(100, state.happy + ev.happy);

      const log = document.createElement('div');
      log.className = 'walk-log-item';
      log.textContent = `${ev.icon} ${ev.text} (+${ev.coins} 🪙)`;
      document.getElementById('walk-log').appendChild(log);

      syncCoins();
      setTimeout(() => { icon.style.opacity = '0'; }, 800);
    }, delay + i * 1200);
  });

  const friendDelay = delay + events.length * 1200;
  if (metFriend) {
    setTimeout(() => {
      state.friends.push(metFriend.id);
      document.getElementById('walk-message').textContent = `${metFriend.avatar} ${metFriend.name}(이)와 친구가 됐어요!`;
      const log = document.createElement('div');
      log.className = 'walk-log-item';
      log.textContent = `${metFriend.avatar} 새 친구: ${metFriend.name}! (${metFriend.personality})`;
      document.getElementById('walk-log').appendChild(log);
      showMessage(`${metFriend.name}(이)랑 친구 됐다!`);
      saveGame();
    }, friendDelay);
  }

  const totalTime = friendDelay + (metFriend ? 1500 : 500);
  setTimeout(() => {
    walkCat.style.animation = '';
    walkCat.style.left = '20%';
    isWalking = false;
    document.getElementById('btn-walk').disabled = false;
    state.happy = Math.min(100, state.happy + 10);
    document.getElementById('walk-message').textContent = '산책 끝! 모찌가 즐거웠대요~';
    updateBars();
    saveGame();
  }, totalTime);
}

// ===== 친구 =====

function renderFriends() {
  const list = document.getElementById('friend-list');
  list.innerHTML = '';

  const subtitle = document.getElementById('friend-subtitle');
  subtitle.textContent = state.friends.length === 0
    ? '산책하면서 친구를 만나보자!'
    : `모찌의 친구 ${state.friends.length}마리`;

  // 만난 친구
  state.friends.forEach(fid => {
    const f = FRIENDS_DATA.find(d => d.id === fid);
    if (!f) return;
    const card = document.createElement('div');
    card.className = 'friend-card';
    card.innerHTML = `
      <div class="friend-avatar" style="background:${f.color};border-radius:50%;width:50px;height:50px;display:flex;align-items:center;justify-content:center;font-size:28px">${f.avatar}</div>
      <div class="friend-info">
        <div class="friend-name">${f.name}</div>
        <div class="friend-desc">${f.desc} · ${f.personality}</div>
      </div>
    `;
    list.appendChild(card);
  });

  // 아직 안 만난 친구 (실루엣)
  FRIENDS_DATA.filter(f => !state.friends.includes(f.id)).forEach(f => {
    const card = document.createElement('div');
    card.className = 'friend-card locked';
    card.innerHTML = `
      <div class="friend-avatar" style="background:#e0e0e0;border-radius:50%;width:50px;height:50px;display:flex;align-items:center;justify-content:center;font-size:28px">❓</div>
      <div class="friend-info">
        <div class="friend-name">???</div>
        <div class="friend-desc">산책하면서 만나보세요!</div>
      </div>
    `;
    list.appendChild(card);
  });
}

// ===== 시간 경과 =====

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

// ===== 초기화 =====

loadGame();
updateBars();
applyAccessories();
applyRoom();
setInterval(tick, 5000);

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
