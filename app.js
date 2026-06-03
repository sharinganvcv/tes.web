// ============================================================
// APP.JS — Main Application Logic
// SehatKita - Platform Edukasi Kesehatan Interaktif
// ============================================================

// ===========================
// APPLICATION STATE
// ===========================
const state = {
  currentCategory: null,
  questions: [],
  currentQuestionIndex: 0,
  correctAnswersCount: 0,
  answersHistory: [],
  timerInterval: null,
  timeLeft: 20,
  liveScore: 0,
  currentTipIndex: 0
};

const defaultStats = {
  highScore: 0,
  totalQuizzes: 0,
  totalScoreSum: 0,
  categoryStats: {
    nutrition: { correct: 0, total: 0 },
    physical: { correct: 0, total: 0 },
    mental: { correct: 0, total: 0 },
    hygiene: { correct: 0, total: 0 }
  }
};

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupNavigation();
  setupHeroButtons();
  setupQuizMenu();
  setupQuizButtons();
  setupEncyclopedia();
  setupQAChat();
  renderDashboardStats();
  loadRandomTip();
  showScreen('landing-screen', 'nav-home');
}

// ===========================
// NAVIGATION / SCREEN SYSTEM
// ===========================
function setupNavigation() {
  // Desktop nav buttons
  document.querySelectorAll('.btn-nav[data-screen]').forEach(btn => {
    btn.addEventListener('click', () => {
      showScreen(btn.dataset.screen, btn.id);
    });
  });

  // Mobile nav buttons
  document.querySelectorAll('.btn-mobile-nav[data-screen]').forEach(btn => {
    btn.addEventListener('click', () => {
      const screenId = btn.dataset.screen;
      showScreen(screenId);
      closeMobileNav();
    });
  });

  // CTA in header
  const ctaBtn = document.getElementById('nav-cta');
  if (ctaBtn) ctaBtn.addEventListener('click', () => showScreen('quiz-menu-screen', 'nav-quiz'));

  // Logo
  const logo = document.getElementById('logo-btn');
  if (logo) logo.addEventListener('click', (e) => {
    e.preventDefault();
    showScreen('landing-screen', 'nav-home');
  });

  // Footer links
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showScreen(el.dataset.goto);
    });
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }
}

function showScreen(screenId, navId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  // Show target
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.btn-nav').forEach(btn => btn.classList.remove('active'));
  if (navId) {
    const navBtn = document.getElementById(navId);
    if (navBtn) navBtn.classList.add('active');
  } else {
    // Auto-detect which nav button
    const navMap = {
      'landing-screen': 'nav-home',
      'education-screen': 'nav-education',
      'quiz-menu-screen': 'nav-quiz',
      'quiz-screen': 'nav-quiz',
      'result-screen': 'nav-quiz',
      'qa-screen': 'nav-qa'
    };
    const mappedNav = navMap[screenId];
    if (mappedNav) {
      const navBtn = document.getElementById(mappedNav);
      if (navBtn) navBtn.classList.add('active');
    }
  }

  // Stop quiz timer when leaving quiz
  if (screenId !== 'quiz-screen') {
    clearInterval(state.timerInterval);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeMobileNav() {
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileNav) mobileNav.classList.remove('open');
}

// ===========================
// HERO BUTTONS
// ===========================
function setupHeroButtons() {
  const btnStartQuiz = document.getElementById('hero-start-quiz');
  const btnLearnMore = document.getElementById('hero-learn-more');
  const ctaQuizBtn = document.getElementById('cta-quiz-btn');

  if (btnStartQuiz) btnStartQuiz.addEventListener('click', () => showScreen('quiz-menu-screen', 'nav-quiz'));
  if (btnLearnMore) btnLearnMore.addEventListener('click', () => showScreen('education-screen', 'nav-education'));
  if (ctaQuizBtn) ctaQuizBtn.addEventListener('click', () => showScreen('quiz-menu-screen', 'nav-quiz'));

  // Topic cards on landing page
  document.querySelectorAll('.topic-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => showScreen(card.dataset.goto));
  });
}

