(function () {
  'use strict';

  // ══════════════════════════════════════════════
  //  RESULT DEFINITIONS (8 Attribute Codes)
  // ══════════════════════════════════════════════
  var RESULTS = {
    ETJ: {
      nickname: '無情的效率機器',
      zodiac: '牡羊座',
      blood: 'A型',
      desc: '你是職場上的終極武器，效率就是你的信仰。邏輯清晰、執行力爆表，任何混亂在你手上都能化為井然有序。朋友圈裡的定海神針，但偶爾也讓人覺得你是不是沒有感情的機器人。',
      copy: '確診為「無情的效率機器」',
      tags: ['#精神狀態良好', '#效率怪物發瘋日常', '#大T人的日常'],
      img: './assets/result-etj.png'
    },
    ETP: {
      nickname: '理性暴風圈中心',
      zodiac: '雙子座',
      blood: 'B型',
      desc: '你像一陣風，來去自如、思維跳躍，永遠在尋找下一個有趣的東西。邏輯是你的武器，但你的邏輯常常讓別人跟不上。辯論場上的永動機，茶水間的話題製造機。',
      copy: '確診為「理性暴風圈中心」',
      tags: ['#我不是在辯論', '#我是在講道理', '#點子王本王'],
      img: './assets/result-etp.png'
    },
    EFJ: {
      nickname: '行走的人間療癒器',
      zodiac: '巨蟹座',
      blood: 'AB型',
      desc: '你的存在本身就是一種溫暖。善於感受他人情緒，在你身邊的人都覺得被理解、被接住。是朋友圈裡的情緒急救站，但你總是照顧別人，忘了照顧自己。',
      copy: '確診為「行走的人間療癒器」',
      tags: ['#你還好嗎', '#我都在', '#溫柔到骨子裡'],
      img: './assets/result-efj.png'
    },
    EFP: {
      nickname: '社交蝴蝶本蝶',
      zodiac: '獅子座',
      blood: 'O型',
      desc: '走到哪裡就把歡樂帶到哪裡，你的笑容是最強大的社交貨幣。同時也是最不按牌理出牌的人，計劃？什麼計劃？開心最重要！朋友圈裡的氣氛擔當。',
      copy: '確診為「社交蝴蝶本蝶」',
      tags: ['#出門帶腦幹嘛', '#開心就好', '#氣氛組組長'],
      img: './assets/result-efp.png'
    },
    ITJ: {
      nickname: '沉默的策略大師',
      zodiac: '摩羯座',
      blood: 'A型',
      desc: '你是那個在角落默默觀察一切、然後精準出手的人。不愛說廢話，但每句話都直擊要害。內心有一張超級精密的人際關係地圖，只是懶得展開給別人看。',
      copy: '確診為「沉默的策略大師」',
      tags: ['#安靜但清醒', '#我看到了所有', '#少說多做'],
      img: './assets/result-itj.png'
    },
    ITP: {
      nickname: '腦內小劇場導演',
      zodiac: '水瓶座',
      blood: 'B型',
      desc: '當別人看到一個問題時，你已經在腦內跑完了十七個平行宇宙的可能性。理性、獨立、有點疏離，但一旦遇到感興趣的話題就會像打開開關一樣停不下來。',
      copy: '確診為「腦內小劇場導演」',
      tags: ['#我在思考人生', '#別打擾我的腦內宇宙', '#理性人的浪漫'],
      img: './assets/result-itp.png'
    },
    IFJ: {
      nickname: '溫柔刀暗殺者',
      zodiac: '天蠍座',
      blood: 'AB型',
      desc: '看上去溫溫柔柔的你，其實有著洞察一切的第六感。你能看穿每個人的偽裝，但你選擇用溫柔包容一切。你的共情力是超能力，但有時候也是你的詛咒。',
      copy: '確診為「溫柔刀暗殺者」',
      tags: ['#看穿你了但我不說', '#溫柔有毒', '#共感體質'],
      img: './assets/result-ifj.png'
    },
    IFP: {
      nickname: '佛系浪漫主義者',
      zodiac: '射手座',
      blood: 'O型',
      desc: '你活在自己的小世界裡，那裡有陽光、有微風、有各種天馬行空的想像。不喜歡被束縛，討厭無意義的社交，但對真正在意的人會付出百分之百的真心。',
      copy: '確診為「佛系浪漫主義者」',
      tags: ['#隨緣吧', '#自由是信仰', '#浪漫是天賦'],
      img: './assets/result-ifp.png'
    }
  };

  // ── Pairing relationships ──
  // diff=0 → 同事(same), diff=1 → 伴侶(complement 1), diff=2 → 玩伴(complement 2), diff=3 → 敵人(opposite)
  var RELATION_MAP = {
    0: { label: '神仙同事', key: 'colleague', color: '#38bdf8', emoji: '', desc: '你們屬性完全一致，是能在茶水間一起罵老闆的好戰友' },
    1: { label: '完美伴侶', key: 'lover', color: '#f472b6', emoji: '', desc: '恰好互補一個維度，這是「情人眼裡出西施」的天花板' },
    2: { label: '靈魂玩伴', key: 'friend', color: '#34d399', emoji: '', desc: '笑點長在同一個地方的氣氛組，出門不帶腦也沒關係' },
    3: { label: '天生敵人', key: 'enemy', color: '#ef4444', emoji: '', desc: '邏輯永遠不在同個頻道，聽對方講話會原地破防' }
  };

  // ══════════════════════════════════════════════
  //  QUESTIONS (14 questions, 3 stages)
  // ══════════════════════════════════════════════
  var STAGES = [
    { label: '第一階段：生活頻率', range: [0, 4] },
    { label: '第二階段：職場生存', range: [5, 9] },
    { label: '第三階段：親密關係', range: [10, 13] }
  ];

  var questions = [
    // Stage 1: Life frequency (E/I + J/P)
    {
      text: '週末到了，你的理想行程是？', dims: [{ side: 'E' }, { side: 'I' }], illustration: './assets/questions/question-01.png',
      options: [{ text: '約一群朋友去新開的餐廳或展覽', scores: { E: 1 } }, { text: '窩在家追劇配外送，享受獨處時光', scores: { I: 1 } }]
    },
    {
      text: '朋友突然約你「今晚出來」，你的反應？', illustration: './assets/questions/question-02.png',
      options: [{ text: '好耶！馬上換衣服出門', scores: { P: 1 } }, { text: '啊...我需要提前安排耶', scores: { J: 1 } }]
    },
    {
      text: '旅行時你更享受哪種模式？', illustration: './assets/questions/question-03.png',
      options: [{ text: '隨興走到哪玩到哪，遇到什麼都是驚喜', scores: { P: 1 } }, { text: '攻略做好做滿，每個景點的營業時間我都查了', scores: { J: 1 } }]
    },
    {
      text: '你在群組裡通常扮演什麼角色？', illustration: './assets/questions/question-04.png',
      options: [{ text: '丟話題的人，沒有我群就冷掉了', scores: { E: 1 } }, { text: '潛水觀察員，偶爾冒泡按個讚', scores: { I: 1 } }]
    },
    {
      text: '週五晚上的你，精神狀態是？', illustration: './assets/questions/question-05.png',
      options: [{ text: '充電完畢！準備好迎接社交場合', scores: { E: 1 } }, { text: '電量歸零...拜託讓我安靜待著', scores: { I: 1 } }]
    },

    // Stage 2: Workplace survival (T/F + E/I)
    {
      text: '專案出了大包，你的第一反應？', illustration: './assets/questions/question-06.png',
      options: [{ text: '先分析問題點，擬好解決方案再說', scores: { T: 1 } }, { text: '先安撫團隊情緒，大家穩下來再一起想辦法', scores: { F: 1 } }]
    },
    {
      text: '同事跟你抱怨工作上的困難，你會？', illustration: './assets/questions/question-07.png',
      options: [{ text: '直接給建議：「你可以試試看這個方法」', scores: { T: 1 } }, { text: '先共情：「辛苦你了，這段時間真的很不容易」', scores: { F: 1 } }]
    },
    {
      text: '開會時大家意見分歧，你傾向？', illustration: './assets/questions/question-08.png',
      options: [{ text: '站出來整理論點，推動決策', scores: { E: 1, T: 1 } }, { text: '默默觀察，私下再跟最信任的人聊', scores: { I: 1, F: 1 } }]
    },
    {
      text: '老闆交辦一個模糊不清的任務，你會？', illustration: './assets/questions/question-09.png',
      options: [{ text: '直接問清楚所有細節，把確切需求列出來', scores: { T: 1 } }, { text: '先自己理解消化，做出一版再問對不對', scores: { F: 1 } }]
    },
    {
      text: '你覺得一個好同事最重要的特質是？', illustration: './assets/questions/question-10.png',
      options: [{ text: '效率高、邏輯清晰、靠譜到可以把背後交給他', scores: { T: 1 } }, { text: '有同理心、好相處、讓人安心的存在', scores: { F: 1 } }]
    },

    // Stage 3: Intimate relationships (J/P + T/F)
    {
      text: '吵架後你通常怎麼處理？', illustration: './assets/questions/question-11.png',
      options: [{ text: '需要冷靜期，想清楚再好好談', scores: { J: 1 } }, { text: '當下就講開，壓著不說會爆炸', scores: { P: 1 } }]
    },
    {
      text: '理想的另一半是什麼類型？', illustration: './assets/questions/question-12.png',
      options: [{ text: '穩定可靠，一起規劃未來的人生藍圖', scores: { J: 1 } }, { text: '充滿驚喜，讓生活永遠不無聊的人', scores: { P: 1 } }]
    },
    {
      text: '你在感情中更在意什麼？', illustration: './assets/questions/question-13.png',
      options: [{ text: '對方能理解我的感受，情感上的回應', scores: { F: 1 } }, { text: '對方跟我三觀一致，理念上的契合', scores: { T: 1 } }]
    },
    {
      text: '當你心情低落時，你最希望另一半怎麼做？', illustration: './assets/questions/question-14.png',
      options: [{ text: '安靜陪在身邊就好，不用說什麼', scores: { F: 1 } }, { text: '幫我分析問題，一起想出解決辦法', scores: { T: 1 } }]
    }
  ];

  // ══════════════════════════════════════════════
  //  STATE
  // ══════════════════════════════════════════════
  var currentQuestion = 0;
  var answers = [];
  var scores = { E: 0, I: 0, T: 0, F: 0, J: 0, P: 0 };
  var userZodiac = '';
  var userBlood = '';
  var userName = '';
  var userUUID = '';
  var inviterData = null; // { name, code }

  // ══════════════════════════════════════════════
  //  PARTICIPANT COUNTER (GAS 遠端計數器)
  // ══════════════════════════════════════════════
  var COUNTER_API_URL = 'https://script.google.com/macros/s/AKfycbywDR0_lDYNonsNFcsYY_SSd9664roESQ2YdDMyLmSDvVClyzlaq7cU8Sq-noQ0T4f7gw/exec'; // ← 貼上你的 GAS 部署 URL
  var COUNTER_SLUG = 'relationship-quiz';

  function renderParticipantCount() {
    var el = document.getElementById('participant-count');
    if (!el) return;

    // 先顯示 localStorage 快取值（避免閃爍）
    var cached = parseInt(localStorage.getItem('rq_count_cache'), 10);
    if (cached) {
      el.textContent = '已經有 ' + cached.toLocaleString() + ' 人完成鑑定';
      el.classList.remove('hidden');
    }

    // 如果有設定 API URL，從遠端拉取真實數據
    if (COUNTER_API_URL) {
      fetch(COUNTER_API_URL + '?slug=' + COUNTER_SLUG)
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.count) {
            localStorage.setItem('rq_count_cache', data.count);
            el.textContent = '已經有 ' + data.count.toLocaleString() + ' 人完成鑑定';
            el.classList.remove('hidden');
          }
        })
        .catch(function () { /* 靜默，使用快取值 */ });
    }
  }

  function incrementParticipantCount() {
    // 本地快取 +1（即時更新畫面）
    var cached = parseInt(localStorage.getItem('rq_count_cache'), 10) || 0;
    localStorage.setItem('rq_count_cache', cached + 1);

    // 遠端 +1
    if (COUNTER_API_URL) {
      fetch(COUNTER_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ slug: COUNTER_SLUG })
      }).catch(function () { /* 靜默 */ });
    }
  }

  // ── DOM refs ──
  var screenStart, screenInvite, screenQuiz, screenName, screenResult;
  var btnStart, btnAccept, btnBack, btnGenerate, btnShare, btnRestart, btnCopyLink;
  var qCurrent, progressFill, stageLabel, questionIllustration, questionText, optionsContainer;
  var inputName, inviteName;

  // ══════════════════════════════════════════════
  //  INITIALIZATION
  // ══════════════════════════════════════════════
  function init() {
    // Screens
    screenStart = document.getElementById('screen-start');
    screenInvite = document.getElementById('screen-invite');
    screenQuiz = document.getElementById('screen-quiz');
    screenName = document.getElementById('screen-name');
    screenResult = document.getElementById('screen-result');

    // Buttons
    btnStart = document.getElementById('btn-start');
    btnAccept = document.getElementById('btn-accept');
    btnBack = document.getElementById('btn-back');
    btnGenerate = document.getElementById('btn-generate');
    btnShare = document.getElementById('btn-share');
    btnRestart = document.getElementById('btn-restart');
    btnCopyLink = document.getElementById('btn-copy-link');

    // Quiz UI
    qCurrent = document.getElementById('q-current');
    progressFill = document.getElementById('progress-fill');
    stageLabel = document.getElementById('stage-label');
    questionIllustration = document.getElementById('question-illustration');
    questionText = document.getElementById('question-text');
    optionsContainer = document.getElementById('options-container');

    // Input
    inputName = document.getElementById('input-name');
    inviteName = document.getElementById('invite-name');

    // Picker click handlers (Normal mode)
    initPicker('zodiac-picker', function (val) { userZodiac = val; });
    initPicker('blood-picker', function (val) { userBlood = val; });

    // Picker click handlers (Invite mode)
    initPicker('invite-zodiac-picker', function (val) { userZodiac = val; });
    initPicker('invite-blood-picker', function (val) { userBlood = val; });

    // Event listeners
    btnStart.addEventListener('click', startNormal);
    btnAccept.addEventListener('click', startInvited);
    btnBack.addEventListener('click', goBack);
    btnGenerate.addEventListener('click', generateReport);
    btnShare.addEventListener('click', shareResult);
    btnRestart.addEventListener('click', resetQuiz);
    btnCopyLink.addEventListener('click', copyShareLink);

    // Check URL for invite mode
    checkInviteMode();

    // ── Display participant counter ──
    renderParticipantCount();
  }

  // ── Picker helper ──
  function initPicker(containerId, onSelect) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var items = container.querySelectorAll('[data-value]');
    items.forEach(function (item) {
      item.style.cursor = 'pointer';
      item.addEventListener('click', function () {
        // Deselect siblings
        items.forEach(function (s) { s.classList.remove('selected'); });
        // Select this one
        item.classList.add('selected');
        onSelect(item.getAttribute('data-value'));
      });
    });
  }

  // ══════════════════════════════════════════════
  //  URL PARSING & INVITE MODE
  // ══════════════════════════════════════════════
  function checkInviteMode() {
    var params = new URLSearchParams(window.location.search);
    var ref = params.get('ref');
    var name = params.get('n');
    var code = params.get('c');

    if (ref && name && code && RESULTS[code]) {
      inviterData = { uuid: ref, name: decodeURIComponent(name), code: code };
      inviteName.textContent = inviterData.name;
      switchScreen(screenStart, screenInvite);
    }
  }

  // ══════════════════════════════════════════════
  //  SCREEN MANAGEMENT
  // ══════════════════════════════════════════════
  function switchScreen(from, to) {
    from.classList.remove('active');
    from.classList.add('hidden');
    to.classList.remove('hidden');
    to.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ══════════════════════════════════════════════
  //  QUIZ FLOW
  // ══════════════════════════════════════════════
  function startNormal() {
    if (!userZodiac || !userBlood) {
      alert('請先點選你的星座和血型！');
      return;
    }
    resetScores();
    switchScreen(screenStart, screenQuiz);
    renderQuestion();
  }

  function startInvited() {
    if (!userZodiac || !userBlood) {
      alert('請先點選你的星座和血型！');
      return;
    }
    resetScores();
    switchScreen(screenInvite, screenQuiz);
    renderQuestion();
  }

  function resetScores() {
    currentQuestion = 0;
    answers = [];
    scores = { E: 0, I: 0, T: 0, F: 0, J: 0, P: 0 };
  }

  function renderQuestion() {
    var q = questions[currentQuestion];
    qCurrent.textContent = currentQuestion + 1;
    progressFill.style.width = ((currentQuestion + 1) / questions.length) * 100 + '%';

    // Stage label
    for (var i = 0; i < STAGES.length; i++) {
      if (currentQuestion >= STAGES[i].range[0] && currentQuestion <= STAGES[i].range[1]) {
        stageLabel.textContent = STAGES[i].label;
        break;
      }
    }

    // Back button
    if (currentQuestion > 0) {
      btnBack.classList.remove('hidden');
    } else {
      btnBack.classList.add('hidden');
    }

    // Illustration
    questionIllustration.classList.add('fade-out');
    setTimeout(function () {
      questionIllustration.src = q.illustration;
      questionIllustration.onload = function () { questionIllustration.classList.remove('fade-out'); };
      questionIllustration.onerror = function () { questionIllustration.classList.remove('fade-out'); };
    }, 200);

    // Question text & options
    questionText.textContent = q.text;
    optionsContainer.innerHTML = '';

    q.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt.text;

      // Highlight if already answered
      if (answers[currentQuestion]) {
        var prevScores = answers[currentQuestion];
        var match = true;
        for (var k in opt.scores) {
          if (!prevScores[k]) { match = false; break; }
        }
        if (match && Object.keys(opt.scores).length === Object.keys(prevScores).length) {
          btn.style.borderColor = 'var(--color-accent)';
          btn.style.background = 'var(--color-accent-rgba)';
        }
      }

      btn.addEventListener('click', function () { selectOption(opt.scores); });
      optionsContainer.appendChild(btn);
    });
  }

  function selectOption(optScores) {
    // Undo previous answer if revisiting
    if (answers[currentQuestion]) {
      var prev = answers[currentQuestion];
      for (var k in prev) { scores[k] -= prev[k]; }
    }

    // Apply new scores
    answers[currentQuestion] = optScores;
    for (var k in optScores) { scores[k] += optScores[k]; }

    currentQuestion++;
    if (currentQuestion >= questions.length) {
      // Go to name input
      switchScreen(screenQuiz, screenName);
    } else {
      renderQuestion();
    }
  }

  function goBack() {
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion();
    }
  }

  // ══════════════════════════════════════════════
  //  ATTRIBUTE CODE CALCULATION
  // ══════════════════════════════════════════════
  function getAttributeCode() {
    var ei = scores.E >= scores.I ? 'E' : 'I';
    var tf = scores.T >= scores.F ? 'T' : 'F';
    var jp = scores.J >= scores.P ? 'J' : 'P';
    return ei + tf + jp;
  }

  // ══════════════════════════════════════════════
  //  PAIRING LOGIC
  // ══════════════════════════════════════════════
  function getRelation(codeA, codeB) {
    var diff = 0;
    if (codeA[0] !== codeB[0]) diff++;
    if (codeA[1] !== codeB[1]) diff++;
    if (codeA[2] !== codeB[2]) diff++;
    return RELATION_MAP[diff];
  }

  function getOpposite(code) {
    return (code[0] === 'E' ? 'I' : 'E') +
      (code[1] === 'T' ? 'F' : 'T') +
      (code[2] === 'J' ? 'P' : 'J');
  }

  function getComplement(code, diffCount) {
    // Find a code that differs by exactly diffCount dimensions
    var dims = [
      [code[0], code[0] === 'E' ? 'I' : 'E'],
      [code[1], code[1] === 'T' ? 'F' : 'T'],
      [code[2], code[2] === 'J' ? 'P' : 'J']
    ];

    if (diffCount === 1) {
      // Flip the middle dimension (T/F) for lover
      return code[0] + dims[1][1] + code[2];
    }
    if (diffCount === 2) {
      // Flip first two dimensions for friend
      return dims[0][1] + dims[1][1] + code[2];
    }
    if (diffCount === 3) {
      return getOpposite(code);
    }
    return code; // same = colleague
  }

  // ══════════════════════════════════════════════
  //  UUID GENERATION
  // ══════════════════════════════════════════════
  function generateUUID() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID().slice(0, 8);
    }
    return 'xxxx-xxxx'.replace(/x/g, function () {
      return Math.floor(Math.random() * 16).toString(16);
    });
  }

  // ══════════════════════════════════════════════
  //  REPORT GENERATION
  // ══════════════════════════════════════════════
  function generateReport() {
    userName = inputName.value.trim();
    if (!userName) {
      alert('請輸入你的名字或暱稱！');
      return;
    }

    userUUID = generateUUID();
    var code = getAttributeCode();
    var res = RESULTS[code];

    // ── Increment participant counter ──
    incrementParticipantCount();

    // Save to localStorage
    try {
      var stored = JSON.parse(localStorage.getItem('rq_users') || '{}');
      stored[userUUID] = {
        name: userName,
        code: code,
        zodiac: userZodiac,
        blood: userBlood,
        scores: Object.assign({}, scores),
        timestamp: Date.now()
      };
      localStorage.setItem('rq_users', JSON.stringify(stored));
    } catch (e) { /* silent */ }

    // Render result
    renderResult(code, res);
    switchScreen(screenName, screenResult);
  }

  function renderResult(code, res) {
    // Report header
    document.getElementById('report-user-name').textContent = userName;

    // Avatar
    document.getElementById('result-image').src = res.img;

    // Nickname & zodiac/blood (no attribute code shown)
    document.getElementById('result-nickname').textContent = res.nickname;
    document.getElementById('result-zodiac-blood').textContent = userZodiac + ' / ' + userBlood;

    // Dimension bars
    renderDimensionBars();

    // Virus copy
    var copyEl = document.getElementById('result-copy');
    copyEl.innerHTML = '<div style="font-weight:700;color:var(--color-text);margin-bottom:8px;">' + res.copy + '</div>' +
      '<div>' + res.tags.map(function (t) { return '<span class="copy-tag">' + t + '</span>'; }).join(' ') + '</div>';

    // 2x2 Pairing grid
    var loverCode = getComplement(code, 1);
    var colleagueCode = code;
    var friendCode = getComplement(code, 2);
    var enemyCode = getOpposite(code);

    setPairCard('pair-lover', loverCode);
    setPairCard('pair-colleague', colleagueCode);
    setPairCard('pair-friend', friendCode);
    setPairCard('pair-enemy', enemyCode);

    // Share link
    var baseUrl = window.location.href.split('?')[0];
    var shareUrl = baseUrl + '?ref=' + userUUID + '&n=' + encodeURIComponent(userName) + '&c=' + code;
    document.getElementById('share-link').value = shareUrl;

    // Pairing verdict (for invited users)
    var verdictEl = document.getElementById('pairing-verdict');
    if (inviterData) {
      verdictEl.classList.remove('hidden');
      document.getElementById('verdict-inviter').textContent = inviterData.name;
      var relation = getRelation(inviterData.code, code);
      var verdictRelation = document.getElementById('verdict-relation');
      verdictRelation.textContent = relation.label;
      verdictRelation.style.color = relation.color;
    } else {
      verdictEl.classList.add('hidden');
    }

    // Show share link section
    document.getElementById('share-link-wrap').classList.remove('hidden');
  }

  function setPairCard(id, pairCode) {
    var card = document.getElementById(id);
    var res = RESULTS[pairCode];
    if (res) {
      card.querySelector('.pair-zodiac').textContent = res.zodiac;
      card.querySelector('.pair-blood').textContent = res.blood;
    }
  }

  function renderDimensionBars() {
    var container = document.getElementById('dimension-bars');
    container.innerHTML = '';

    var dims = [
      { left: 'E', right: 'I', leftLabel: 'E 外向', rightLabel: 'I 內向', cls: 'dim-ei' },
      { left: 'T', right: 'F', leftLabel: 'T 理性', rightLabel: 'F 感性', cls: 'dim-tf' },
      { left: 'J', right: 'P', leftLabel: 'J 計劃', rightLabel: 'P 彈性', cls: 'dim-jp' }
    ];

    dims.forEach(function (d) {
      var total = scores[d.left] + scores[d.right];
      var leftPct = total === 0 ? 50 : Math.round((scores[d.left] / total) * 100);

      var row = document.createElement('div');
      row.className = 'dim-row';

      var labels = document.createElement('div');
      labels.className = 'dim-labels';

      var ll = document.createElement('span');
      ll.className = 'dim-label-left';
      ll.textContent = d.leftLabel;
      ll.style.color = scores[d.left] >= scores[d.right] ? 'var(--color-text)' : 'var(--color-text-muted)';

      var lr = document.createElement('span');
      lr.className = 'dim-label-right';
      lr.textContent = d.rightLabel;
      lr.style.color = scores[d.right] > scores[d.left] ? 'var(--color-text)' : 'var(--color-text-muted)';

      labels.appendChild(ll);
      labels.appendChild(lr);

      var barWrap = document.createElement('div');
      barWrap.className = 'dim-bar-wrap';
      var barFill = document.createElement('div');
      barFill.className = 'dim-bar-fill ' + d.cls;
      barFill.style.width = '0%';
      barWrap.appendChild(barFill);

      var percent = document.createElement('div');
      percent.className = 'dim-percent';
      percent.textContent = leftPct + '% / ' + (100 - leftPct) + '%';

      row.appendChild(labels);
      row.appendChild(barWrap);
      row.appendChild(percent);
      container.appendChild(row);

      // Animate
      setTimeout(function () { barFill.style.width = leftPct + '%'; }, 150);
    });
  }

  // ══════════════════════════════════════════════
  //  SHARE & COPY
  // ══════════════════════════════════════════════
  function shareResult() {
    var code = getAttributeCode();
    var res = RESULTS[code];
    var shareUrl = document.getElementById('share-link').value;
    var text = res.copy + '\n' +
      res.tags.join(' ') + '\n\n' +
      '你是我的命中註定，還是天生剋星？\n' +
      '快來測測看！ ' + shareUrl;

    copyToClipboard(text);
  }

  function copyShareLink() {
    var link = document.getElementById('share-link').value;
    copyToClipboard(link);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { showToast(); });
    } else {
      var textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.cssText = 'position:fixed;left:-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      try { document.execCommand('copy'); showToast(); } catch (e) { /* silent */ }
      document.body.removeChild(textArea);
    }
  }

  function showToast() {
    var toast = document.getElementById('toast');
    toast.classList.remove('hidden');
    setTimeout(function () { toast.classList.add('hidden'); }, 2500);
  }

  // ══════════════════════════════════════════════
  //  RESET
  // ══════════════════════════════════════════════
  function resetQuiz() {
    currentQuestion = 0;
    answers = [];
    scores = { E: 0, I: 0, T: 0, F: 0, J: 0, P: 0 };
    userName = '';
    userUUID = '';
    inviterData = null;
    inputName.value = '';

    // Clean URL params
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, '', window.location.pathname);
    }

    // Clear picker selections
    document.querySelectorAll('.zodiac-chip.selected, .blood-badge.selected').forEach(function (el) {
      el.classList.remove('selected');
    });

    switchScreen(screenResult, screenStart);
  }

  // ── DOM Ready ──
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
