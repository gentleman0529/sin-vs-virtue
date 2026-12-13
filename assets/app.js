(function () {
  'use strict';

  const STORAGE_KEY = 'vs14_state_v1';

  const DIMENSIONS = {
    pride: {
      id: 'pride', name: '傲慢', side: 'sin', tag: '高自尊 · 自我主导',
      desc: '你内心有清晰的高标准和强烈自尊，相信自己的判断力，不太容易盲从权威；适度傲慢是自信的铠甲，过度时则可能让你难以示弱或接纳批评。'
    },
    envy: {
      id: 'envy', name: '嫉妒', side: 'sin', tag: '敏感比较 · 渴望超越',
      desc: '你对他人的光环与成就格外敏锐，容易在比较中察觉自身落差。这种隐秘的不甘既可能带来内耗，也常常是你暗中发力、向上攀登的燃料。'
    },
    wrath: {
      id: 'wrath', name: '暴怒', side: 'sin', tag: '锋芒外露 · 边界护卫',
      desc: '你对冒犯、敷衍和不公有着极低的容忍度，情绪来得直接而炽烈。这让你不轻易被人拿捏，但也需要在冲动瞬间留出几秒冷静缓冲。'
    },
    sloth: {
      id: 'sloth', name: '懒惰', side: 'sin', tag: '低耗节能 · 随性松弛',
      desc: '你本能地抵触无意义的内卷和高压消耗，擅长寻找省力路径，也容易在缺乏外部推动时拖延。懂得休息是天赋，但别让舒适区困住你的行动。'
    },
    greed: {
      id: 'greed', name: '贪婪', side: 'sin', tag: '资源野心 · 永不满足',
      desc: '你对安全感、财富、机会或掌控感有持续的渴求，总希望手里的筹码越多越好。野心会推着你不断升级，但也要学会在抵达阶段性目标时感受满足。'
    },
    gluttony: {
      id: 'gluttony', name: '暴食', side: 'sin', tag: '即时享乐 · 感官纵情',
      desc: '你偏爱当下就能兑现的快乐——美食、购物、刷剧或一场彻底的放纵。你是很会取悦自己的人，只需留意别用过度消费来填补短暂的情绪空洞。'
    },
    lust: {
      id: 'lust', name: '色欲', side: 'sin', tag: '浪漫沉溺 · 炽烈渴望',
      desc: '你对心动、美感、亲密关系与感官吸引力极其敏锐，容易被高颜值的事物或浓郁的情感氛围打动。你活得热烈鲜活，也更需要区分一时上头与长久契合。'
    },

    humility: {
      id: 'humility', name: '谦卑', side: 'virtue', tag: '虚怀若谷 · 清醒自省',
      desc: '即使取得不错成绩，你也能保持平和与客观，愿意看见他人的长处并听进逆耳忠言。这份不张扬的清醒，让你在长跑中更容易持续成长。'
    },
    kindness: {
      id: 'kindness', name: '仁爱', side: 'virtue', tag: '温柔共情 · 善意利他',
      desc: '你能敏锐捕捉他人的委屈与难处，发自内心地希望身边人过得好。你的善意很有感染力，记得在照顾别人的同时，也给自己留足边界和偏爱。'
    },
    patience: {
      id: 'patience', name: '耐心', side: 'virtue', tag: '情绪稳态 · 从容等待',
      desc: '面对混乱、等待或沟通不畅时，你往往能稳住节奏、给彼此留出空间。你相信很多事情急不来，这种定力让你在关键时刻格外值得信赖。'
    },
    diligence: {
      id: 'diligence', name: '勤勉', side: 'virtue', tag: '自律执行 · 踏实精进',
      desc: '你相信持续投入带来的复利效应，一旦认准目标就会一步步拆解落地。你靠行动而不是空想获得底气，记得偶尔也要允许自己彻底放空。'
    },
    generosity: {
      id: 'generosity', name: '慷慨', side: 'virtue', tag: '乐于分享 · 格局敞亮',
      desc: '你对金钱、时间、资源或赞美都不吝啬，更看重关系里的流动感而不是斤斤计较。你的大方常为你赢得好人缘，也更容易吸引同频的伙伴。'
    },
    temperance: {
      id: 'temperance', name: '节制', side: 'virtue', tag: '适度克制 · 延迟满足',
      desc: '面对诱惑和冲动，你内置了一套稳固的刹车系统，懂得在“想要”和“适合”之间做权衡。高度的自控力让你很少被情绪或消费主义牵着走。'
    },
    chastity: {
      id: 'chastity', name: '贞洁', side: 'virtue', tag: '精神纯粹 · 忠于原则',
      desc: '你在感情与价值选择上都很看重纯粹、专一与底线，不会为了短期刺激而模糊自己的原则。你对真正认可的人和事有着极高的忠诚度。'
    }
  };

  const RADAR_ORDER = [
    'humility', 'kindness', 'patience', 'diligence', 'generosity', 'temperance', 'chastity',
    'lust', 'gluttony', 'greed', 'sloth', 'wrath', 'envy', 'pride'
  ];

  const SIN_IDS = ['lust', 'gluttony', 'greed', 'sloth', 'wrath', 'envy', 'pride'];
  const VIRTUE_IDS = ['chastity', 'temperance', 'generosity', 'diligence', 'patience', 'kindness', 'humility'];

  const OPPOSITE_DIM = {
    pride: 'humility', humility: 'pride',
    envy: 'kindness', kindness: 'envy',
    wrath: 'patience', patience: 'wrath',
    sloth: 'diligence', diligence: 'sloth',
    greed: 'generosity', generosity: 'greed',
    gluttony: 'temperance', temperance: 'gluttony',
    lust: 'chastity', chastity: 'lust'
  };

  const PRESENTATION_ORDER = [
    13, 7, 1, 23, 17, 11, 25, 3, 9, 19, 29, 21, 15, 5, 27,
    2, 8, 14, 12, 18, 24, 10, 4, 26, 20, 30, 6, 16, 22, 28
  ];

  function coreItem(id, dim, primaryW, text) {
    return {
      id,
      text,
      weights: [
        { dim, w: primaryW, dir: 1 },
        { dim: OPPOSITE_DIM[dim], w: 0.2, dir: -1 }
      ]
    };
  }

  const ALL_QUESTIONS = [
    coreItem(1, 'pride', 1.2, '在团队讨论时，我常常暗自觉得自己的想法比大多数人更透彻。'),
    coreItem(2, 'pride', 0.8, '即使意识到自己可能错了，我也很难第一时间当众低头认错。'),
    coreItem(3, 'humility', 1.2, '被别人夸奖时，我通常会想到运气或他人的帮助，而不是全归功于自己。'),
    coreItem(4, 'humility', 0.8, '面对资历比我浅的人提出的建议，只要有道理我就会认真采纳。'),
    coreItem(5, 'envy', 1.2, '看到同龄人轻松拿到我梦寐以求的机会时，我心里难免会泛起酸意。'),
    coreItem(6, 'envy', 0.8, '刷社交媒体看到别人光鲜的生活，偶尔会让我觉得自己不够好而有些不甘。'),
    coreItem(7, 'kindness', 1.2, '看到陌生人陷入尴尬或困境时，我会本能地想伸手帮一把。'),
    coreItem(8, 'kindness', 0.8, '哪怕自己心情不佳，我也会尽量避免把负面情绪发泄到无辜的人身上。'),
    coreItem(9, 'wrath', 1.2, '当有人反复踩我底线或敷衍了事时，我的火气会瞬间窜上来。'),
    coreItem(10, 'wrath', 0.8, '遇到明显不公平的待遇，我很难装作大度，往往会立刻当场反击。'),
    coreItem(11, 'patience', 0.8, '排队、堵车或等待慢吞吞的回复时，我通常能心平气和地找点别的事做。'),
    coreItem(12, 'patience', 1.2, '教别人做一件我早已熟练的事时，即使对方学得慢，我也能稳住语气。'),
    coreItem(13, 'sloth', 1.2, '只要截止日期还没到最后关头，我就很难立刻动手开始行动。'),
    coreItem(14, 'sloth', 0.8, '如果能躺着刷手机度过整个周末，我完全不会觉得愧疚。'),
    coreItem(15, 'diligence', 1.2, '给自己定下计划后，就算当天有点累，我也习惯把核心任务完成再休息。'),
    coreItem(16, 'diligence', 0.8, '我喜欢把复杂的目标拆成每天可执行的小步，并享受一点点推进的踏实感。'),
    coreItem(17, 'greed', 1.2, '每当达成一个目标或攒下一笔钱，我很快就会想要更多、更高的配置。'),
    coreItem(18, 'greed', 0.8, '好东西或好机会摆在面前时，我总想尽量多占一些，生怕以后没了。'),
    coreItem(19, 'generosity', 0.8, '和朋友聚餐或分享好物时，我不太计较谁多出了一点，大家开心更重要。'),
    coreItem(20, 'generosity', 1.2, '我愿意把自己的经验、笔记或人脉无私分享给真正需要的人。'),
    coreItem(21, 'gluttony', 0.8, '压力大或心情好时，我都很容易通过吃顿大餐、买买买或熬夜娱乐来犒劳自己。'),
    coreItem(22, 'gluttony', 1.2, '面对特别喜欢吃的美食或上头的剧，我经常停不下来，直到撑到或熬到极限。'),
    coreItem(23, 'temperance', 0.8, '即使遇到很心动的限时折扣或甜品，我也能冷静判断需不需要再做决定。'),
    coreItem(24, 'temperance', 1.2, '在熬夜、饮食和情绪起伏上，我能比较稳定地把握“适可而止”的度。'),
    coreItem(25, 'lust', 0.8, '我很容易被高颜值、迷人声线或充满氛围感的浪漫互动瞬间吸引。'),
    coreItem(26, 'lust', 1.2, '相比平淡安稳，我内心其实更渴望炽烈、令人心跳加速的情感体验。'),
    coreItem(27, 'chastity', 1.2, '在亲密关系里，我看重精神契合与专一边界，不会轻易陷入暧昧。'),
    coreItem(28, 'chastity', 0.8, '面对越界或模糊不清的诱惑，我能保持清醒，守住自己的感情底线。'),
    {
      id: 29,
      weights: [
        { dim: 'humility', w: 0.6, dir: 1 },
        { dim: 'kindness', w: 0.4, dir: 1 },
        { dim: 'pride', w: 0.5, dir: -1 }
      ],
      text: '当单向的情感倾诉未能获得对等回应时，我仍希望尽量保留当前关系，而非就此疏离。'
    },
    {
      id: 30,
      weights: [
        { dim: 'chastity', w: 0.6, dir: -1 },
        { dim: 'lust', w: 0.5, dir: 1 },
        { dim: 'greed', w: 0.4, dir: 1 }
      ],
      text: '在察觉到他人流露出超出普通社交的倾慕、而自身并无同等情感共鸣时，我依然愿意维持这段关系。'
    }
  ];

  const QUESTION_BY_ID = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, q]));

  const LIKERT_OPTIONS = [
    { value: 1, label: '非常不符合', hint: '完全不是我' },
    { value: 2, label: '不太符合', hint: '偶尔才这样' },
    { value: 3, label: '一般 / 中立', hint: '看具体情况' },
    { value: 4, label: '比较符合', hint: '多数时候如此' },
    { value: 5, label: '非常符合', hint: '简直在说我' }
  ];

  const state = {
    questions: PRESENTATION_ORDER.map(id => QUESTION_BY_ID[id]),
    currentIndex: 0,
    answers: {},
    reportMode: 'self', // 'self' | 'demo' | 'shared'
    sortMode: 'paired',
    selectedDimId: null,
    lastResult: null,
    radarChart: null,
    autoAdvanceTimer: null
  };

  const el = {
    viewIntro: document.getElementById('viewIntro'),
    viewQuiz: document.getElementById('viewQuiz'),
    viewResult: document.getElementById('viewResult'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    demoResultBtn: document.getElementById('demoResultBtn'),
    startQuizBtn: document.getElementById('startQuizBtn'),
    resumeQuizBtn: document.getElementById('resumeQuizBtn'),
    viewSavedResultBtn: document.getElementById('viewSavedResultBtn'),
    quizCounter: document.getElementById('quizCounter'),
    quizPercent: document.getElementById('quizPercent'),
    quizProgressBar: document.getElementById('quizProgressBar'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    prevQuestionBtn: document.getElementById('prevQuestionBtn'),
    nextQuestionBtn: document.getElementById('nextQuestionBtn'),
    contextBanner: document.getElementById('contextBanner'),
    contextBannerText: document.getElementById('contextBannerText'),
    bannerStartOwnBtn: document.getElementById('bannerStartOwnBtn'),
    resultBadge: document.getElementById('resultBadge'),
    archetypeTitle: document.getElementById('archetypeTitle'),
    archetypeSubtitle: document.getElementById('archetypeSubtitle'),
    archetypeEpigram: document.getElementById('archetypeEpigram'),
    topSinName: document.getElementById('topSinName'),
    topSinScore: document.getElementById('topSinScore'),
    topSinTag: document.getElementById('topSinTag'),
    topVirtueName: document.getElementById('topVirtueName'),
    topVirtueScore: document.getElementById('topVirtueScore'),
    topVirtueTag: document.getElementById('topVirtueTag'),
    diffValue: document.getElementById('diffValue'),
    balanceLabel: document.getElementById('balanceLabel'),
    avgSummary: document.getElementById('avgSummary'),
    sinAvgText: document.getElementById('sinAvgText'),
    virtueAvgText: document.getElementById('virtueAvgText'),
    sinRatioBar: document.getElementById('sinRatioBar'),
    virtueRatioBar: document.getElementById('virtueRatioBar'),
    radarCanvas: document.getElementById('radarCanvas'),
    radarFallback: document.getElementById('radarFallback'),
    downloadCardBtn: document.getElementById('downloadCardBtn'),
    copyShareLinkBtn: document.getElementById('copyShareLinkBtn'),
    copySummaryBtn: document.getElementById('copySummaryBtn'),
    retakeBtn: document.getElementById('retakeBtn'),
    detailSinTitle: document.getElementById('detailSinTitle'),
    detailSinDesc: document.getElementById('detailSinDesc'),
    detailVirtueTitle: document.getElementById('detailVirtueTitle'),
    detailVirtueDesc: document.getElementById('detailVirtueDesc'),
    detailSynthesis: document.getElementById('detailSynthesis'),
    sortPairedBtn: document.getElementById('sortPairedBtn'),
    sortRankBtn: document.getElementById('sortRankBtn'),
    inspectorName: document.getElementById('inspectorName'),
    inspectorSide: document.getElementById('inspectorSide'),
    inspectorScore: document.getElementById('inspectorScore'),
    inspectorDesc: document.getElementById('inspectorDesc'),
    dimensionBarsContainer: document.getElementById('dimensionBarsContainer'),
    cardModal: document.getElementById('cardModal'),
    closeCardModalBtn: document.getElementById('closeCardModalBtn'),
    cardPreviewImg: document.getElementById('cardPreviewImg'),
    cardManualDownloadLink: document.getElementById('cardManualDownloadLink'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    clearTimeout(toastTimer);
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden', 'toast-enter');
    void el.toast.offsetWidth;
    el.toast.classList.add('toast-enter');
    toastTimer = setTimeout(() => {
      el.toast.classList.add('hidden');
    }, 2600);
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_err) {
      return null;
    }
  }

  function saveStorage(patch) {
    try {
      const prev = loadStorage() || {};
      const next = { ...prev, ...patch, updatedAt: Date.now() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (_err) {
      // Ignore storage quota or private mode errors
    }
  }

  function sanitizeAnswers(rawAnswers) {
    const clean = {};
    if (!rawAnswers || typeof rawAnswers !== 'object') return clean;
    Object.keys(rawAnswers).forEach(k => {
      const qid = Number(k);
      const val = Number(rawAnswers[k]);
      if (QUESTION_BY_ID[qid] && Number.isInteger(val) && val >= 1 && val <= 5) {
        clean[qid] = val;
      }
    });
    return clean;
  }

  function refreshIntroResumeButtons() {
    const stored = loadStorage();
    const answers = sanitizeAnswers(stored && stored.answers);
    const answeredCount = Object.keys(answers).length;
    const hasSavedScores = stored && stored.savedScores && validateScoresMap(stored.savedScores);

    if (answeredCount > 0 && answeredCount < ALL_QUESTIONS.length) {
      el.resumeQuizBtn.textContent = `继续上次测评（已答 ${answeredCount}/30 题）`;
      el.resumeQuizBtn.classList.remove('hidden');
    } else {
      el.resumeQuizBtn.classList.add('hidden');
    }

    if (hasSavedScores) {
      el.viewSavedResultBtn.classList.remove('hidden');
    } else {
      el.viewSavedResultBtn.classList.add('hidden');
    }
  }

  function validateScoresMap(scores) {
    if (!scores || typeof scores !== 'object') return false;
    return RADAR_ORDER.every(id => {
      const v = scores[id];
      return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
    });
  }

  function encodeScoresToHash(scores) {
    const nums = RADAR_ORDER.map(id => {
      const v = Math.max(0, Math.min(100, Math.round(scores[id])));
      return v.toString(36).padStart(2, '0');
    });
    return `#r=${nums.join('')}`;
  }

  function decodeScoresFromHash(hashStr) {
    if (!hashStr || !hashStr.startsWith('#r=')) return null;
    const payload = hashStr.slice(3).trim();
    // 14 dimensions * 2 base36 chars = 28 chars
    if (!/^[0-9a-z]{28}$/i.test(payload)) return null;
    const scores = {};
    for (let i = 0; i < RADAR_ORDER.length; i++) {
      const chunk = payload.slice(i * 2, i * 2 + 2);
      const val = parseInt(chunk, 36);
      if (!Number.isInteger(val) || val < 0 || val > 100) return null;
      scores[RADAR_ORDER[i]] = val;
    }
    return scores;
  }

  function clearShareHash() {
    if (window.location.hash && window.location.hash.startsWith('#r=')) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (_err) {
        window.location.hash = '';
      }
    }
  }

  function switchView(name) {
    el.viewIntro.classList.add('hidden');
    el.viewQuiz.classList.add('hidden');
    el.viewResult.classList.add('hidden');
    if (name === 'intro') {
      refreshIntroResumeButtons();
      el.viewIntro.classList.remove('hidden');
    }
    if (name === 'quiz') el.viewQuiz.classList.remove('hidden');
    if (name === 'result') el.viewResult.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz(resume = false) {
    clearTimeout(state.autoAdvanceTimer);
    clearShareHash();
    state.reportMode = 'self';

    if (resume) {
      const stored = loadStorage();
      const restoredAnswers = sanitizeAnswers(stored && stored.answers);
      state.answers = restoredAnswers;
      const storedIdx = Number(stored && stored.currentIndex);
      const firstUnansweredIdx = state.questions.findIndex(q => !restoredAnswers[q.id]);
      if (Number.isInteger(storedIdx) && storedIdx >= 0 && storedIdx < state.questions.length) {
        state.currentIndex = storedIdx;
      } else {
        state.currentIndex = firstUnansweredIdx >= 0 ? firstUnansweredIdx : 0;
      }
    } else {
      state.answers = {};
      state.currentIndex = 0;
      saveStorage({ answers: {}, currentIndex: 0, lastView: 'quiz' });
    }

    renderQuestion();
    switchView('quiz');
  }

  function renderQuestion() {
    const total = state.questions.length;
    const idx = state.currentIndex;
    const q = state.questions[idx];
    const currentAnswer = state.answers[q.id];

    const numStr = String(idx + 1).padStart(2, '0');
    const totStr = String(total).padStart(2, '0');
    const pct = Math.round(((idx + 1) / total) * 100);

    el.quizCounter.textContent = `${numStr} / ${totStr}`;
    el.quizPercent.textContent = `${pct}%`;
    el.quizProgressBar.style.width = `${pct}%`;
    el.questionText.textContent = q.text;

    el.optionsContainer.innerHTML = '';
    LIKERT_OPTIONS.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSel = currentAnswer === opt.value;
      btn.className = `option-btn w-full rounded-xl px-4 py-3.5 border text-left flex items-center justify-between gap-3 ${
        isSel ? 'selected' : 'border-[#e7e3dc] bg-white text-[#252930]'
      }`;
      btn.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
            isSel ? 'bg-white text-[#3e566e]' : 'bg-[#f5f3ef] text-[#5c626b]'
          }">${opt.value}</span>
          <span class="text-sm sm:text-[15px] font-medium">${opt.label}</span>
        </div>
        <span class="text-[11px] sm:text-xs ${isSel ? 'text-[#d3dde7]' : 'text-[#9a9690]'}">${opt.hint}</span>
      `;
      btn.addEventListener('click', () => handleSelectOption(q.id, opt.value));
      el.optionsContainer.appendChild(btn);
    });

    el.prevQuestionBtn.disabled = idx === 0;
    el.nextQuestionBtn.disabled = !currentAnswer;
    el.nextQuestionBtn.textContent = idx === total - 1 ? '查看报告 →' : '下一题 →';
  }

  function handleSelectOption(questionId, value) {
    clearTimeout(state.autoAdvanceTimer);
    state.answers[questionId] = value;
    saveStorage({ answers: state.answers, currentIndex: state.currentIndex, lastView: 'quiz' });
    renderQuestion();
    state.autoAdvanceTimer = setTimeout(() => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        saveStorage({ currentIndex: state.currentIndex });
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 190);
  }

  const EPIGRAM_MATRIX = {
    sloth: {
      virtue: '你总是很清醒，却往往在真正迈出那一步前悄悄停住。',
      balanced: '你总是很清醒，却往往无力改变。',
      sin: '你把所有道理都看透了，却还是宁愿把明天交给运气。'
    },
    pride: {
      virtue: '你习惯把体面留给世界，却始终学不会在最亲近的人面前示弱。',
      balanced: '你看穿了大多数人的平庸，却偶尔也被自己的高标准困在原地。',
      sin: '你从不肯轻易低头，即使心里早已知道那只是一场无谓的僵持。'
    },
    envy: {
      virtue: '你真心替别人鼓过掌，却还是会在安静下来时反复丈量自己的落差。',
      balanced: '你明明知道不必和任何人赛跑，目光却总忍不住停在更亮的地方。',
      sin: '你比谁都清楚比较只会带来消耗，却依然放不下那一点隐秘的不甘。'
    },
    wrath: {
      virtue: '你替所有人守住了体面与克制，却总在深夜替自己咽下没发出来的火。',
      balanced: '你总在忍无可忍的边缘才露出锋芒，事后却又比谁都先替别人找借口。',
      sin: '你厌恶一切虚伪与敷衍，却也常在话说出口的那一刻，替锋芒买单。'
    },
    greed: {
      virtue: '你以为自己只是在攒够安全感，却在不知不觉间连松一口气都成了奢侈。',
      balanced: '你总说“再多一点就够了”，却从没真正停下来确认自己已经拥有了什么。',
      sin: '你很清楚欲望没有尽头，却还是忍不住想把每一次机会都攥进手心。'
    },
    gluttony: {
      virtue: '你平时把自己管得太紧，才不得不用偶尔的放纵来证明自己还活着。',
      balanced: '你明明知道放纵之后只剩空虚，却还是抵挡不住那一刻触手可及的安慰。',
      sin: '你太懂得如何即刻取悦自己，却往往在热闹散去后才想起克制。'
    },
    lust: {
      virtue: '你比谁都守得住底线，却也比谁都在心里反复演练过失控的瞬间。',
      balanced: '你总能一眼看穿心动的保质期，却还是愿意为了那一点炽热飞蛾扑火。',
      sin: '你明知热烈往往伴随着风险，却依然不肯用平淡去交换安稳。'
    }
  };

  function computeResultFromScores(scores) {
    const sortedSins = SIN_IDS.slice().sort((a, b) => scores[b] - scores[a]);
    const sortedVirtues = VIRTUE_IDS.slice().sort((a, b) => scores[b] - scores[a]);

    const maxSinScore = scores[sortedSins[0]];
    const maxVirtueScore = scores[sortedVirtues[0]];
    const topSinIds = sortedSins.filter(id => scores[id] === maxSinScore);
    const topVirtueIds = sortedVirtues.filter(id => scores[id] === maxVirtueScore);

    const sinRawAvg = SIN_IDS.reduce((acc, id) => acc + scores[id], 0) / SIN_IDS.length;
    const virtueRawAvg = VIRTUE_IDS.reduce((acc, id) => acc + scores[id], 0) / VIRTUE_IDS.length;
    const sinTop2Avg = (scores[sortedSins[0]] + scores[sortedSins[1]]) / 2;
    const virtueTop2Avg = (scores[sortedVirtues[0]] + scores[sortedVirtues[1]]) / 2;

    // Composite realm index: 70% 7-dim mean + 30% Top-2 peak mean
    const sinAvg = Number((0.7 * sinRawAvg + 0.3 * sinTop2Avg).toFixed(1));
    const virtueAvg = Number((0.7 * virtueRawAvg + 0.3 * virtueTop2Avg).toFixed(1));
    const diff = Number((virtueAvg - sinAvg).toFixed(1));
    const topSinId = topSinIds[0];
    const topVirtueId = topVirtueIds[0];

    const sinName = DIMENSIONS[topSinId].name;
    const virtueName = DIMENSIONS[topVirtueId].name;

    const archetype = {
      badge: '',
      badgeClass: '',
      title: '',
      subtitle: '',
      epigram: '',
      balanceTag: '',
      balanceClass: '',
      synthesis: ''
    };

    const epigramTier = diff >= 5 ? 'virtue' : diff <= -5 ? 'sin' : 'balanced';
    const sinEpigrams = EPIGRAM_MATRIX[topSinId] || EPIGRAM_MATRIX.sloth;
    archetype.epigram = sinEpigrams[epigramTier];

    if (diff >= 15) {
      archetype.badge = '守序克制阵营';
      archetype.badgeClass = 'bg-[#f2f5f8] text-[#3e566e] border-[#cfd9e2]';
      archetype.title = `以「${virtueName}」为盾的理想主义者`;
      archetype.subtitle = `你的美德指数显著高于罪性（差值 +${diff}），内在秩序感与善意占主导；偶尔冒头的「${sinName}」只是你保留人间烟火气的出口。`;
      archetype.balanceTag = '美德显著占优';
      archetype.balanceClass = 'bg-[#f2f5f8] text-[#3e566e] border-[#cfd9e2]';
      archetype.synthesis = `你习惯用「${virtueName}」来约束自我、维系关系，这让你在他人眼中极其可靠。但也别对自己太过苛刻——你的「${sinName}」倾向其实在提醒你：适当满足个人渴望、拒绝过度懂事，反而能让你走得更轻松。`;
    } else if (diff >= 5) {
      archetype.badge = '微光克制阵营';
      archetype.badgeClass = 'bg-[#f2f5f8] text-[#3e566e] border-[#cfd9e2]';
      archetype.title = `温柔清醒的「${virtueName}」践行者`;
      archetype.subtitle = `美德略占上风（差值 +${diff}）。你既有真实的人性欲望，又具备收放自如的克制力，在「${virtueName}」与「${sinName}」之间拿捏得恰到好处。`;
      archetype.balanceTag = '偏向美德';
      archetype.balanceClass = 'bg-[#f2f5f8] text-[#3e566e] border-[#cfd9e2]';
      archetype.synthesis = `这是一个很舒服的人格状态：你的「${virtueName}」帮你稳住大局，而「${sinName}」保留了你的锋芒与生命力。继续保持这份清醒的自我觉察，把欲望转化成创造力，把善意留给值得的人。`;
    } else if (diff > -5) {
      archetype.badge = '光暗中立阵营';
      archetype.badgeClass = 'bg-[#f5f3ef] text-[#5c626b] border-[#ded9d0]';
      archetype.title = `光暗交织的「${sinName} × ${virtueName}」双面体`;
      archetype.subtitle = `你的美德与罪性几乎平分秋色（差值 ${diff >= 0 ? '+' + diff : diff}），既能讲原则守边界，也能在关键时刻遵从本能欲望，极具层次感。`;
      archetype.balanceTag = '光暗均衡';
      archetype.balanceClass = 'bg-white text-[#5c626b] border-[#ded9d0]';
      archetype.synthesis = `你身上最鲜明的张力来自「${sinName}」与「${virtueName}」的并存：两者相互牵制，既不会让你沦为失控的享乐主义，也不会让你变得古板乏味。根据场景主动切换开关，是你的核心优势。`;
    } else if (diff > -15) {
      archetype.badge = '直觉本能阵营';
      archetype.badgeClass = 'bg-[#faf5f2] text-[#9a5b47] border-[#e7d5ce]';
      archetype.title = `率性不羁的「${sinName}」探索者`;
      archetype.subtitle = `你的罪性倾向略高于美德（差值 ${diff}），更忠于直觉、情绪与自我感受，不被世俗规训轻易束缚，但底色里依然藏着「${virtueName}」的底线。`;
      archetype.balanceTag = '偏向罪性';
      archetype.balanceClass = 'bg-[#faf5f2] text-[#9a5b47] border-[#e7d5ce]';
      archetype.synthesis = `你活得真实、不爱委屈自己，「${sinName}」赋予了你鲜明的个性和行动力。当冲动或消耗感出现时，不妨调用你最擅长的「${virtueName}」作为锚点，既享受自由，也守住长期利益。`;
    } else {
      archetype.badge = '炽烈本能阵营';
      archetype.badgeClass = 'bg-[#faf5f2] text-[#9a5b47] border-[#e7d5ce]';
      archetype.title = `极致忠于本能的「${sinName}」主宰`;
      archetype.subtitle = `你的本能欲望能量极高（差值 ${diff}），拒绝伪装与讨好，敢于直面内心最真实的渴望；而「${virtueName}」是你留给珍视之人的隐秘克制。`;
      archetype.balanceTag = '罪性显著占优';
      archetype.balanceClass = 'bg-[#faf5f2] text-[#9a5b47] border-[#e7d5ce]';
      archetype.synthesis = `高罪性分值往往对应极强的生命能量与自我意识——你不甘平庸，也不愿压抑天性。试着把「${sinName}」的爆发力导向热爱的事业或创作，并用「${virtueName}」做关键时刻的缓冲垫。`;
    }

    return {
      scores,
      sinAvg,
      virtueAvg,
      diff,
      topSinId,
      topVirtueId,
      topSinIds,
      topVirtueIds,
      archetype
    };
  }

  function finishQuiz() {
    const buckets = {};
    Object.keys(DIMENSIONS).forEach(id => {
      buckets[id] = { weightedSum: 0, totalWeight: 0 };
    });

    state.questions.forEach(q => {
      const val = state.answers[q.id] || 3;
      const norm = (val - 1) / 4; // 0..1 full scale
      q.weights.forEach(({ dim, w, dir }) => {
        const effectiveNorm = dir === -1 ? (1 - norm) : norm;
        buckets[dim].weightedSum += effectiveNorm * w;
        buckets[dim].totalWeight += w;
      });
    });

    const scores = {};
    Object.keys(buckets).forEach(id => {
      const { weightedSum, totalWeight } = buckets[id];
      scores[id] = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 50;
    });

    state.reportMode = 'self';
    state.lastResult = computeResultFromScores(scores);
    state.selectedDimId = state.lastResult.topSinId;
    saveStorage({
      answers: state.answers,
      currentIndex: state.questions.length - 1,
      savedScores: scores,
      lastView: 'result'
    });
    clearShareHash();
    renderResult();
    switchView('result');
  }

  function showDemoReport() {
    clearShareHash();
    state.reportMode = 'demo';
    const sampleScores = {
      lust: 70, envy: 50, wrath: 60, sloth: 90, greed: 70, gluttony: 80, pride: 60,
      chastity: 70, temperance: 60, generosity: 80, diligence: 60, patience: 80, kindness: 90, humility: 70
    };
    state.lastResult = computeResultFromScores(sampleScores);
    state.selectedDimId = state.lastResult.topVirtueId;
    renderResult();
    switchView('result');
  }

  function showSharedReport(scores) {
    state.reportMode = 'shared';
    state.lastResult = computeResultFromScores(scores);
    state.selectedDimId = state.lastResult.topSinId;
    renderResult();
    switchView('result');
  }

  function formatTopTieNames(ids) {
    return ids.map(id => DIMENSIONS[id].name).join(' / ');
  }

  function formatTieTag(ids) {
    if (ids.length <= 1) return DIMENSIONS[ids[0]].tag;
    const others = ids.slice(1).map(id => `「${DIMENSIONS[id].name}」`).join('、');
    return `${DIMENSIONS[ids[0]].tag} · 与${others}并列第一`;
  }

  function renderResult() {
    const res = state.lastResult;
    if (!res) return;

    if (state.reportMode === 'demo') {
      el.contextBanner.classList.remove('hidden');
      el.contextBannerText.textContent = '当前为示例报告，点击右侧可完成 30 题测试生成你的专属结果。';
    } else if (state.reportMode === 'shared') {
      el.contextBanner.classList.remove('hidden');
      el.contextBannerText.textContent = '当前正在查看好友分享的测评结果，点击右侧生成你的专属报告。';
    } else {
      el.contextBanner.classList.add('hidden');
    }

    el.resultBadge.textContent = res.archetype.badge;
    el.resultBadge.className = `inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium border ${res.archetype.badgeClass}`;
    el.archetypeTitle.textContent = res.archetype.title;
    el.archetypeSubtitle.textContent = res.archetype.subtitle;
    el.archetypeEpigram.textContent = `「${res.archetype.epigram}」`;

    const topSin = DIMENSIONS[res.topSinId];
    el.topSinName.textContent = formatTopTieNames(res.topSinIds);
    el.topSinScore.textContent = `${res.scores[res.topSinId]}%`;
    el.topSinTag.textContent = formatTieTag(res.topSinIds);

    const topVirtue = DIMENSIONS[res.topVirtueId];
    el.topVirtueName.textContent = formatTopTieNames(res.topVirtueIds);
    el.topVirtueScore.textContent = `${res.scores[res.topVirtueId]}%`;
    el.topVirtueTag.textContent = formatTieTag(res.topVirtueIds);

    const diffSign = res.diff > 0 ? '+' : '';
    el.diffValue.textContent = `${diffSign}${res.diff}`;
    el.diffValue.className = `text-2xl font-bold tabular-nums ${
      res.diff >= 5 ? 'text-[#3e566e]' : res.diff <= -5 ? 'text-[#9a5b47]' : 'text-[#252930]'
    }`;
    el.balanceLabel.textContent = res.archetype.balanceTag;
    el.balanceLabel.className = `text-[10px] font-medium px-2 py-0.5 rounded-full border ${res.archetype.balanceClass}`;
    el.avgSummary.textContent = `美德指数 ${res.virtueAvg} − 罪性指数 ${res.sinAvg}`;

    const totalAvg = res.sinAvg + res.virtueAvg;
    const sinPct = totalAvg > 0 ? ((res.sinAvg / totalAvg) * 100).toFixed(1) : '50.0';
    const virtuePct = (100 - Number(sinPct)).toFixed(1);
    el.sinAvgText.textContent = res.sinAvg;
    el.virtueAvgText.textContent = res.virtueAvg;
    el.sinRatioBar.style.width = `${sinPct}%`;
    el.virtueRatioBar.style.width = `${virtuePct}%`;

    el.detailSinTitle.textContent = `${formatTopTieNames(res.topSinIds)}（${res.scores[res.topSinId]}%）`;
    el.detailSinDesc.textContent = topSin.desc;
    el.detailVirtueTitle.textContent = `${formatTopTieNames(res.topVirtueIds)}（${res.scores[res.topVirtueId]}%）`;
    el.detailVirtueDesc.textContent = topVirtue.desc;
    el.detailSynthesis.textContent = res.archetype.synthesis;

    renderRadarChart(res.scores);
    renderDimensionInspector(state.selectedDimId || res.topSinId);
    renderDimensionBars(res.scores);
  }

  // Subtle warm-terracotta (left) vs cool-slate (right) background wash & divider
  const dualRealmPlugin = {
    id: 'dualRealmPlugin',
    beforeDatasetsDraw(chart) {
      const { ctx, scales } = chart;
      const r = scales.r;
      if (!r) return;
      const cx = r.xCenter;
      const cy = r.yCenter;
      const radius = r.drawingArea;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, Math.PI / 2, (Math.PI * 3) / 2, false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(154, 91, 71, 0.045)';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, -Math.PI / 2, Math.PI / 2, false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(62, 86, 110, 0.045)';
      ctx.fill();

      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(cx, cy - radius - 8);
      ctx.lineTo(cx, cy + radius + 8);
      ctx.strokeStyle = '#cbc5bc';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  };

  function buildRadarConfig(scores, opts = {}) {
    const isExport = Boolean(opts.exportMode);
    const labelFontSize = isExport ? 16 : (window.innerWidth < 460 ? 10 : 12);
    const labels = RADAR_ORDER.map(id => `${DIMENSIONS[id].name} ${scores[id]}`);
    const dataValues = RADAR_ORDER.map(id => scores[id]);
    const pointBg = RADAR_ORDER.map(id =>
      DIMENSIONS[id].side === 'sin' ? '#9a5b47' : '#3e566e'
    );
    const labelColors = RADAR_ORDER.map(id =>
      DIMENSIONS[id].side === 'sin' ? '#824938' : '#32485d'
    );

    return {
      type: 'radar',
      plugins: [dualRealmPlugin],
      data: {
        labels,
        datasets: [
          {
            label: '倾向得分',
            data: dataValues,
            fill: true,
            backgroundColor(context) {
              const chart = context.chart;
              const { ctx: c, chartArea } = chart;
              if (!chartArea) return 'rgba(62, 86, 110, 0.14)';
              const grad = c.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
              grad.addColorStop(0, 'rgba(154, 91, 71, 0.2)');
              grad.addColorStop(0.5, 'rgba(110, 108, 104, 0.08)');
              grad.addColorStop(1, 'rgba(62, 86, 110, 0.2)');
              return grad;
            },
            borderColor(context) {
              const chart = context.chart;
              const { ctx: c, chartArea } = chart;
              if (!chartArea) return '#5c626b';
              const grad = c.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
              grad.addColorStop(0, '#9a5b47');
              grad.addColorStop(0.5, '#73767a');
              grad.addColorStop(1, '#3e566e');
              return grad;
            },
            borderWidth: isExport ? 2.4 : 1.9,
            pointBackgroundColor: pointBg,
            pointBorderColor: '#ffffff',
            pointBorderWidth: isExport ? 2.2 : 1.8,
            pointRadius: isExport ? 5 : 3.8,
            pointHoverRadius: 6
          }
        ]
      },
      options: {
        responsive: !isExport,
        maintainAspectRatio: !isExport,
        devicePixelRatio: isExport ? 2 : undefined,
        animation: isExport ? false : { duration: 550 },
        onClick: isExport ? undefined : (_evt, elements) => {
          if (elements && elements.length > 0) {
            const dimId = RADAR_ORDER[elements[0].index];
            state.selectedDimId = dimId;
            renderDimensionInspector(dimId);
            renderDimensionBars(state.lastResult.scores);
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: isExport ? { enabled: false } : {
            backgroundColor: '#2c3846',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            padding: 10,
            callbacks: {
              title(items) {
                const id = RADAR_ORDER[items[0].dataIndex];
                const d = DIMENSIONS[id];
                return `${d.name}（${d.side === 'sin' ? '七宗罪' : '七美德'}）`;
              },
              label(item) {
                return ` 倾向指数：${item.raw}%`;
              }
            }
          }
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            startAngle: 360 / 28,
            ticks: {
              stepSize: 25,
              display: false
            },
            grid: {
              color: '#ece8e1',
              circular: true
            },
            angleLines: {
              color: '#ece8e1'
            },
            pointLabels: {
              color: labelColors,
              font: {
                size: labelFontSize,
                weight: '600',
                family: 'Inter, PingFang SC, Microsoft YaHei, sans-serif'
              },
              padding: isExport ? 12 : 8
            }
          }
        }
      }
    };
  }

  function renderRadarChart(scores) {
    if (state.radarChart) {
      state.radarChart.destroy();
      state.radarChart = null;
    }

    if (typeof window.Chart === 'undefined') {
      el.radarFallback.classList.remove('hidden');
      return;
    }
    el.radarFallback.classList.add('hidden');

    const ctx = el.radarCanvas.getContext('2d');
    state.radarChart = new window.Chart(ctx, buildRadarConfig(scores, { exportMode: false }));
  }

  function renderDimensionInspector(dimId) {
    const d = DIMENSIONS[dimId];
    const score = state.lastResult.scores[dimId];
    const isSin = d.side === 'sin';
    el.inspectorName.textContent = d.name;
    el.inspectorSide.textContent = isSin ? '七宗罪' : '七美德';
    el.inspectorSide.className = isSin
      ? 'text-[11px] px-2 py-0.5 rounded-full font-medium bg-[#faf5f2] text-[#9a5b47] border border-[#e7d5ce]'
      : 'text-[11px] px-2 py-0.5 rounded-full font-medium bg-[#f2f5f8] text-[#3e566e] border border-[#cfd9e2]';
    el.inspectorScore.textContent = `${score}%`;
    el.inspectorScore.className = `text-xs font-bold tabular-nums ${isSin ? 'text-[#9a5b47]' : 'text-[#3e566e]'}`;
    el.inspectorDesc.textContent = d.desc;
  }

  function createBarItem(id, score) {
    const d = DIMENSIONS[id];
    const isSin = d.side === 'sin';
    const isSelected = state.selectedDimId === id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `w-full text-left p-2.5 rounded-xl border transition ${
      isSelected
        ? (isSin ? 'bg-[#faf5f2] border-[#9a5b47]' : 'bg-[#f2f5f8] border-[#3e566e]')
        : 'bg-white border-[#eae6df] hover:border-[#c8c2b8]'
    }`;
    btn.innerHTML = `
      <div class="flex items-center justify-between text-xs mb-1.5">
        <span class="font-semibold text-[#252930]">${d.name} <span class="text-[10px] font-normal text-[#8e949c] ml-1">${d.tag}</span></span>
        <span class="font-semibold tabular-nums ${isSin ? 'text-[#9a5b47]' : 'text-[#3e566e]'}">${score}%</span>
      </div>
      <div class="w-full h-1.5 rounded-full bg-[#ece8e1] overflow-hidden">
        <div class="h-full rounded-full ${isSin ? 'bg-[#9a5b47]' : 'bg-[#3e566e]'}" style="width: ${score}%"></div>
      </div>
    `;
    btn.addEventListener('click', () => {
      state.selectedDimId = id;
      renderDimensionInspector(id);
      renderDimensionBars(state.lastResult.scores);
    });
    return btn;
  }

  function renderDimensionBars(scores) {
    el.dimensionBarsContainer.innerHTML = '';

    if (state.sortMode === 'paired') {
      el.dimensionBarsContainer.className = 'grid grid-cols-1 sm:grid-cols-2 gap-4';

      const sinCol = document.createElement('div');
      sinCol.className = 'space-y-2';
      sinCol.innerHTML = '<div class="text-xs font-semibold text-[#9a5b47] px-1 mb-1">左侧 · 七宗罪</div>';
      SIN_IDS.slice().sort((a, b) => scores[b] - scores[a]).forEach(id => {
        sinCol.appendChild(createBarItem(id, scores[id]));
      });

      const virtueCol = document.createElement('div');
      virtueCol.className = 'space-y-2';
      virtueCol.innerHTML = '<div class="text-xs font-semibold text-[#3e566e] px-1 mb-1">右侧 · 七美德</div>';
      VIRTUE_IDS.slice().sort((a, b) => scores[b] - scores[a]).forEach(id => {
        virtueCol.appendChild(createBarItem(id, scores[id]));
      });

      el.dimensionBarsContainer.appendChild(sinCol);
      el.dimensionBarsContainer.appendChild(virtueCol);
    } else {
      el.dimensionBarsContainer.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2.5';
      const allSorted = Object.keys(DIMENSIONS).sort((a, b) => scores[b] - scores[a]);
      allSorted.forEach(id => {
        el.dimensionBarsContainer.appendChild(createBarItem(id, scores[id]));
      });
    }
  }

  function setSortMode(mode) {
    state.sortMode = mode;
    const isPaired = mode === 'paired';
    el.sortPairedBtn.className = isPaired
      ? 'px-3 py-1 rounded-full bg-[#2c3846] text-white font-medium transition'
      : 'px-3 py-1 rounded-full text-[#5c626b] hover:text-[#252930] transition';
    el.sortRankBtn.className = !isPaired
      ? 'px-3 py-1 rounded-full bg-[#2c3846] text-white font-medium transition'
      : 'px-3 py-1 rounded-full text-[#5c626b] hover:text-[#252930] transition';
    if (state.lastResult) renderDimensionBars(state.lastResult.scores);
  }

  function copyToClipboard(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(okMsg))
        .catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg);
    } catch (_err) {
      showToast('复制失败，请手动截图分享');
    }
    document.body.removeChild(ta);
  }

  function buildShareUrl(scores) {
    const base = window.location.href.split('#')[0];
    return `${base}${encodeScoresToHash(scores)}`;
  }

  function copyShareLink() {
    const res = state.lastResult;
    if (!res) return;
    const url = buildShareUrl(res.scores);
    copyToClipboard(url, '专属结果链接已复制到剪贴板');
  }

  function copySummaryText() {
    const res = state.lastResult;
    if (!res) return;
    const diffStr = res.diff > 0 ? `+${res.diff}` : `${res.diff}`;
    const shareUrl = buildShareUrl(res.scores);
    const text = [
      '【七宗罪 VS 七美德 · 14维测试结果】',
      `· 人格阵营：${res.archetype.badge} · ${res.archetype.title}`,
      `· 灵魂判词：「${res.archetype.epigram}」`,
      `· 七宗罪之首：${formatTopTieNames(res.topSinIds)}（${res.scores[res.topSinId]}%）`,
      `· 七美德之首：${formatTopTieNames(res.topVirtueIds)}（${res.scores[res.topVirtueId]}%）`,
      `· 美德—罪性差值：${diffStr}（美德指数 ${res.virtueAvg} vs 罪性指数 ${res.sinAvg}）`,
      `· 查看我的14维雷达图：${shareUrl}`
    ].join('\n');

    copyToClipboard(text, '文字战报与链接已复制到剪贴板');
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const radius = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  const NO_LINE_START_PUNCT = new Set(['，', '。', '、', '！', '？', '：', '；', '）', '」', '』', '》', '”', '’', '.', ',', '!', '?', ':', ';']);

  function wrapChineseText(ctx, text, maxWidth) {
    const lines = [];
    let current = '';
    for (const ch of text) {
      if (ch === '\n') {
        lines.push(current);
        current = '';
        continue;
      }
      const next = current + ch;
      if (ctx.measureText(next).width > maxWidth && current.length > 0) {
        if (NO_LINE_START_PUNCT.has(ch)) {
          lines.push(next);
          current = '';
        } else {
          lines.push(current);
          current = ch;
        }
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function renderOffscreenRadar(scores) {
    if (typeof window.Chart === 'undefined') return null;
    const offCanvas = document.createElement('canvas');
    offCanvas.width = 640;
    offCanvas.height = 640;
    const offCtx = offCanvas.getContext('2d');
    const chart = new window.Chart(offCtx, buildRadarConfig(scores, { exportMode: true }));
    chart.draw();
    return { canvas: offCanvas, destroy: () => chart.destroy() };
  }

  function downloadResultCard() {
    const res = state.lastResult;
    if (!res) return;

    const w = 900;
    const measureCanvas = document.createElement('canvas');
    const measureCtx = measureCanvas.getContext('2d');
    measureCtx.font = '400 18px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    const descLines = wrapChineseText(measureCtx, res.archetype.synthesis, w - 188);

    const lineHeight = 31;
    const descBoxTop = 944;
    const descBoxHeight = Math.max(176, 98 + descLines.length * lineHeight);
    const footerY = descBoxTop + descBoxHeight + 36;
    const h = footerY + 56;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f5f3ef';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#e7e3dc';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 36, 36, w - 72, h - 72, 20);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8e949c';
    ctx.font = '600 19px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.fillText('七宗罪 VS 七美德 · 14维人格倾向报告', w / 2, 92);

    ctx.fillStyle = '#252930';
    ctx.font = '700 35px "Noto Serif SC", Songti SC, PingFang SC, serif';
    ctx.fillText(res.archetype.title, w / 2, 148);

    ctx.fillStyle = '#5c626b';
    ctx.font = '500 19px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.fillText(`${res.archetype.badge}  |  ${res.archetype.balanceTag}`, w / 2, 186);

    const epigramText = `「${res.archetype.epigram}」`;
    ctx.fillStyle = '#4a525d';
    ctx.font = '600 20px "Noto Serif SC", Songti SC, PingFang SC, serif';
    if (ctx.measureText(epigramText).width > w - 140) {
      ctx.font = '600 18px "Noto Serif SC", Songti SC, PingFang SC, serif';
    }
    ctx.fillText(epigramText, w / 2, 228);

    const sinLabel = formatTopTieNames(res.topSinIds);
    const virtueLabel = formatTopTieNames(res.topVirtueIds);
    const boxes = [
      { title: '七宗罪之首', val: `${sinLabel} ${res.scores[res.topSinId]}%`, bg: '#faf8f5', titleColor: '#9a5b47', valColor: '#252930', border: '#e7d5ce' },
      { title: '七美德之首', val: `${virtueLabel} ${res.scores[res.topVirtueId]}%`, bg: '#f7f9fb', titleColor: '#3e566e', valColor: '#252930', border: '#cfd9e2' },
      { title: '美德—罪性差值', val: `${res.diff > 0 ? '+' : ''}${res.diff}`, bg: '#f8f7f4', titleColor: '#5c626b', valColor: res.diff >= 5 ? '#3e566e' : res.diff <= -5 ? '#9a5b47' : '#252930', border: '#e7e3dc' }
    ];

    boxes.forEach((b, i) => {
      const bx = 66 + i * 264;
      const by = 258;
      const bw = 240;
      const bh = 108;
      ctx.fillStyle = b.bg;
      ctx.strokeStyle = b.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, bx, by, bw, bh, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = b.titleColor;
      ctx.font = '600 17px Inter, PingFang SC, Microsoft YaHei, sans-serif';
      ctx.fillText(b.title, bx + bw / 2, by + 36);

      ctx.fillStyle = b.valColor;
      const valFontSize = b.val.length > 9 ? 21 : 27;
      ctx.font = `700 ${valFontSize}px Inter, PingFang SC, Microsoft YaHei, sans-serif`;
      ctx.fillText(b.val, bx + bw / 2, by + 80);
    });

    const offscreen = renderOffscreenRadar(res.scores);
    if (offscreen) {
      try {
        ctx.drawImage(offscreen.canvas, (w - 536) / 2, 390, 536, 536);
      } finally {
        offscreen.destroy();
      }
    }

    ctx.fillStyle = '#faf9f6';
    ctx.strokeStyle = '#e7e3dc';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 66, descBoxTop, w - 132, descBoxHeight, 14);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#9a5b47';
    ctx.font = '700 19px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.fillText(`七宗罪指数：${res.sinAvg}`, 94, descBoxTop + 42);
    ctx.fillStyle = '#3e566e';
    ctx.fillText(`七美德指数：${res.virtueAvg}`, 300, descBoxTop + 42);

    ctx.fillStyle = '#4f545c';
    ctx.font = '400 18px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    descLines.forEach((lineText, idx) => {
      ctx.fillText(lineText, 94, descBoxTop + 86 + idx * lineHeight);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9a9690';
    ctx.font = '500 15px Inter, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.fillText('七宗罪 VS 七美德 · 30题娱乐向人格测试', w / 2, footerY);

    const dataUrl = canvas.toDataURL('image/png');
    el.cardPreviewImg.src = dataUrl;
    el.cardManualDownloadLink.href = dataUrl;
    el.cardModal.classList.remove('hidden');

    const link = document.createElement('a');
    link.download = '七宗罪VS七美德_测试报告.png';
    link.href = dataUrl;
    link.click();
    showToast('结果长图已生成，也可在弹窗内长按保存');
  }

  function closeCardModal() {
    el.cardModal.classList.add('hidden');
  }

  // Event bindings
  el.brandHomeBtn.addEventListener('click', () => {
    clearTimeout(state.autoAdvanceTimer);
    clearShareHash();
    switchView('intro');
  });

  el.demoResultBtn.addEventListener('click', showDemoReport);
  el.bannerStartOwnBtn.addEventListener('click', () => startQuiz(false));
  el.startQuizBtn.addEventListener('click', () => startQuiz(false));
  el.resumeQuizBtn.addEventListener('click', () => startQuiz(true));
  el.viewSavedResultBtn.addEventListener('click', () => {
    const stored = loadStorage();
    if (stored && validateScoresMap(stored.savedScores)) {
      clearShareHash();
      state.reportMode = 'self';
      state.lastResult = computeResultFromScores(stored.savedScores);
      state.selectedDimId = state.lastResult.topSinId;
      renderResult();
      switchView('result');
    }
  });

  el.prevQuestionBtn.addEventListener('click', () => {
    clearTimeout(state.autoAdvanceTimer);
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      saveStorage({ currentIndex: state.currentIndex });
      renderQuestion();
    }
  });

  el.nextQuestionBtn.addEventListener('click', () => {
    clearTimeout(state.autoAdvanceTimer);
    const q = state.questions[state.currentIndex];
    if (!q || !state.answers[q.id]) return;
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      saveStorage({ currentIndex: state.currentIndex });
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  el.downloadCardBtn.addEventListener('click', downloadResultCard);
  el.copyShareLinkBtn.addEventListener('click', copyShareLink);
  el.copySummaryBtn.addEventListener('click', copySummaryText);
  el.retakeBtn.addEventListener('click', () => {
    clearTimeout(state.autoAdvanceTimer);
    clearShareHash();
    switchView('intro');
  });

  el.closeCardModalBtn.addEventListener('click', closeCardModal);
  el.cardModal.addEventListener('click', (e) => {
    if (e.target === el.cardModal) closeCardModal();
  });

  el.sortPairedBtn.addEventListener('click', () => setSortMode('paired'));
  el.sortRankBtn.addEventListener('click', () => setSortMode('rank'));

  document.addEventListener('keydown', (e) => {
    if (!el.cardModal.classList.contains('hidden') && e.key === 'Escape') {
      closeCardModal();
      return;
    }
    if (el.viewQuiz.classList.contains('hidden')) return;
    if (e.key >= '1' && e.key <= '5') {
      const q = state.questions[state.currentIndex];
      if (q) handleSelectOption(q.id, Number(e.key));
    } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
      if (state.currentIndex > 0) {
        clearTimeout(state.autoAdvanceTimer);
        state.currentIndex -= 1;
        saveStorage({ currentIndex: state.currentIndex });
        renderQuestion();
      }
    } else if (e.key === 'ArrowRight') {
      const q = state.questions[state.currentIndex];
      if (q && state.answers[q.id]) {
        clearTimeout(state.autoAdvanceTimer);
        if (state.currentIndex < state.questions.length - 1) {
          state.currentIndex += 1;
          saveStorage({ currentIndex: state.currentIndex });
          renderQuestion();
        } else {
          finishQuiz();
        }
      }
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.radarChart && state.radarChart.options && state.radarChart.options.scales && state.radarChart.options.scales.r) {
        const nextSize = window.innerWidth < 460 ? 10 : 12;
        if (state.radarChart.options.scales.r.pointLabels.font.size !== nextSize) {
          state.radarChart.options.scales.r.pointLabels.font.size = nextSize;
          state.radarChart.update('none');
        }
      }
    }, 200);
  });

  window.addEventListener('hashchange', () => {
    const sharedScores = decodeScoresFromHash(window.location.hash);
    if (sharedScores) {
      showSharedReport(sharedScores);
    }
  });

  function init() {
    const sharedScores = decodeScoresFromHash(window.location.hash);
    if (sharedScores) {
      showSharedReport(sharedScores);
      return;
    }

    const stored = loadStorage();
    if (stored && stored.lastView === 'result' && validateScoresMap(stored.savedScores)) {
      state.reportMode = 'self';
      state.lastResult = computeResultFromScores(stored.savedScores);
      state.selectedDimId = state.lastResult.topSinId;
      renderResult();
      switchView('result');
      return;
    }

    refreshIntroResumeButtons();
  }

  init();
})();