// ===========================
// EDUCATION / ENCYCLOPEDIA
// ===========================
function setupEncyclopedia() {
  renderArticles();
  setupTipRefresh();

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', filterArticles);
  }

  document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterArticles();
    });
  });
}

function renderArticles() {
  const list = document.getElementById('articles-list');
  if (!list || typeof encyclopediaArticles === 'undefined') return;

  list.innerHTML = '';
  const catLabels = {
    nutrition: '🍎 Nutrisi & Diet',
    physical: '🏃 Aktivitas Fisik',
    mental: '🧘 Kesehatan Mental',
    hygiene: '🧼 Kebersihan'
  };

  encyclopediaArticles.forEach(art => {
    const card = document.createElement('div');
    card.className = `article-card glass-panel ${art.category}`;
    card.setAttribute('data-category-type', art.category);
    card.innerHTML = `
      <div class="article-meta">
        <span class="article-badge">${catLabels[art.category] || art.category}</span>
      </div>
      <h3 class="article-title">${art.title}</h3>
      <p class="article-body">${art.content}</p>
    `;
    list.appendChild(card);
  });
}

function filterArticles() {
  const query = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  const activeFilter = document.querySelector('.btn-filter.active');
  const targetCategory = activeFilter ? activeFilter.dataset.category : 'all';

  const cards = document.querySelectorAll('.article-card');
  let count = 0;

  cards.forEach(card => {
    const catType = card.dataset.categoryType;
    const title = card.querySelector('.article-title')?.textContent.toLowerCase() || '';
    const body = card.querySelector('.article-body')?.textContent.toLowerCase() || '';

    const catMatch = targetCategory === 'all' || catType === targetCategory;
    const textMatch = !query || title.includes(query) || body.includes(query);

    if (catMatch && textMatch) {
      card.style.display = '';
      count++;
    } else {
      card.style.display = 'none';
    }
  });

  const emptyEl = document.getElementById('articles-empty');
  if (emptyEl) emptyEl.style.display = count === 0 ? 'block' : 'none';
}

// Health Tip
function loadRandomTip() {
  const tipEl = document.getElementById('tip-text');
  if (tipEl && typeof healthTips !== 'undefined') {
    state.currentTipIndex = Math.floor(Math.random() * healthTips.length);
    tipEl.textContent = healthTips[state.currentTipIndex];
  }
}

function setupTipRefresh() {
  const btn = document.getElementById('btn-refresh-tip');
  if (btn) {
    btn.addEventListener('click', () => {
      const tipEl = document.getElementById('tip-text');
      if (tipEl && typeof healthTips !== 'undefined') {
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * healthTips.length);
        } while (newIndex === state.currentTipIndex && healthTips.length > 1);
        state.currentTipIndex = newIndex;
        tipEl.style.opacity = '0';
        setTimeout(() => {
          tipEl.textContent = healthTips[state.currentTipIndex];
          tipEl.style.opacity = '1';
        }, 200);
        tipEl.style.transition = 'opacity 0.2s';
      }
    });
  }
}

// ===========================
// QUIZ MENU
// ===========================
function setupQuizMenu() {
  document.querySelectorAll('.category-card[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      startQuiz(card.dataset.category);
    });
  });
}

// Stats Display
function getStats() {
  const raw = localStorage.getItem('sehatku_stats');
  if (!raw) return JSON.parse(JSON.stringify(defaultStats));
  try {
    const parsed = JSON.parse(raw);
    // Merge with defaults to handle missing keys
    return {
      ...defaultStats,
      ...parsed,
      categoryStats: { ...defaultStats.categoryStats, ...(parsed.categoryStats || {}) }
    };
  } catch { return JSON.parse(JSON.stringify(defaultStats)); }
}

function saveStats(stats) {
  localStorage.setItem('sehatku_stats', JSON.stringify(stats));
}

