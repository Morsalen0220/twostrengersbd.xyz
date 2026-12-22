(() => {
  const socket = io({
    transports: ['websocket', 'polling'],
    upgrade: true,
    reconnectionDelay: 500,
    reconnectionDelayMax: 3000
  });

  const I18N = {
    en: {
      online: 'online',
      quietZoneMsg: 'You are temporarily in the Quiet Zone due to reports.',
      heroTitle: 'Meet one random stranger.',
      heroSub: 'Text only. Zero signup.',
      strangersOnline: 'strangers online now',
      startChatting: 'Start chatting',
      zeroHistory: 'Private & Ephemeral',
      check1: 'No account needed',
      check2: 'Temporary chats',
      check3: 'Auto-deleted on exit',
      heroFootnote: 'Every chat vanishes as soon as you both leave. Reported sessions may be reviewed for community safety. Ages 18+ only.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Is Two Strangers BD free with no signup?',
      faq1A: 'Yes, Two Strangers BD is 100% free and requires no account, email, or phone number.',
      faq2Q: 'Are my chat messages saved anywhere?',
      faq2A: 'No. Conversations are ephemeral and deleted immediately when either user leaves.',
      faq3Q: 'Can I match with Bangladesh or Worldwide users?',
      faq3A: 'Yes! On the setup screen you can choose Worldwide or Only Bangladesh and optionally add shared interest tags.',
      beforeYouStart: 'Before you start',
      r1: 'You must be 18 or older to chat here.',
      r2: 'No harassment, threats, bullying, or hate speech.',
      r3: 'Keep it clean—no explicit or sexual content.',
      r4: 'Avoid sharing phone numbers, links, or personal info.',
      r5: 'No promotions, scams, or spam links.',
      r6: 'Report rule breakers anytime to keep chats safe.',
      whoToMeet: 'Who do you want to meet?',
      regionGlobal: 'Worldwide',
      regionBD: 'Only Bangladesh',
      matchInterests: 'Match by interests',
      matchInterestsSub: 'Meet people who like what you like',
      addBtn: 'Add',
      endChat: 'End chat',
      reportStranger: 'Report stranger',
      blockStranger: 'Block & skip',
      saveChat: 'Save chat (.txt)',
      darkMode: 'Dark mode',
      lookingForStranger: 'Looking for someone to chat with...',
      cancel: 'Cancel',
      strangerTyping: 'Stranger is typing...',
      next: 'Next',
      confirmNext: 'Sure?',
      agePopupTitle: 'Confirm you are 18+',
      ageCheckText: 'I am <strong>18 or older</strong> and agree to the rules,',
      andWord: 'and',
      ageError: 'Please check the box to confirm you are 18 or older.',
      continueToChat: 'Start chatting',
      reportModalTitle: 'Report stranger',
      reportDesc: 'Select a reason. This will immediately end your current chat.',
      reasonHarassment: 'Harassment or hate speech',
      reasonNSFW: 'Sexual / explicit content',
      reasonSpam: 'Spam or scam links',
      reasonUnderage: 'Underage user',
      submitReport: 'Report & leave',
      statusSearching: 'Looking for a stranger...',
      statusConnected: 'Chatting with a stranger',
      statusDisconnected: 'Stranger disconnected',
      matchedNotice: 'Connected with a random stranger. Say hi!',
      matchedShared: 'Shared interests:',
      strangerLeft: 'Stranger has disconnected.',
      reportSent: 'Report submitted. You have been disconnected.',
      warnRateLimit: 'You are sending messages too fast. Please slow down.',
      warnProfanity: 'Warning: Your message was not sent because it contains restricted words.',
      findNewStranger: 'Find new stranger',
      inputPlaceholder: 'Type a message',
      inputPlaceholderOff: 'Chat ended. Click Next to find someone new.'
    },
    bn: {
      online: 'অনলাইন',
      quietZoneMsg: 'রিপোর্টের কারণে আপনি সাময়িকভাবে Quiet Zone-এ আছেন।',
      heroTitle: 'একজন অপরিচিত মানুষের সাথে কথা বলুন।',
      heroSub: 'শুধুমাত্র টেক্সট। কোনো সাইন-আপ নেই।',
      strangersOnline: 'জন এখন অনলাইনে আছেন',
      startChatting: 'চ্যাট শুরু করুন',
      zeroHistory: 'প্রাইভেট ও ইফেমেরাল',
      check1: 'কোনো অ্যাকাউন্ট লাগে না',
      check2: 'সাময়িক চ্যাট',
      check3: 'বের হলেই মুছে যায়',
      heroFootnote: 'দুজন চ্যাট ছেড়ে বের হলেই সব মেসেজ মুছে যায়। নিরাপত্তার জন্য রিপোর্ট করা চ্যাট পর্যালোচনা করা হতে পারে। শুধুমাত্র ১৮+।',
      faqTitle: 'সাধারণ জিজ্ঞাসা (FAQ)',
      faq1Q: 'Two Strangers BD কি ফ্রি এবং সাইন-আপ লাগে?',
      faq1A: 'হ্যাঁ, এটি ১০০% ফ্রি এবং কোনো অ্যাকাউন্ট, ইমেইল বা ফোন নম্বর লাগে না।',
      faq2Q: 'আমার চ্যাটের মেসেজ কি কোথাও সেভ থাকে?',
      faq2A: 'না। যে কেউ চ্যাট ছাড়লেই মেসেজ সাথে সাথে মুছে যায়।',
      faq3Q: 'বাংলাদেশ বা বিশ্বব্যাপী ম্যাচ করা যাবে?',
      faq3A: 'হ্যাঁ! সেটআপ স্ক্রিন থেকে Worldwide বা Only Bangladesh এবং পছন্দের টপিক বেছে নিতে পারবেন।',
      beforeYouStart: 'শুরু করার আগে',
      r1: 'এখানে চ্যাট করতে আপনার বয়স ১৮ বা তার বেশি হতে হবে।',
      r2: 'কোনো হয়রানি, হুমকি বা গালিগালাজ করা যাবে না।',
      r3: 'শালীন থাকুন—কোনো অশ্লীল কনটেন্ট দেবেন না।',
      r4: 'ফোন নম্বর, লিংক বা ব্যক্তিগত তথ্য শেয়ার করা থেকে বিরত থাকুন।',
      r5: 'কোনো প্রমোশন, স্ক্যাম বা স্প্যাম লিংক নিষিদ্ধ।',
      r6: 'নিয়ম ভাঙলে যেকোনো সময় রিপোর্ট করুন।',
      whoToMeet: 'কার সাথে কথা বলতে চান?',
      regionGlobal: 'Worldwide',
      regionBD: 'Only Bangladesh',
      matchInterests: 'পছন্দের টপিকে ম্যাচ করুন',
      matchInterestsSub: 'একই আগ্রহের মানুষের সাথে কথা বলুন',
      addBtn: 'যোগ করুন',
      endChat: 'চ্যাট শেষ করুন',
      reportStranger: 'রিপোর্ট করুন',
      blockStranger: 'ব্লক ও স্কিপ',
      saveChat: 'চ্যাট সেভ করুন (.txt)',
      darkMode: 'ডার্ক মোড',
      lookingForStranger: 'কথা বলার জন্য কাউকে খোঁজা হচ্ছে...',
      cancel: 'বাতিল',
      strangerTyping: 'অপরিচিত ব্যক্তি টাইপ করছেন...',
      next: 'পরবর্তী',
      confirmNext: 'নিশ্চিত?',
      agePopupTitle: 'আপনার বয়স ১৮+ নিশ্চিত করুন',
      ageCheckText: 'আমার বয়স <strong>১৮ বা তার বেশি</strong> এবং আমি নিয়মাবলী,',
      andWord: 'এবং',
      ageError: 'বয়স ১৮+ নিশ্চিত করতে অনুগ্রহ করে বক্সে টিক দিন।',
      continueToChat: 'চ্যাট শুরু করুন',
      reportModalTitle: 'রিপোর্ট করুন',
      reportDesc: 'কারণ নির্বাচন করুন। এতে বর্তমান চ্যাটটি সাথে সাথে বন্ধ হয়ে যাবে।',
      reasonHarassment: 'হয়রানি বা অশালীন ভাষা',
      reasonNSFW: 'অশ্লীল / অনুপযুক্ত কনটেন্ট',
      reasonSpam: 'স্প্যাম বা স্ক্যাম লিংক',
      reasonUnderage: 'অপ্রাপ্তবয়স্ক ব্যবহারকারী',
      submitReport: 'রিপোর্ট ও বিদায়',
      statusSearching: 'অপরিচিত কাউকে খোঁজা হচ্ছে...',
      statusConnected: 'অপরিচিত ব্যক্তির সাথে চ্যাট চলছে',
      statusDisconnected: 'সংযোগ বিচ্ছিন্ন হয়েছে',
      matchedNotice: 'একজন অপরিচিত ব্যক্তির সাথে সংযোগ হয়েছে। হ্যালো বলুন!',
      matchedShared: 'কমন টপিক:',
      strangerLeft: 'অপরিচিত ব্যক্তি চ্যাট ছেড়ে চলে গেছেন।',
      reportSent: 'রিপোর্ট জমা হয়েছে এবং চ্যাট বিচ্ছিন্ন করা হয়েছে।',
      warnRateLimit: 'আপনি খুব দ্রুত মেসেজ পাঠাচ্ছেন। একটু ধীরে লিখুন।',
      warnProfanity: 'সতর্কবার্তা: আপত্তিকর শব্দ থাকায় আপনার মেসেজটি পাঠানো হয়নি।',
      findNewStranger: 'নতুন কাউকে খুঁজুন',
      inputPlaceholder: 'মেসেজ লিখুন',
      inputPlaceholderOff: 'চ্যাট শেষ। নতুন কাউকে খুঁজতে Next চাপুন।'
    }
  };

  const ICEBREAKERS = {
    en: [
      'Hey! How is your day going?',
      'Tea or coffee — which side are you on?',
      'What movie or series did you enjoy lately?',
      'Night owl or early bird?',
      'What song is stuck in your head right now?'
    ],
    bn: [
      'হ্যালো! দিনকাল কেমন যাচ্ছে?',
      'চা নাকি কফি — কোনটা বেশি পছন্দ?',
      'সম্প্রতি দেখা সবচেয়ে ভালো মুভি কোনটা?',
      'রাত জাগা মানুষ নাকি সকালের পাখি?',
      'বৃষ্টির দিনে খিচুড়ি নাকি ঝালমুড়ি?'
    ]
  };

  let lang = localStorage.getItem('tsbd_lang') || 'en';
  let theme = localStorage.getItem('tsbd_theme') || 'light';
  let soundEnabled = localStorage.getItem('tsbd_sound') !== 'false';
  let ageVerified = sessionStorage.getItem('tsbd_age_ok') === 'true';

  let selectedRegion = 'global';
  let interests = [];
  let chatState = 'lobby'; // 'lobby' | 'setup' | 'searching' | 'connected' | 'disconnected'
  let sessionLog = [];
  let skipConfirmPending = false;
  let skipConfirmTimeout = null;
  let typingTimeout = null;
  let isCurrentlyTyping = false;
  let quietCountdownInterval = null;

  const el = {
    topFloating: document.getElementById('topFloating'),
    langToggle: document.getElementById('langToggle'),
    langLabel: document.getElementById('langLabel'),
    themeToggle: document.getElementById('themeToggle'),
    sunIcon: document.getElementById('sunIcon'),
    moonIcon: document.getElementById('moonIcon'),
    quietZoneBanner: document.getElementById('quietZoneBanner'),
    quietZoneTimer: document.getElementById('quietZoneTimer'),

    landingView: document.getElementById('landingView'),
    setupView: document.getElementById('setupView'),
    chatView: document.getElementById('chatView'),
    sharedNativeAd: document.getElementById('sharedNativeAd'),
    homeNativeAdMount: document.getElementById('homeNativeAdMount'),
    setupNativeAdMount: document.getElementById('setupNativeAdMount'),
    chatNativeAdMount: document.getElementById('chatNativeAdMount'),
    sharedSlimBanner: document.getElementById('sharedSlimBanner'),
    homeSlimBannerMount: document.getElementById('homeSlimBannerMount'),
    chatSlimBannerMount: document.getElementById('chatSlimBannerMount'),

    onlineCount: document.getElementById('onlineCount'),
    chatOnlineCount: document.getElementById('chatOnlineCount'),
    goToSetupBtn: document.getElementById('goToSetupBtn'),
    goToSetupArrowBtn: document.getElementById('goToSetupArrowBtn'),
    backToHomeBtn: document.getElementById('backToHomeBtn'),

    regionBtns: document.querySelectorAll('.region-pill-btn'),
    toggleInterestsBtn: document.getElementById('toggleInterestsBtn'),
    interestsDrawer: document.getElementById('interestsDrawer'),
    interestInput: document.getElementById('interestInput'),
    tagsList: document.getElementById('tagsList'),
    quickChips: document.querySelectorAll('.chip'),
    startFromSetupBtn: document.getElementById('startFromSetupBtn'),

    statusDot: document.getElementById('statusDot'),
    chatStatusTitle: document.getElementById('chatStatusTitle'),
    chatRegionBadge: document.getElementById('chatRegionBadge'),
    chatMenuBtn: document.getElementById('chatMenuBtn'),
    chatMenuDropdown: document.getElementById('chatMenuDropdown'),
    menuEndChat: document.getElementById('menuEndChat'),
    menuReport: document.getElementById('menuReport'),
    menuBlock: document.getElementById('menuBlock'),
    menuSaveChat: document.getElementById('menuSaveChat'),
    menuSoundToggle: document.getElementById('menuSoundToggle'),
    menuSoundIcon: document.getElementById('menuSoundIcon'),
    menuSoundLabel: document.getElementById('menuSoundLabel'),
    menuThemeRow: document.getElementById('menuThemeRow'),

    chatBody: document.getElementById('chatBody'),
    searchingState: document.getElementById('searchingState'),
    cancelSearchBtn: document.getElementById('cancelSearchBtn'),
    messagesList: document.getElementById('messagesList'),
    typingIndicator: document.getElementById('typingIndicator'),

    chatForm: document.getElementById('chatForm'),
    nextBtn: document.getElementById('nextBtn'),
    nextBtnText: document.getElementById('nextBtnText'),
    messageInput: document.getElementById('messageInput'),
    icebreakerBtn: document.getElementById('icebreakerBtn'),
    sendBtn: document.getElementById('sendBtn'),

    agePopupModal: document.getElementById('agePopupModal'),
    ageConfirmCheckbox: document.getElementById('ageConfirmCheckbox'),
    agePopupError: document.getElementById('agePopupError'),
    closeAgePopupBtn: document.getElementById('closeAgePopupBtn'),
    cancelAgePopupBtn: document.getElementById('cancelAgePopupBtn'),
    confirmAgeBtn: document.getElementById('confirmAgeBtn'),

    reportModal: document.getElementById('reportModal'),
    closeReportBtn: document.getElementById('closeReportBtn'),
    cancelReportBtn: document.getElementById('cancelReportBtn'),
    submitReportBtn: document.getElementById('submitReportBtn')
  };

  let audioCtx = null;
  function playTone(freq = 640, duration = 0.08) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {}
  }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    el.langLabel.textContent = lang === 'en' ? 'বাংলা' : 'EN';
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const val = t(node.getAttribute('data-i18n'));
      if (val.includes('<strong>')) node.innerHTML = val;
      else node.textContent = val;
    });
    applySoundUI();
    updateDynamicStatusText();
    localStorage.setItem('tsbd_lang', lang);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    el.sunIcon.classList.toggle('hidden', theme === 'light');
    el.moonIcon.classList.toggle('hidden', theme === 'dark');
    localStorage.setItem('tsbd_theme', theme);
  }

  function applySoundUI() {
    el.menuSoundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    el.menuSoundLabel.textContent = soundEnabled
      ? (lang === 'bn' ? 'সাউন্ড: চালু' : 'Sound: on')
      : (lang === 'bn' ? 'সাউন্ড: বন্ধ' : 'Sound: off');
    localStorage.setItem('tsbd_sound', String(soundEnabled));
  }

  function updateDynamicStatusText() {
    el.chatRegionBadge.textContent = selectedRegion === 'bd' ? '· BD' : '· Global';
    if (chatState === 'searching') el.chatStatusTitle.textContent = t('statusSearching');
    else if (chatState === 'connected') {
      el.chatStatusTitle.textContent = t('statusConnected');
      el.messageInput.placeholder = t('inputPlaceholder');
    } else if (chatState === 'disconnected') {
      el.chatStatusTitle.textContent = t('statusDisconnected');
      el.messageInput.placeholder = t('inputPlaceholderOff');
    }
    if (!skipConfirmPending) el.nextBtnText.textContent = t('next');
  }

  function showScreen(screen) {
    el.landingView.classList.toggle('hidden', screen !== 'landing');
    el.setupView.classList.toggle('hidden', screen !== 'setup');
    el.chatView.classList.toggle('hidden', screen !== 'chat');
    el.topFloating.classList.toggle('hidden', screen === 'chat');
    el.chatMenuDropdown.classList.add('hidden');

    if (el.sharedNativeAd) {
      const targetMount =
        screen === 'chat'
          ? el.chatNativeAdMount
          : screen === 'setup'
            ? el.setupNativeAdMount
            : el.homeNativeAdMount;
      if (targetMount && el.sharedNativeAd.parentElement !== targetMount) {
        targetMount.appendChild(el.sharedNativeAd);
      }
    }

    if (el.sharedSlimBanner) {
      const slimTarget = screen === 'chat' ? el.chatSlimBannerMount : el.homeSlimBannerMount;
      if (slimTarget && el.sharedSlimBanner.parentElement !== slimTarget) {
        slimTarget.appendChild(el.sharedSlimBanner);
      }
    }
  }

  function renderTags() {
    el.tagsList.innerHTML = '';
    interests.forEach((tag) => {
      const pill = document.createElement('span');
      pill.className = 'tag-pill';
      pill.textContent = `#${tag} `;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        interests = interests.filter((i) => i !== tag);
        renderTags();
      });
      pill.appendChild(rm);
      el.tagsList.appendChild(pill);
    });
  }

  function addInterest(raw) {
    const clean = raw.trim().toLowerCase().replace(/^#+/, '').slice(0, 24);
    if (!clean || interests.includes(clean) || interests.length >= 5) return;
    interests.push(clean);
    renderTags();
  }

  function setChatInputEnabled(enabled) {
    el.messageInput.disabled = !enabled;
    el.sendBtn.disabled = !enabled;
    el.icebreakerBtn.disabled = !enabled;
    if (enabled) {
      el.messageInput.placeholder = t('inputPlaceholder');
      el.messageInput.focus();
    } else {
      el.messageInput.placeholder = t('inputPlaceholderOff');
    }
  }

  let scrollPending = false;
  function scrollToBottom() {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => {
      scrollPending = false;
      el.chatBody.scrollTop = el.chatBody.scrollHeight;
    });
  }

  const MAX_DOM_MESSAGES = 200;
  function pruneOldMessages() {
    while (el.messagesList.children.length > MAX_DOM_MESSAGES) {
      el.messagesList.firstElementChild.remove();
    }
  }

  function formatTime(ts) {
    return new Date(ts || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function appendSystemMessage(text, variant = '') {
    const div = document.createElement('div');
    div.className = `system-msg ${variant}`.trim();
    div.textContent = text;
    el.messagesList.appendChild(div);
    pruneOldMessages();
    scrollToBottom();
  }

  function appendMessage(sender, text, timestamp, msgId = null) {
    sessionLog.push(`[${formatTime(timestamp)}] ${sender === 'me' ? 'You' : 'Stranger'}: ${text}`);
    const row = document.createElement('div');
    row.className = `msg-row ${sender}`;
    if (msgId) row.dataset.msgId = msgId;

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;

    const time = document.createElement('div');
    time.className = 'msg-time';
    time.textContent = formatTime(timestamp);

    row.appendChild(bubble);
    row.appendChild(time);
    el.messagesList.appendChild(row);
    pruneOldMessages();
    scrollToBottom();
  }

  function appendDisconnectedCTA() {
    const wrap = document.createElement('div');
    wrap.className = 'disconnected-cta';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-emerald-pill btn-modal-go';
    btn.textContent = t('findNewStranger');
    btn.addEventListener('click', beginMatchmaking);
    wrap.appendChild(btn);
    el.messagesList.appendChild(wrap);
    scrollToBottom();
  }

  function resetSkipConfirm() {
    skipConfirmPending = false;
    clearTimeout(skipConfirmTimeout);
    el.nextBtn.classList.remove('confirm-skip');
    el.nextBtnText.textContent = t('next');
  }

  function beginMatchmaking() {
    if (el.interestInput.value.trim()) {
      addInterest(el.interestInput.value);
      el.interestInput.value = '';
    }
    resetSkipConfirm();
    sessionLog = [];
    el.messagesList.innerHTML = '';
    el.typingIndicator.classList.add('hidden');
    chatState = 'searching';
    showScreen('chat');

    el.searchingState.classList.remove('hidden');
    el.messagesList.classList.add('hidden');
    el.statusDot.className = 'status-mini-dot';
    setChatInputEnabled(false);
    updateDynamicStatusText();

    socket.emit('find_stranger', { region: selectedRegion, interests });
  }

  function requestStartChatting() {
    if (!ageVerified) {
      el.ageConfirmCheckbox.checked = false;
      el.agePopupError.classList.add('hidden');
      el.agePopupModal.classList.remove('hidden');
      return;
    }
    beginMatchmaking();
  }

  function returnToLanding() {
    resetSkipConfirm();
    socket.emit('leave_chat');
    chatState = 'lobby';
    showScreen('landing');
  }

  function handleNextClick() {
    if (chatState === 'searching') return;
    if (chatState === 'connected' && !skipConfirmPending) {
      skipConfirmPending = true;
      el.nextBtn.classList.add('confirm-skip');
      el.nextBtnText.textContent = t('confirmNext');
      skipConfirmTimeout = setTimeout(resetSkipConfirm, 3000);
      return;
    }
    beginMatchmaking();
  }

  function startQuietZoneCountdown(ms) {
    clearInterval(quietCountdownInterval);
    const endAt = Date.now() + ms;
    el.quietZoneBanner.classList.remove('hidden');
    const tick = () => {
      const left = Math.max(0, endAt - Date.now());
      if (left <= 0) {
        clearInterval(quietCountdownInterval);
        el.quietZoneBanner.classList.add('hidden');
        return;
      }
      const totalSec = Math.ceil(left / 1000);
      el.quietZoneTimer.textContent = `${String(Math.floor(totalSec / 60)).padStart(2, '0')}:${String(totalSec % 60).padStart(2, '0')}`;
    };
    tick();
    quietCountdownInterval = setInterval(tick, 1000);
  }

  // 0ms Instant Hydration + Smooth Rolling Counter
  let displayedOnlineVal = null;
  let countAnimFrame = null;

  function setOnlineText(num) {
    const formatted = num.toLocaleString();
    el.onlineCount.textContent = formatted;
    el.chatOnlineCount.textContent = formatted;
  }

  const cachedOnline = parseInt(localStorage.getItem('tsbd_last_online') || '', 10);
  if (cachedOnline >= 9100 && cachedOnline <= 25000) {
    displayedOnlineVal = cachedOnline;
    setOnlineText(cachedOnline);
  } else {
    displayedOnlineVal = 10200 + Math.floor(Math.random() * 900);
    setOnlineText(displayedOnlineVal);
  }

  function animateOnlineCount(target) {
    if (typeof target !== 'number' || Number.isNaN(target)) return;
    localStorage.setItem('tsbd_last_online', String(target));
    if (displayedOnlineVal === target) return;
    cancelAnimationFrame(countAnimFrame);
    const startVal = displayedOnlineVal;
    const diff = target - startVal;
    const duration = Math.min(1800, Math.max(550, Math.abs(diff) * 5));
    const startTime = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      displayedOnlineVal = Math.round(startVal + diff * (1 - Math.pow(1 - p, 3)));
      setOnlineText(displayedOnlineVal);
      if (p < 1) countAnimFrame = requestAnimationFrame(step);
      else {
        displayedOnlineVal = target;
        setOnlineText(target);
      }
    };
    countAnimFrame = requestAnimationFrame(step);
  }

  // Socket events
  socket.on('disconnect', () => {
    if (chatState === 'connected') {
      chatState = 'disconnected';
      setChatInputEnabled(false);
      el.statusDot.className = 'status-mini-dot disconnected';
      el.chatStatusTitle.textContent = 'Reconnecting...';
    }
  });

  socket.on('connect', () => {
    if (chatState === 'searching') {
      socket.emit('find_stranger', { region: selectedRegion, interests });
    }
  });

  socket.on('stats', (data) => {
    if (data && typeof data.online === 'number') animateOnlineCount(data.online);
  });

  socket.on('matched', (data) => {
    chatState = 'connected';
    resetSkipConfirm();
    sessionLog = [];
    el.messagesList.innerHTML = '';
    el.typingIndicator.classList.add('hidden');
    el.searchingState.classList.add('hidden');
    el.messagesList.classList.remove('hidden');
    el.statusDot.className = 'status-mini-dot connected';
    setChatInputEnabled(true);
    updateDynamicStatusText();

    appendSystemMessage(t('matchedNotice'), 'accent');
    if (data && Array.isArray(data.sharedInterests) && data.sharedInterests.length > 0) {
      appendSystemMessage(`${t('matchedShared')} ${data.sharedInterests.map((s) => '#' + s).join(', ')}`, 'accent');
    }
    playTone(720, 0.1);
  });

  socket.on('receive_message', (data) => {
    if (chatState !== 'connected') return;
    el.typingIndicator.classList.add('hidden');
    appendMessage('stranger', data.text, data.timestamp);
    playTone(520, 0.08);
  });

  socket.on('partner_typing', (isTyping) => {
    if (chatState !== 'connected') return;
    el.typingIndicator.classList.toggle('hidden', !isTyping);
    if (isTyping) scrollToBottom();
  });

  socket.on('partner_disconnected', () => {
    if (chatState !== 'connected') return;
    chatState = 'disconnected';
    resetSkipConfirm();
    el.typingIndicator.classList.add('hidden');
    el.statusDot.className = 'status-mini-dot disconnected';
    setChatInputEnabled(false);
    updateDynamicStatusText();
    appendSystemMessage(t('strangerLeft'), 'warn');
    appendDisconnectedCTA();
    playTone(320, 0.12);
  });

  socket.on('system_warning', (data = {}) => {
    if (data.clientMsgId) {
      const blockedEl = el.messagesList.querySelector(`[data-msg-id="${data.clientMsgId}"]`);
      if (blockedEl) blockedEl.remove();
    }
    if (data.code === 'rate_limit') appendSystemMessage(t('warnRateLimit'), 'warn');
    else if (data.code === 'profanity') appendSystemMessage(t('warnProfanity'), 'warn');
  });

  socket.on('report_confirmed', () => {
    chatState = 'disconnected';
    el.typingIndicator.classList.add('hidden');
    el.statusDot.className = 'status-mini-dot disconnected';
    setChatInputEnabled(false);
    updateDynamicStatusText();
    appendSystemMessage(t('reportSent'), 'warn');
    appendDisconnectedCTA();
  });

  socket.on('quiet_zone', (data = {}) => {
    startQuietZoneCountdown(data.remainingMs || 300000);
    if (chatState !== 'lobby') {
      chatState = 'lobby';
      showScreen('landing');
    }
  });

  // Navigation & Setup listeners
  const openSetup = () => {
    chatState = 'setup';
    showScreen('setup');
  };
  el.goToSetupBtn.addEventListener('click', openSetup);
  el.goToSetupArrowBtn.addEventListener('click', openSetup);
  el.backToHomeBtn.addEventListener('click', () => {
    chatState = 'lobby';
    showScreen('landing');
  });

  el.regionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      el.regionBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedRegion = btn.getAttribute('data-region');
      updateDynamicStatusText();
    });
  });

  el.toggleInterestsBtn.addEventListener('click', () => {
    const isHidden = el.interestsDrawer.classList.toggle('hidden');
    if (!isHidden) el.interestInput.focus();
  });

  el.interestInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addInterest(el.interestInput.value);
      el.interestInput.value = '';
    } else if (e.key === 'Backspace' && !el.interestInput.value && interests.length) {
      interests.pop();
      renderTags();
    }
  });

  el.quickChips.forEach((chip) => {
    chip.addEventListener('click', () => addInterest(chip.getAttribute('data-tag')));
  });

  // Start chatting from Setup → triggers 18+ popup!
  el.startFromSetupBtn.addEventListener('click', requestStartChatting);

  // 18+ Popup listeners
  const closeAgePopup = () => el.agePopupModal.classList.add('hidden');
  el.closeAgePopupBtn.addEventListener('click', closeAgePopup);
  el.cancelAgePopupBtn.addEventListener('click', closeAgePopup);
  el.ageConfirmCheckbox.addEventListener('change', () => {
    if (el.ageConfirmCheckbox.checked) el.agePopupError.classList.add('hidden');
  });
  el.confirmAgeBtn.addEventListener('click', () => {
    if (!el.ageConfirmCheckbox.checked) {
      el.agePopupError.classList.remove('hidden');
      return;
    }
    ageVerified = true;
    sessionStorage.setItem('tsbd_age_ok', 'true');
    closeAgePopup();
    beginMatchmaking();
  });

  // Theme & Language toggles
  el.langToggle.addEventListener('click', () => {
    lang = lang === 'en' ? 'bn' : 'en';
    applyLanguage();
  });
  el.themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });

  // 3-Dot Chat Menu
  el.chatMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const hidden = el.chatMenuDropdown.classList.toggle('hidden');
    el.chatMenuBtn.setAttribute('aria-expanded', String(!hidden));
  });
  document.addEventListener('click', (e) => {
    if (!el.chatMenuDropdown.contains(e.target) && !el.chatMenuBtn.contains(e.target)) {
      el.chatMenuDropdown.classList.add('hidden');
      el.chatMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  el.menuEndChat.addEventListener('click', returnToLanding);
  el.menuBlock.addEventListener('click', () => {
    el.chatMenuDropdown.classList.add('hidden');
    beginMatchmaking();
  });
  el.menuReport.addEventListener('click', () => {
    el.chatMenuDropdown.classList.add('hidden');
    if (chatState === 'connected') el.reportModal.classList.remove('hidden');
  });
  el.menuSaveChat.addEventListener('click', () => {
    el.chatMenuDropdown.classList.add('hidden');
    if (!sessionLog.length) return;
    const blob = new Blob([sessionLog.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `twostrangersbd-chat-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });
  el.menuSoundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    applySoundUI();
    if (soundEnabled) playTone(660, 0.08);
  });
  el.menuThemeRow.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });

  el.cancelSearchBtn.addEventListener('click', () => {
    socket.emit('cancel_search');
    chatState = 'setup';
    showScreen('setup');
  });
  el.nextBtn.addEventListener('click', handleNextClick);

  // Composer
  let msgSeq = 0;
  function resizeComposer() {
    el.messageInput.style.height = 'auto';
    el.messageInput.style.height = Math.min(el.messageInput.scrollHeight, 110) + 'px';
    el.messageInput.classList.toggle('has-scroll', el.messageInput.scrollHeight > 110);
  }

  el.chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (chatState !== 'connected') return;
    const text = el.messageInput.value.trim();
    if (!text) return;

    const clientMsgId = `m_${Date.now()}_${++msgSeq}`;
    appendMessage('me', text, Date.now(), clientMsgId);
    socket.emit('send_message', { text, clientMsgId });
    el.messageInput.value = '';
    resizeComposer();

    if (isCurrentlyTyping) {
      isCurrentlyTyping = false;
      socket.emit('typing', false);
    }
  });

  el.messageInput.addEventListener('input', () => {
    resizeComposer();
    if (chatState !== 'connected') return;
    if (!isCurrentlyTyping) {
      isCurrentlyTyping = true;
      socket.emit('typing', true);
    }
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      isCurrentlyTyping = false;
      socket.emit('typing', false);
    }, 1400);
  });

  el.messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      el.chatForm.requestSubmit();
    }
  });

  el.icebreakerBtn.addEventListener('click', () => {
    if (chatState !== 'connected') return;
    const pool = ICEBREAKERS[lang] || ICEBREAKERS.en;
    el.messageInput.value = pool[Math.floor(Math.random() * pool.length)];
    el.messageInput.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!el.agePopupModal.classList.contains('hidden')) return closeAgePopup();
      if (!el.reportModal.classList.contains('hidden')) return el.reportModal.classList.add('hidden');
      if (chatState === 'connected' || chatState === 'disconnected') handleNextClick();
    }
  });

  const closeReport = () => el.reportModal.classList.add('hidden');
  el.closeReportBtn.addEventListener('click', closeReport);
  el.cancelReportBtn.addEventListener('click', closeReport);
  el.submitReportBtn.addEventListener('click', () => {
    const selected = document.querySelector('input[name="reportReason"]:checked');
    socket.emit('report_stranger', { reason: selected ? selected.value : 'other' });
    closeReport();
  });

  applyTheme();
  applyLanguage();
})();
