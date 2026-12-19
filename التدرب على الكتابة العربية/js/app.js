// Infinite Maze Studios — Arabic Typing Test Engine & 2.5D Camera Controller
const STORAGE_KEY_HISTORY = 'im_arabic_typing_history_v1';
    const STORAGE_KEY_BEST = 'im_arabic_typing_best_v1';

    // App State
    let currentStoryIndex = 0;
    let currentMode = 'story';
    let relaxedArabic = false;
    let soundEnabled = false;
    let isSettingsOpen = false;

    let words = [];
    let randomWordObjects = [];
    let currentWordIndex = 0;
    let wordStates = [];
    let totalKeystrokes = 0;
    let correctKeystrokes = 0;
    let errorCount = 0;

    let isRunning = false;
    let isFinished = false;
    let startTime = null;
    let elapsedSeconds = 0;
    let timerInterval = null;
    let wpmSamples = [];
    let speedChartInstance = null;
    let audioCtx = null;
    let lastRenderedStageKey = '';

    let pointerTiltX = 0;
    let pointerTiltY = 0;
    let baseCameraState = { tx: 0, ty: 0, tz: 12, rx: 2, ry: 0, scale: 1.02 };

    // DOM Elements
    const settingsToggleBtn = document.getElementById('settingsToggleBtn');
    const settingsDropdown = document.getElementById('settingsDropdown');
    const settingsChevron = document.getElementById('settingsChevron');
    const activeSettingsSummaryEl = document.getElementById('activeSettingsSummary');
    const storyPickerSection = document.getElementById('storyPickerSection');
    const storyDropdownListEl = document.getElementById('storyDropdownList');
    const headerContextTitleEl = document.getElementById('headerContextTitle');

    const stageVisualWrapEl = document.getElementById('stageVisualWrap');
    const stageBadgeTextEl = document.getElementById('stageBadgeText');
    const stageProgressPctEl = document.getElementById('stageProgressPct');
    const stageHeadingEl = document.getElementById('stageHeading');
    const stageCaptionEl = document.getElementById('stageCaption');
    const sceneDotsEl = document.getElementById('sceneDots');

    const storyDisplayEl = document.getElementById('storyDisplay');
    const typingInputEl = document.getElementById('typingInput');
    const typingCardEl = document.getElementById('typingCard');
    const progressBarEl = document.getElementById('progressBar');
    const liveWpmEl = document.getElementById('liveWpm');
    const liveAccuracyEl = document.getElementById('liveAccuracy');
    const liveTimerEl = document.getElementById('liveTimer');
    const timerLabelEl = document.getElementById('timerLabel');
    const errorCounterLabelEl = document.getElementById('errorCounterLabel');
    const wordProgressTextEl = document.getElementById('wordProgressText');
    const statusHintEl = document.getElementById('statusHint');
    const bestWpmValueEl = document.getElementById('bestWpmValue');
    const bestWpmMobileEl = document.getElementById('bestWpmMobile');

    const testViewEl = document.getElementById('testView');
    const resultsViewEl = document.getElementById('resultsView');
    const restartBtn = document.getElementById('restartBtn');
    const retrySameBtn = document.getElementById('retrySameBtn');
    const nextStoryBtn = document.getElementById('nextStoryBtn');
    const nextBtnLabelEl = document.getElementById('nextBtnLabel');
    const relaxedToggleEl = document.getElementById('relaxedArabicToggle');
    const soundToggleInputEl = document.getElementById('soundToggleInput');

    const historyBtn = document.getElementById('historyBtn');
    const historyModal = document.getElementById('historyModal');
    const closeHistoryBtn = document.getElementById('closeHistoryBtn');
    const doneHistoryBtn = document.getElementById('doneHistoryBtn');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    const historyListEl = document.getElementById('historyList');

    // Helpers
    function normalizeText(str) {
      if (!relaxedArabic) return str;
      return str.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function playTick(isError = false) {
      if (!soundEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = isError ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isError ? 190 : 520, audioCtx.currentTime);
        gain.gain.setValueAtTime(isError ? 0.045 : 0.025, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (isError ? 0.09 : 0.035));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + (isError ? 0.1 : 0.04));
      } catch (e) {}
    }

    function playDoneChime() {
      if (!soundEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.09);
          gain.gain.setValueAtTime(0.035, audioCtx.currentTime + i * 0.09);
          gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + i * 0.09 + 0.35);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + i * 0.09);
          osc.stop(audioCtx.currentTime + i * 0.09 + 0.36);
        });
      } catch (e) {}
    }

    function loadBestWpm() {
      try {
        const val = localStorage.getItem(STORAGE_KEY_BEST);
        return val ? parseInt(val, 10) : 0;
      } catch (e) { return 0; }
    }

    function saveBestWpm(wpm) {
      try {
        if (wpm > loadBestWpm()) {
          localStorage.setItem(STORAGE_KEY_BEST, String(wpm));
          return true;
        }
      } catch (e) {}
      return false;
    }

    function loadHistory() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) { return []; }
    }

    function saveHistoryItem(item) {
      try {
        const list = loadHistory();
        list.unshift(item);
        localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(list.slice(0, 20)));
      } catch (e) {}
    }

    function updateBestBadge() {
      const best = loadBestWpm();
      const txt = best > 0 ? String(best) : '--';
      bestWpmValueEl.textContent = txt;
      if (bestWpmMobileEl) bestWpmMobileEl.textContent = txt;
    }

    // Settings Dropdown
    function setDropdownOpen(open) {
      isSettingsOpen = open;
      settingsToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      settingsDropdown.classList.toggle('hidden-panel', !open);
      settingsChevron.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
    }

    settingsToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownOpen(!isSettingsOpen);
    });

    document.addEventListener('click', (e) => {
      if (isSettingsOpen && !e.target.closest('#settingsDropdown') && !e.target.closest('#settingsToggleBtn')) {
        setDropdownOpen(false);
      }
    });

    function updateSettingsSummary() {
      const labels = { story: 'قصة كاملة', words: 'كلمات عشوائية', '30': '30s', '60': '60s', '120': '120s' };
      activeSettingsSummaryEl.textContent = labels[currentMode] || 'قصة كاملة';
      storyPickerSection.classList.toggle('hidden', currentMode === 'words');
      headerContextTitleEl.textContent = currentMode === 'words'
        ? 'وضع الكلمات العشوائية بالتصور الورقي'
        : 'اختبار سرعة الكتابة العربية';
      nextBtnLabelEl.textContent = currentMode === 'words' ? 'مجموعة كلمات جديدة' : 'القصة التالية';
    }

    function renderStoryDropdown() {
      storyDropdownListEl.innerHTML = '';
      STORIES.forEach((story, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'story-option w-full text-right px-3 py-2 rounded-xl border border-[#EAECEF] bg-white text-xs text-[#344054] flex items-center justify-between hover:border-[#CBD5E1] ' + (idx === currentStoryIndex ? 'active' : '');
        btn.innerHTML = `<span>${story.title}</span><span class="text-[10px] opacity-70">${story.theme}</span>`;
        btn.addEventListener('click', () => {
          currentStoryIndex = idx;
          renderStoryDropdown();
          setDropdownOpen(false);
          resetTest(true);
        });
        storyDropdownListEl.appendChild(btn);
      });
    }

    // 2.5D Camera Controller (bounded within overscan so zero white seams ever show)
    function applyCameraTransform() {
      const cam = document.getElementById('dioramaCamera');
      if (!cam) return;
      const { tx, ty, tz, rx, ry, scale } = baseCameraState;
      const finalRx = (rx + pointerTiltX).toFixed(2);
      const finalRy = (ry + pointerTiltY).toFixed(2);
      cam.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${finalRx}deg) rotateY(${finalRy}deg) scale(${scale})`;
    }

    stageVisualWrapEl.addEventListener('mousemove', (e) => {
      const rect = stageVisualWrapEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTiltY = nx * 2.6;
      pointerTiltX = -ny * 1.8;
      applyCameraTransform();
    });

    stageVisualWrapEl.addEventListener('mouseleave', () => {
      pointerTiltX = 0;
      pointerTiltY = 0;
      applyCameraTransform();
    });

function renderSceneDots(total, activeIdx) {
      sceneDotsEl.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('span');
        dot.className = i === activeIdx
          ? 'w-4 h-1.5 rounded-full bg-[#D92732] transition-all duration-300'
          : i < activeIdx
            ? 'w-1.5 h-1.5 rounded-full bg-[#191B1E]/45 transition-all duration-300'
            : 'w-1.5 h-1.5 rounded-full bg-[#E5E7EB] transition-all duration-300';
        sceneDotsEl.appendChild(dot);
      }
    }

    function updateLivingStage(pulse = false) {
      const pct = words.length > 0 ? Math.min(1, currentWordIndex / words.length) : 0;
      stageProgressPctEl.textContent = Math.round(pct * 100) + '%';

      if (currentMode === 'words') {
        sceneDotsEl.innerHTML = '';
        stageBadgeTextEl.textContent = 'مجسم ورقي للكلمة';
        const wordObj = randomWordObjects[currentWordIndex] || randomWordObjects[randomWordObjects.length - 1];
        const nextObj = randomWordObjects[currentWordIndex + 1];
        if (!wordObj) return;

        stageHeadingEl.textContent = wordObj.word;
        stageCaptionEl.textContent = nextObj
          ? `تصنيف الكلمة: ${wordObj.category} · التالية: ${nextObj.word}`
          : `تصنيف الكلمة: ${wordObj.category}`;

        const stageKey = 'word-' + currentWordIndex + '-' + wordObj.word;
        if (lastRenderedStageKey !== stageKey) {
          lastRenderedStageKey = stageKey;
          baseCameraState = { tx: 0, ty: 0, tz: 0, rx: 2.5, ry: 0, scale: 1 };
          stageVisualWrapEl.innerHTML = `
            <div id="dioramaCamera" class="diorama-camera flex items-center justify-center">
              <div class="paper-floor"></div>
              <div class="paper-standee-pop relative z-10 flex items-center gap-5 sm:gap-7" style="transform: translateZ(20px);">
                <div class="relative flex flex-col items-center">
                  <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border-2 border-white shadow-[0_10px_22px_rgba(25,27,30,0.12),0_0_0_1px_#E5E7EB] flex items-center justify-center p-2.5">
                    <svg viewBox="0 0 100 100" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                      ${wordObj.svg}
                    </svg>
                  </div>
                  <div class="w-20 h-2.5 rounded-full bg-[#191B1E]/15 blur-[2px] -mt-1"></div>
                </div>
                <div class="text-right">
                  <div class="text-[10px] font-semibold text-[#D92732] tracking-wide mb-1">${wordObj.category}</div>
                  <div class="text-3xl sm:text-4xl font-bold text-[#191B1E] leading-none">${wordObj.word}</div>
                  ${nextObj ? `<div class="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#9CA3AF]"><span>ثم:</span><span class="font-medium text-[#667085]">${nextObj.word}</span></div>` : ''}
                </div>
              </div>
            </div>`;
          applyCameraTransform();
        }
        return;
      }

      // Story Sentence-by-Sentence 2.5D Paper Scene
      const story = STORIES[currentStoryIndex];
      let activeSceneIdx = 0;
      for (let i = 0; i < story.scenes.length; i++) {
        if (currentWordIndex >= story.scenes[i].startWord) activeSceneIdx = i;
      }
      const scene = story.scenes[activeSceneIdx];

      stageBadgeTextEl.textContent = `المشهد ${activeSceneIdx + 1} / ${story.scenes.length}`;
      stageHeadingEl.textContent = story.title;
      stageCaptionEl.textContent = scene.caption;
      renderSceneDots(story.scenes.length, activeSceneIdx);

      const stageKey = `scene-${story.id}-${scene.key}`;
      if (lastRenderedStageKey !== stageKey) {
        lastRenderedStageKey = stageKey;
        stageVisualWrapEl.innerHTML = buildSentenceSceneMarkup(scene.key);
      }

      // Subtle continuous camera breathing within the current sentence's shot
      const nextStart = story.scenes[activeSceneIdx + 1] ? story.scenes[activeSceneIdx + 1].startWord : words.length;
      const localPct = Math.max(0, Math.min(1, (currentWordIndex - scene.startWord) / Math.max(1, nextStart - scene.startWord)));

      baseCameraState = {
        tx: Number((scene.cam.tx - localPct * 8).toFixed(1)),
        ty: scene.cam.ty,
        tz: Math.round(scene.cam.tz + localPct * 10),
        rx: scene.cam.rx,
        ry: Number((scene.cam.ry - localPct * 3.5).toFixed(2)),
        scale: Number((scene.cam.scale + localPct * 0.025).toFixed(3))
      };

      if (pulse) {
        baseCameraState.tz += 3;
        applyCameraTransform();
        setTimeout(() => {
          baseCameraState.tz -= 3;
          applyCameraTransform();
        }, 150);
      } else {
        applyCameraTransform();
      }
    }

    // Story Words Rendering
    function renderStoryWords() {
      storyDisplayEl.innerHTML = '';
      words.forEach((word, idx) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.dataset.index = String(idx);
        span.className = 'story-word ' + getWordClass(idx);
        storyDisplayEl.appendChild(span);
        storyDisplayEl.appendChild(document.createTextNode(' '));
      });
      storyDisplayEl.scrollTop = 0;
    }

    function getWordClass(idx, activeHasError = false) {
      if (idx === currentWordIndex) return activeHasError ? 'word-active-error' : 'word-active';
      if (wordStates[idx] === 'correct') return 'word-correct';
      if (wordStates[idx] === 'incorrect') return 'word-incorrect';
      return 'word-pending';
    }

    function updateWordElement(idx, activeHasError = false) {
      const el = storyDisplayEl.querySelector(`[data-index="${idx}"]`);
      if (el) el.className = 'story-word ' + getWordClass(idx, activeHasError);
    }

    // Cleanly centers the active line inside #storyDisplay so lines never get sliced at the top edge
    function scrollActiveWordIntoView() {
      const activeEl = storyDisplayEl.querySelector(`[data-index="${currentWordIndex}"]`);
      if (!activeEl) return;
      const containerH = storyDisplayEl.clientHeight;
      const elTop = activeEl.offsetTop;
      const elH = activeEl.offsetHeight;
      const targetScroll = Math.max(0, elTop - Math.round((containerH - elH) / 2));
      if (Math.abs(storyDisplayEl.scrollTop - targetScroll) > elH * 0.6) {
        storyDisplayEl.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }

    // Reset Test
    function resetTest(focusInput = false) {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }

      updateSettingsSummary();

      if (currentMode === 'words') {
        randomWordObjects = shuffleArray(IMAGINATIVE_WORDS).slice(0, 24);
        words = randomWordObjects.map(w => w.word);
      } else {
        randomWordObjects = [];
        words = STORIES[currentStoryIndex].text.trim().split(/\s+/);
      }

      wordStates = new Array(words.length).fill('pending');
      currentWordIndex = 0;
      totalKeystrokes = 0;
      correctKeystrokes = 0;
      errorCount = 0;
      isRunning = false;
      isFinished = false;
      startTime = null;
      elapsedSeconds = 0;
      wpmSamples = [];
      lastRenderedStageKey = '';

      typingInputEl.value = '';
      typingInputEl.disabled = false;
      typingInputEl.classList.remove('has-error');

      liveWpmEl.textContent = '0';
      liveAccuracyEl.textContent = '100%';
      errorCounterLabelEl.textContent = '0 أخطاء';
      wordProgressTextEl.textContent = `0/${words.length}`;
      progressBarEl.style.width = '0%';
      statusHintEl.textContent = 'جاهز للبدء';
      statusHintEl.className = 'text-[#9CA3AF]';

      if (currentMode === 'story' || currentMode === 'words') {
        timerLabelEl.textContent = 'الوقت';
        liveTimerEl.textContent = '00:00';
      } else {
        timerLabelEl.textContent = 'المتبقي';
        liveTimerEl.textContent = formatTime(parseInt(currentMode, 10));
      }

      resultsViewEl.classList.add('hidden');
      testViewEl.classList.remove('hidden');

      renderStoryWords();
      updateLivingStage(false);
      if (focusInput) setTimeout(() => typingInputEl.focus(), 40);
    }

    function startTimer() {
      if (isRunning) return;
      isRunning = true;
      startTime = Date.now();
      statusHintEl.textContent = 'جار القياس...';
      statusHintEl.className = 'text-[#D92732] font-medium';

      if (timerInterval) clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        elapsedSeconds = Math.max(0, (Date.now() - startTime) / 1000);
        const wpm = computeWpm(elapsedSeconds);
        liveWpmEl.textContent = String(wpm);

        const secInt = Math.floor(elapsedSeconds);
        if (secInt > 0 && (!wpmSamples.length || wpmSamples[wpmSamples.length - 1].second < secInt)) {
          wpmSamples.push({ second: secInt, wpm });
        }

        if (currentMode === 'story' || currentMode === 'words') {
          liveTimerEl.textContent = formatTime(elapsedSeconds);
        } else {
          const limit = parseInt(currentMode, 10);
          const remaining = Math.max(0, limit - elapsedSeconds);
          liveTimerEl.textContent = formatTime(remaining);
          progressBarEl.style.width = Math.min(100, (elapsedSeconds / limit) * 100) + '%';
          if (remaining <= 0) finishTest();
        }
      }, 250);
    }

    function computeWpm(seconds) {
      if (seconds < 1) return 0;
      return Math.round((correctKeystrokes / 5) / (seconds / 60));
    }

    function computeAccuracy() {
      if (totalKeystrokes === 0) return 100;
      return Math.max(0, Math.min(100, Math.round((correctKeystrokes / totalKeystrokes) * 100)));
    }

    function updateLiveStats() {
      liveAccuracyEl.textContent = computeAccuracy() + '%';
      errorCounterLabelEl.textContent = errorCount === 1 ? 'خطأ واحد' : errorCount === 2 ? 'خطآن' : `${errorCount} أخطاء`;
      wordProgressTextEl.textContent = `${currentWordIndex}/${words.length}`;

      if (currentMode === 'story' || currentMode === 'words') {
        progressBarEl.style.width = Math.min(100, (currentWordIndex / words.length) * 100) + '%';
      }
      if (isRunning && elapsedSeconds > 0) {
        liveWpmEl.textContent = String(computeWpm(elapsedSeconds));
      }
    }

    function getTierLabel(wpm, acc) {
      if (acc < 80) return 'ركز على الدقة أولا';
      if (wpm >= 65) return 'إتقان عال وسرعة ممتازة';
      if (wpm >= 45) return 'أداء متقدم ومتزن';
      if (wpm >= 28) return 'سرعة متوازنة ومريحة';
      return 'إيقاع هادئ وبداية جيدة';
    }

    function finishTest() {
      if (isFinished) return;
      isFinished = true;
      isRunning = false;
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }

      typingInputEl.disabled = true;
      const finalElapsed = startTime ? Math.max(1, (Date.now() - startTime) / 1000) : 1;
      const finalWpm = computeWpm(finalElapsed);
      const finalCpm = Math.round((correctKeystrokes / finalElapsed) * 60);
      const finalAcc = computeAccuracy();
      const correctWords = wordStates.filter(s => s === 'correct').length;
      const wrongWords = wordStates.filter(s => s === 'incorrect').length;
      const isNewBest = saveBestWpm(finalWpm);
      updateBestBadge();

      const itemTitle = currentMode === 'words' ? 'كلمات عشوائية' : STORIES[currentStoryIndex].title;
      const modeLabel = currentMode === 'story' ? 'قصة كاملة' : currentMode === 'words' ? 'كلمات عشوائية' : `${currentMode} ثانية`;

      saveHistoryItem({
        storyTitle: itemTitle,
        mode: modeLabel,
        wpm: finalWpm,
        accuracy: finalAcc,
        cpm: finalCpm,
        time: formatTime(finalElapsed),
        date: new Date().toLocaleDateString('ar-JO', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
      });

      if (!wpmSamples.length || wpmSamples[wpmSamples.length - 1].second < Math.floor(finalElapsed)) {
        wpmSamples.push({ second: Math.max(1, Math.round(finalElapsed)), wpm: finalWpm });
      }

      document.getElementById('resultStoryName').textContent = itemTitle;
      document.getElementById('resultWpm').textContent = String(finalWpm);
      document.getElementById('resultAccuracy').textContent = finalAcc + '%';
      document.getElementById('resultCpm').textContent = String(finalCpm);
      document.getElementById('resultTime').textContent = formatTime(finalElapsed);
      document.getElementById('resultErrors').textContent = String(errorCount);
      document.getElementById('resultCorrectWords').textContent = String(correctWords);
      document.getElementById('resultWrongWords').textContent = String(wrongWords);
      document.getElementById('resultModeText').textContent = modeLabel;
      document.getElementById('resultTierLabel').textContent = getTierLabel(finalWpm, finalAcc);
      document.getElementById('newRecordBanner').classList.toggle('hidden', !(isNewBest && finalWpm > 0));

      testViewEl.classList.add('hidden');
      resultsViewEl.classList.remove('hidden');
      playDoneChime();
      renderSpeedChart();
    }

    function renderSpeedChart() {
      const canvas = document.getElementById('speedChart');
      if (!canvas) return;
      if (speedChartInstance) {
        speedChartInstance.destroy();
        speedChartInstance = null;
      }
      speedChartInstance = new Chart(canvas, {
        type: 'line',
        data: {
          labels: wpmSamples.map(s => `${s.second}s`),
          datasets: [{
            label: 'WPM',
            data: wpmSamples.map(s => s.wpm),
            borderColor: '#D92732',
            backgroundColor: 'rgba(217, 39, 50, 0.08)',
            borderWidth: 2.2,
            fill: true,
            tension: 0.35,
            pointRadius: wpmSamples.length <= 15 ? 3.5 : 0,
            pointHoverRadius: 5,
            pointBackgroundColor: '#D92732',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 1.5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#191B1E',
              titleFont: { family: 'Inter', size: 11 },
              bodyFont: { family: 'Inter', size: 12, weight: 'bold' },
              padding: 8,
              displayColors: false
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 10 }, color: '#9CA3AF', maxTicksLimit: 8 } },
            y: { beginAtZero: true, grid: { color: '#F4F5F6' }, border: { display: false }, ticks: { font: { family: 'Inter', size: 10 }, color: '#9CA3AF', maxTicksLimit: 5 } }
          }
        }
      });
    }

    // Typing Input Engine
    typingInputEl.addEventListener('input', (e) => {
      if (isFinished) return;
      const val = typingInputEl.value;
      if (!isRunning && val.length > 0) startTimer();

      const targetWord = words[currentWordIndex];
      if (!targetWord) return;

      if (val.endsWith(' ')) {
        const typedWord = val.trim();
        if (!typedWord.length) {
          typingInputEl.value = '';
          return;
        }

        const isCorrect = normalizeText(typedWord) === normalizeText(targetWord);
        totalKeystrokes += targetWord.length + 1;

        if (isCorrect) {
          wordStates[currentWordIndex] = 'correct';
          correctKeystrokes += targetWord.length + 1;
          playTick(false);
        } else {
          wordStates[currentWordIndex] = 'incorrect';
          errorCount += 1;
          const nt = normalizeText(typedWord);
          const ng = normalizeText(targetWord);
          let matched = 0;
          for (let i = 0; i < Math.min(nt.length, ng.length); i++) {
            if (nt[i] === ng[i]) matched++;
          }
          correctKeystrokes += matched;
          playTick(true);
        }

        const prevIdx = currentWordIndex;
        currentWordIndex++;
        typingInputEl.value = '';
        typingInputEl.classList.remove('has-error');

        updateWordElement(prevIdx);
        if (currentWordIndex >= words.length) {
          updateLiveStats();
          updateLivingStage(false);
          finishTest();
          return;
        }

        updateWordElement(currentWordIndex, false);
        scrollActiveWordIntoView();
        updateLiveStats();
        updateLivingStage(isCorrect);
        return;
      }

      const normVal = normalizeText(val);
      const normPrefix = normalizeText(targetWord.slice(0, val.length));
      const hasError = val.length > 0 && (val.length > targetWord.length || normVal !== normPrefix);

      if (hasError) {
        typingInputEl.classList.add('has-error');
        updateWordElement(currentWordIndex, true);
        playTick(true);
      } else {
        typingInputEl.classList.remove('has-error');
        updateWordElement(currentWordIndex, false);
        if (e.inputType !== 'deleteContentBackward') playTick(false);
      }

      if (currentWordIndex === words.length - 1 && normalizeText(val) === normalizeText(targetWord)) {
        totalKeystrokes += targetWord.length;
        correctKeystrokes += targetWord.length;
        wordStates[currentWordIndex] = 'correct';
        currentWordIndex++;
        updateWordElement(currentWordIndex - 1);
        updateLiveStats();
        finishTest();
      }
    });

    // Global Keyboard Shortcut
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!historyModal.classList.contains('hidden')) {
          historyModal.classList.add('hidden');
        } else if (isSettingsOpen) {
          setDropdownOpen(false);
        } else {
          resetTest(true);
        }
      }
    });

    typingCardEl.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (!isFinished) typingInputEl.focus();
    });

    document.querySelectorAll('.mode-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
        setDropdownOpen(false);
        resetTest(true);
      });
    });

    relaxedToggleEl.addEventListener('change', () => {
      relaxedArabic = relaxedToggleEl.checked;
      typingInputEl.focus();
    });

    soundToggleInputEl.addEventListener('change', () => {
      soundEnabled = soundToggleInputEl.checked;
      if (soundEnabled) playTick(false);
    });

    restartBtn.addEventListener('click', () => resetTest(true));
    retrySameBtn.addEventListener('click', () => resetTest(true));
    nextStoryBtn.addEventListener('click', () => {
      if (currentMode !== 'words') {
        currentStoryIndex = (currentStoryIndex + 1) % STORIES.length;
        renderStoryDropdown();
      }
      resetTest(true);
    });

    // History Modal
    function renderHistory() {
      const list = loadHistory();
      if (!list.length) {
        historyListEl.innerHTML = '<div class="py-10 text-center text-sm text-[#9CA3AF]">لا توجد محاولات محفوظة بعد. أكمل اختبارا واحدا ليبدأ السجل.</div>';
        return;
      }
      historyListEl.innerHTML = list.map(item => `
        <div class="rounded-xl border border-[#EAECEF] bg-[#FAFAFB] px-4 py-3 flex items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-[#191B1E] truncate">${item.storyTitle}</div>
            <div class="text-[11px] text-[#667085] mt-0.5">${item.mode} · ${item.date}</div>
          </div>
          <div class="flex items-center gap-4 shrink-0">
            <div class="text-center">
              <div class="ltr-num text-sm font-bold text-[#191B1E]">${item.wpm}</div>
              <div class="ltr-num text-[10px] text-[#9CA3AF]">WPM</div>
            </div>
            <div class="text-center">
              <div class="ltr-num text-sm font-bold text-[#D92732]">${item.accuracy}%</div>
              <div class="text-[10px] text-[#9CA3AF]">دقة</div>
            </div>
          </div>
        </div>
      `).join('');
    }

    historyBtn.addEventListener('click', () => {
      renderHistory();
      historyModal.classList.remove('hidden');
    });
    closeHistoryBtn.addEventListener('click', () => historyModal.classList.add('hidden'));
    doneHistoryBtn.addEventListener('click', () => historyModal.classList.add('hidden'));
    historyModal.addEventListener('click', (e) => {
      if (e.target === historyModal) historyModal.classList.add('hidden');
    });
    clearHistoryBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY_HISTORY);
        localStorage.removeItem(STORAGE_KEY_BEST);
      } catch (e) {}
      updateBestBadge();
      renderHistory();
    });

    // Init
    updateBestBadge();
    renderStoryDropdown();
    resetTest(false);