function renderDashboardStats() {
  const stats = getStats();
  const el = (id) => document.getElementById(id);

  if (el('stat-high-score')) el('stat-high-score').textContent = stats.highScore;
  if (el('stat-total-quizzes')) el('stat-total-quizzes').textContent = stats.totalQuizzes;

  const avg = stats.totalQuizzes > 0 ? Math.round(stats.totalScoreSum / stats.totalQuizzes) : 0;
  if (el('stat-avg-score')) el('stat-avg-score').textContent = `${avg}%`;

  // Find weakest category
  let weakest = '-';
  let minRatio = Infinity;
  const catNames = {
    nutrition: 'Nutrisi', physical: 'Fisik', mental: 'Mental', hygiene: 'Kebersihan'
  };
  for (const cat in stats.categoryStats) {
    const s = stats.categoryStats[cat];
    if (s.total > 0) {
      const ratio = s.correct / s.total;
      if (ratio < minRatio) { minRatio = ratio; weakest = catNames[cat]; }
    }
  }
  if (minRatio === 1 && weakest !== '-') weakest = 'Semua Bagus 🌟';
  if (el('stat-best-category')) el('stat-best-category').textContent = weakest;
}

// ===========================
// QUIZ PLAY
// ===========================
function startQuiz(category) {
  if (typeof quizQuestions === 'undefined') return;

  let pool;
  if (category === 'mixed') {
    // Mixed: random from all categories
    const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
    pool = shuffled.slice(0, 15);
  } else {
    const filtered = quizQuestions.filter(q => q.category === category);
    pool = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 5);
  }

  if (pool.length === 0) return;

  state.currentCategory = category;
  state.questions = pool;
  state.currentQuestionIndex = 0;
  state.correctAnswersCount = 0;
  state.answersHistory = [];
  state.liveScore = 0;

  // Update badge
  const badge = document.getElementById('quiz-category-badge');
  const badgeIcon = document.getElementById('quiz-category-icon');
  const badgeName = document.getElementById('quiz-category-name');

  const catDetails = {
    nutrition: { name: 'Nutrisi & Diet', icon: '🍎' },
    physical: { name: 'Aktivitas Fisik', icon: '🏃' },
    mental: { name: 'Kesehatan Mental', icon: '🧘' },
    hygiene: { name: 'Kebersihan', icon: '🧼' },
    mixed: { name: 'Campuran', icon: '⚡' }
  };

  if (badge) badge.className = `quiz-category-badge ${category}`;
  if (badgeIcon) badgeIcon.textContent = catDetails[category]?.icon || '❓';
  if (badgeName) badgeName.textContent = catDetails[category]?.name || category;

  showScreen('quiz-screen', 'nav-quiz');
  loadQuestion();
}

function loadQuestion() {
  const q = state.questions[state.currentQuestionIndex];
  const total = state.questions.length;
  const idx = state.currentQuestionIndex;

  // Progress
  const pct = (idx / total) * 100;
  const progressFill = document.getElementById('quiz-progress-fill');
  if (progressFill) progressFill.style.width = `${pct}%`;

  const progressLabel = document.getElementById('progress-label');
  if (progressLabel) progressLabel.textContent = `${idx + 1} / ${total}`;

  const qNumEl = document.getElementById('question-number-text');
  if (qNumEl) qNumEl.textContent = `Pertanyaan ${idx + 1} dari ${total}`;

  const qTextEl = document.getElementById('question-text');
  if (qTextEl) qTextEl.textContent = q.question;

  // Render options
  const container = document.getElementById('options-container');
  if (container) {
    container.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span>${opt}</span><span class="option-feedback-icon" id="opt-icon-${i}"></span>`;
      btn.addEventListener('click', () => handleAnswer(i));
      container.appendChild(btn);
    });
  }

  // Hide explanation, disable next
  const expPanel = document.getElementById('explanation-panel');
  if (expPanel) expPanel.classList.remove('active');

  const nextBtn = document.getElementById('btn-next-question');
  if (nextBtn) {
    nextBtn.disabled = true;
    nextBtn.textContent = 'Selanjutnya ➡️';
  }

  // Live score
  const liveScoreEl = document.getElementById('live-score');
  if (liveScoreEl) liveScoreEl.textContent = state.liveScore;

  startTimer();
}

function setupQuizButtons() {
  const nextBtn = document.getElementById('btn-next-question');
  if (nextBtn) nextBtn.addEventListener('click', nextQuestion);

  const quitBtn = document.getElementById('btn-quit-quiz');
  if (quitBtn) quitBtn.addEventListener('click', () => showScreen('quiz-menu-screen', 'nav-quiz'));

  const restartBtn = document.getElementById('btn-restart-quiz');
  if (restartBtn) restartBtn.addEventListener('click', () => startQuiz(state.currentCategory));

  const backToMenuBtn = document.getElementById('btn-back-to-menu');
  if (backToMenuBtn) backToMenuBtn.addEventListener('click', () => showScreen('quiz-menu-screen', 'nav-quiz'));

  const goHomeBtn = document.getElementById('btn-go-home');
  if (goHomeBtn) goHomeBtn.addEventListener('click', () => showScreen('landing-screen', 'nav-home'));
}

// Timer using SVG ring
function startTimer() {
  clearInterval(state.timerInterval);
  state.timeLeft = 20;

  const timerEl = document.getElementById('timer-seconds');
  const ringFill = document.getElementById('timer-ring-fill');
  const circumference = 100.5; // 2 * PI * 16

  if (timerEl) timerEl.textContent = state.timeLeft;
  if (ringFill) {
    ringFill.style.stroke = 'var(--primary)';
    ringFill.style.strokeDashoffset = '0';
  }

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    if (timerEl) timerEl.textContent = Math.max(0, state.timeLeft);

    // Update ring
    if (ringFill) {
      const pct = 1 - (state.timeLeft / 20);
      ringFill.style.strokeDashoffset = `${pct * circumference}`;
      if (state.timeLeft <= 5) ringFill.style.stroke = 'var(--incorrect)';
      else if (state.timeLeft <= 10) ringFill.style.stroke = 'var(--warning)';
    }

    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleAnswer(null); // timeout = wrong
    }
  }, 1000);
}

function handleAnswer(selectedIdx) {
  clearInterval(state.timerInterval);
  const q = state.questions[state.currentQuestionIndex];
  const correctIdx = q.answerIndex;
  const isCorrect = selectedIdx === correctIdx;

  // Disable all options
  const optBtns = document.querySelectorAll('.option-btn');
  optBtns.forEach(b => b.disabled = true);

  if (isCorrect) {
    state.correctAnswersCount++;
    state.liveScore += 20; // 20 pts per correct in 5-question quiz
    optBtns[correctIdx]?.classList.add('correct-answer');
    const iconEl = document.getElementById(`opt-icon-${correctIdx}`);
    if (iconEl) iconEl.textContent = '✔️';
  } else {
    if (selectedIdx !== null) {
      optBtns[selectedIdx]?.classList.add('selected-incorrect');
      const wrongIcon = document.getElementById(`opt-icon-${selectedIdx}`);
      if (wrongIcon) wrongIcon.textContent = '❌';
    }
    optBtns[correctIdx]?.classList.add('correct-answer');
    const rightIcon = document.getElementById(`opt-icon-${correctIdx}`);
    if (rightIcon) rightIcon.textContent = '✔️';
  }

  // Record history
  state.answersHistory.push({ category: q.category, correct: isCorrect });

  // Show explanation
  const expText = document.getElementById('explanation-text');
  if (expText) expText.textContent = q.explanation;
  const expPanel = document.getElementById('explanation-panel');
  if (expPanel) expPanel.classList.add('active');

  // Update live score display
  const liveScoreEl = document.getElementById('live-score');
  if (liveScoreEl) liveScoreEl.textContent = state.liveScore;

  // Enable next button
  const nextBtn = document.getElementById('btn-next-question');
  if (nextBtn) {
    nextBtn.disabled = false;
    const isLast = state.currentQuestionIndex === state.questions.length - 1;
    nextBtn.textContent = isLast ? '📊 Lihat Hasil' : 'Selanjutnya ➡️';
    if (isLast && document.getElementById('quiz-progress-fill')) {
      document.getElementById('quiz-progress-fill').style.width = '100%';
    }
  }
}

function nextQuestion() {
  state.currentQuestionIndex++;
  if (state.currentQuestionIndex < state.questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// ===========================
// RESULTS
// ===========================
function showResults() {
  const total = state.questions.length;
  const finalScore = Math.round((state.correctAnswersCount / total) * 100);

  // Update localStorage stats
  const stats = getStats();
  stats.totalQuizzes++;
  stats.totalScoreSum += finalScore;
  if (finalScore > stats.highScore) stats.highScore = finalScore;

  state.answersHistory.forEach(item => {
    if (!stats.categoryStats[item.category]) {
      stats.categoryStats[item.category] = { correct: 0, total: 0 };
    }
    stats.categoryStats[item.category].total++;
    if (item.correct) stats.categoryStats[item.category].correct++;
  });

  saveStats(stats);
  renderDashboardStats();

  // Animate SVG circle
  const circle = document.getElementById('score-fill-circle');
  if (circle) {
    circle.style.strokeDashoffset = '440';
    setTimeout(() => {
      circle.style.strokeDashoffset = `${440 - (440 * finalScore / 100)}`;
    }, 100);
  }

  // Count up score
  const scoreEl = document.getElementById('result-score');
  if (scoreEl) {
    let cur = 0;
    const interval = setInterval(() => {
      cur = Math.min(cur + 2, finalScore);
      scoreEl.textContent = cur;
      if (cur >= finalScore) clearInterval(interval);
    }, 25);
  }

  // Badge and messages
  const badge = document.getElementById('result-badge');
  const headline = document.getElementById('result-headline');
  const meta = document.getElementById('result-meta');

  const messages = [
    { min: 90, badge: '👑 HEALTH GURU', color: '#10b981', border: 'rgba(16,185,129,0.4)', hl: 'Luar Biasa! Pengetahuanmu Sempurna!', msg: `Kamu menjawab ${state.correctAnswersCount} dari ${total} soal dengan benar. Kamu benar-benar paham gaya hidup sehat! Pertahankan terus!` },
    { min: 75, badge: '⚡ WELLNESS ENTHUSIAST', color: '#06b6d4', border: 'rgba(6,182,212,0.4)', hl: 'Keren! Pemahamanmu Sangat Baik!', msg: `${state.correctAnswersCount} dari ${total} benar. Langkah yang sangat solid menuju tubuh sehat dan hidup seimbang!` },
    { min: 45, badge: '🥗 HEALTH PRACTITIONER', color: '#f59e0b', border: 'rgba(245,158,11,0.4)', hl: 'Bagus! Kamu di Jalur yang Tepat!', msg: `${state.correctAnswersCount} dari ${total} benar. Baca lebih banyak artikel di Pusat Edukasi untuk memperkuat pemahamanmu!` },
    { min: 0, badge: '🌱 HEALTH NOVICE', color: '#ef4444', border: 'rgba(239,68,68,0.4)', hl: 'Terus Belajar! Kesehatan Adalah Investasi Terbaik!', msg: `${state.correctAnswersCount} dari ${total} benar. Tidak apa-apa, mulailah dari sini! Baca artikel kami dan coba lagi.` }
  ];

  const picked = messages.find(m => finalScore >= m.min);
  if (badge && picked) {
    badge.textContent = picked.badge;
    badge.style.color = picked.color;
    badge.style.borderColor = picked.border;
    badge.style.background = `${picked.color}12`;
  }
  if (headline && picked) headline.textContent = picked.hl;
  if (meta && picked) meta.textContent = picked.msg;

  // Category breakdowns
  const roundStats = { nutrition: {c:0,t:0}, physical: {c:0,t:0}, mental: {c:0,t:0}, hygiene: {c:0,t:0} };
  state.answersHistory.forEach(item => {
    const cat = item.category;
    if (roundStats[cat]) {
      roundStats[cat].t++;
      if (item.correct) roundStats[cat].c++;
    }
  });

  let weakestCat = null;
  let minPct = 101;

  ['nutrition','physical','mental','hygiene'].forEach(cat => {
    const {c, t} = roundStats[cat];
    const pct = t > 0 ? Math.round((c/t)*100) : 0;
    const valEl = document.getElementById(`breakdown-val-${cat}`);
    const barEl = document.getElementById(`breakdown-bar-${cat}`);

    if (valEl) valEl.textContent = t > 0 ? `${pct}%` : '-';
    if (barEl) {
      barEl.style.width = '0%';
      setTimeout(() => { barEl.style.width = t > 0 ? `${pct}%` : '0%'; }, 350);
    }

    if (t > 0 && pct < minPct) { minPct = pct; weakestCat = cat; }
  });

  // Recommendation
  const recIcon = document.getElementById('rec-icon');
  const recTitle = document.getElementById('rec-title');
  const recText = document.getElementById('result-recommendation');

  const recs = {
    nutrition: ['🍎', 'Fokus: Nutrisi & Diet', 'Perbanyak konsumsi serat dari sayur dan buah, kurangi gula tambahan, dan perbanyak protein nabati seperti tempe dan tahu. Baca artikel nutrisi kami untuk panduan lengkap!'],
    physical: ['🏃', 'Fokus: Aktivitas Fisik', 'WHO merekomendasikan 150 menit olahraga sedang per minggu. Mulai dari jalan kaki 30 menit per hari dan tambahkan latihan kekuatan 2x seminggu secara bertahap.'],
    mental: ['🧘', 'Fokus: Kesehatan Mental & Tidur', 'Prioritaskan tidur 7-9 jam per malam, matikan layar 1 jam sebelum tidur, dan coba meditasi 10 menit per hari. Kesehatan mental sama pentingnya dengan fisik!'],
    hygiene: ['🧼', 'Fokus: Kebersihan & Gaya Hidup', 'Terapkan 3M Plus untuk mencegah DBD, cuci tangan 20 detik dengan sabun, dan jaga kebersihan lingkungan sekitar rumah. Kebiasaan kecil memberi dampak besar!']
  };

  if (finalScore === 100) {
    if (recIcon) recIcon.textContent = '🌟';
    if (recTitle) recTitle.textContent = 'Kondisi Prima!';
    if (recText) recText.textContent = 'Pengetahuanmu tentang kesehatan sangat lengkap! Bagikan ilmu ini kepada orang-orang di sekitarmu untuk bersama-sama hidup lebih sehat.';
  } else if (weakestCat && recs[weakestCat]) {
    const [icon, title, text] = recs[weakestCat];
    if (recIcon) recIcon.textContent = icon;
    if (recTitle) recTitle.textContent = title;
    if (recText) recText.textContent = text;
  } else {
    if (recIcon) recIcon.textContent = '💡';
    if (recTitle) recTitle.textContent = 'Rekomendasi Umum';
    if (recText) recText.textContent = 'Terus eksplorasi artikel dan quiz kami untuk memperdalam pengetahuan kesehatanmu di semua bidang!';
  }

  showScreen('result-screen', 'nav-quiz');
}

// ===========================
// Q&A CHATBOT
// ===========================
function setupQAChat() {
  renderQuickQuestions();
  renderWelcomeMessage();

  const sendBtn = document.getElementById('btn-send');
  const chatInput = document.getElementById('chat-input');

  if (sendBtn) sendBtn.addEventListener('click', sendMessage);
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    // Auto-expand textarea
    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
  }
}

function renderQuickQuestions() {
  const grid = document.getElementById('quick-questions-grid');
  if (!grid || typeof quickQuestions === 'undefined') return;

  quickQuestions.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'quick-q-btn';
    btn.textContent = q;
    btn.addEventListener('click', () => {
      const input = document.getElementById('chat-input');
      if (input) input.value = q.replace(/^[^\s]+ /, ''); // Remove emoji prefix
      sendMessage();
    });
    grid.appendChild(btn);
  });
}

function renderWelcomeMessage() {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  addBotMessage(
    'Halo! 👋 Aku Asisten SehatKita.\n\nAku siap menjawab pertanyaanmu tentang:\n• 🥗 Nutrisi & pola makan\n• 💪 Olahraga & kebugaran\n• 😴 Tidur & kesehatan mental\n• 🧼 Kebersihan & pencegahan penyakit\n• ❤️ Kondisi kesehatan umum\n\nSilakan ketik pertanyaanmu atau pilih topik di atas! ⬆️'
  );
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  // Add user message
  addUserMessage(text);
  input.value = '';
  input.style.height = 'auto';

  // Show typing indicator
  const typingId = showTyping();

  // Simulate processing delay
  setTimeout(() => {
    removeTyping(typingId);
    const answer = findAnswer(text);
    addBotMessage(answer);
  }, 1200 + Math.random() * 800);
}

function findAnswer(query) {
  const q = query.toLowerCase();

  if (typeof qaKnowledgeBase === 'undefined') {
    return 'Maaf, database jawaban belum dimuat. Coba refresh halaman.';
  }

  // Search knowledge base
  for (const entry of qaKnowledgeBase) {
    if (entry.keywords.some(kw => q.includes(kw.toLowerCase()))) {
      return entry.answer;
    }
  }

  // Topic-based fallback detection
  const topicFallbacks = [
    { keys: ['makan', 'nutrisi', 'gizi', 'kalori', 'protein', 'karbohidrat', 'lemak', 'serat', 'mineral'], cat: 'nutrition' },
    { keys: ['olahraga', 'gym', 'latihan', 'lari', 'bersepeda', 'renang', 'yoga', 'fisik', 'aktif'], cat: 'physical' },
    { keys: ['tidur', 'stres', 'mental', 'sedih', 'cemas', 'pikiran', 'mood', 'psikologi', 'emosi'], cat: 'mental' },
    { keys: ['bersih', 'cuci', 'virus', 'bakteri', 'kuman', 'penyakit', 'demam', 'flu', 'batuk', 'nyamuk'], cat: 'hygiene' }
  ];

  for (const fb of topicFallbacks) {
    if (fb.keys.some(k => q.includes(k))) {
      const catArticles = encyclopediaArticles.filter(a => a.category === fb.cat);
      if (catArticles.length > 0) {
        const art = catArticles[Math.floor(Math.random() * catArticles.length)];
        return `📚 **Info terkait yang mungkin membantu:**\n\n**${art.title}**\n\n${art.content.substring(0, 300)}...\n\n💡 *Kunjungi halaman Edukasi untuk membaca selengkapnya!*`;
      }
    }
  }

  // Generic fallback
  const tips = typeof healthTips !== 'undefined' && healthTips.length > 0
    ? healthTips[Math.floor(Math.random() * healthTips.length)]
    : '';

  return `Terima kasih atas pertanyaanmu tentang "${query}"! 🙏\n\nAku belum memiliki jawaban spesifik untuk itu, tapi aku sarankan:\n\n📚 **Kunjungi Pusat Edukasi** kami untuk artikel kesehatan lengkap\n🧠 **Coba Quiz** untuk menguji pemahamanmu\n👩‍⚕️ **Konsultasi dengan dokter** untuk pertanyaan medis yang spesifik\n\n💡 **Tips hari ini:** ${tips}\n\nCoba tanyakan dengan kata kunci berbeda atau pilih topik dari menu di atas!`;
}

function addUserMessage(text) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const group = document.createElement('div');
  group.className = 'message-group user-msg';
  group.innerHTML = `
    <div class="message-avatar user-avatar-bubble">👤</div>
    <div class="message-bubble user-bubble">${escapeHtml(text)}</div>
  `;
  container.appendChild(group);
  scrollToBottom(container);
}

function addBotMessage(text) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const group = document.createElement('div');
  group.className = 'message-group bot-msg';

  // Format markdown-like text
  const formatted = formatBotText(text);

  group.innerHTML = `
    <div class="message-avatar bot-avatar">🌿</div>
    <div class="message-bubble bot-bubble">${formatted}</div>
  `;
  container.appendChild(group);
  scrollToBottom(container);
}

function showTyping() {
  const container = document.getElementById('chat-messages');
  if (!container) return null;

  const id = 'typing-' + Date.now();
  const group = document.createElement('div');
  group.className = 'message-group bot-msg';
  group.id = id;
  group.innerHTML = `
    <div class="message-avatar bot-avatar">🌿</div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  container.appendChild(group);
  scrollToBottom(container);
  return id;
}

function removeTyping(id) {
  if (id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }
}

function scrollToBottom(container) {
  setTimeout(() => {
    container.scrollTop = container.scrollHeight;
  }, 50);
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatBotText(text) {
  // Convert markdown-like formatting to HTML
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>')
    .replace(/•/g, '•&nbsp;');
}
