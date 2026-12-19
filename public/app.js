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
      eyebrow: '1-on-1 Ephemeral Text Chat · 18+',
      heroTitle: 'Real conversations with someone new.',
      heroSubtitle: 'Connect instantly across Bangladesh and worldwide. No signup, no profile, and every chat disappears when you leave.',
      regionBD: 'Bangladesh',
      regionGlobal: 'Worldwide',
      startChatting: 'Start chatting now',
      rulesNote: 'Must be 18+ to chat. By continuing you agree to our',
      communityGuidelines: 'Community Guidelines',
      privacyPolicy: 'Privacy Policy',
      termsOfUse: 'Terms of Use',
      feat1Title: 'Zero Friction Pairing',
      feat1Desc: 'No email, phone number, or registration. Open the page and meet someone new in seconds.',
      feat2Title: 'Never Stored',
      feat2Desc: 'Messages exist only during your active session and vanish completely once either side disconnects.',
      feat3Title: 'Safe & Respectful',
      feat3Desc: 'Smart safety warnings, instant reporting, and Quiet Zone timeouts keep conversations civil.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Is Two Strangers BD free and do I need to sign up?',
      faq1A: 'Yes, Two Strangers BD is 100% free. No account, email, or phone number is required.',
      faq2Q: 'Are my chat messages saved anywhere?',
      faq2A: 'No. All messages are temporary and deleted immediately when you leave the chat.',
      faq3Q: 'Can I chat in Bangla and match with people in Bangladesh or worldwide?',
      faq3A: 'Yes! Pick Bangladesh or Worldwide right on the home screen, and switch between English and বাংলা anytime.',
      faq4Q: 'How does safety & reporting work?',
      faq4A: 'Our filter blocks restricted words with a warning, and you can click Report anytime to disconnect and protect the community.',
      report: 'Report',
      next: 'Next',
      confirmNext: 'Sure?',
      stop: 'Stop',
      lookingForStranger: 'Finding someone for you...',
      searchingSub: 'Matching you with a stranger right now.',
      cancel: 'Cancel',
      strangerTyping: 'Stranger is typing...',
      rulesModalTitle: '18+ & Community Guidelines',
      rulesIntro: 'To keep Two Strangers BD safe and respectful, please agree to these rules:',
      rule1: '<strong>18+ Only:</strong> You must be at least 18 years old.',
      rule2: '<strong>Be Respectful:</strong> No harassment, hate speech, or abuse.',
      rule3: '<strong>No Spam:</strong> No scams, explicit content, or link spamming.',
      rule4: '<strong>Protect Privacy:</strong> Never share passwords, phone numbers, or personal info.',
      agreeAndContinue: 'I am 18+ & I Agree',
      reportModalTitle: 'Report & Disconnect',
      reportDesc: 'Select a reason. This will immediately end your current chat.',
      reasonHarassment: 'Harassment or Hate Speech',
      reasonNSFW: 'Inappropriate / Sexual Content',
      reasonSpam: 'Spam or Scam Links',
      reasonUnderage: 'Underage User',
      submitReport: 'Report & Leave',
      statusSearching: 'Searching for a stranger...',
      statusConnected: 'Connected with a Stranger',
      statusDisconnected: 'Stranger disconnected',
      matchedNotice: 'You are now chatting with a random stranger. Say hi!',
      matchedShared: 'Shared topics:',
      strangerLeft: 'Stranger has disconnected.',
      reportSent: 'Report submitted. You have been disconnected.',
      warnRateLimit: 'You are sending messages too fast. Please slow down.',
      warnProfanity: 'Warning: Your message was not sent because it contains restricted words. Please keep the chat respectful.',
      findNewStranger: 'Find New Stranger',
      inputPlaceholder: 'Write a message...',
      inputPlaceholderOff: 'Chat ended. Click Next to meet someone new.'
    },
    bn: {
      online: 'অনলাইন',
      quietZoneMsg: 'রিপোর্টের কারণে আপনি সাময়িকভাবে Quiet Zone-এ আছেন।',
      eyebrow: '১-অন-১ বেনামী টেক্সট চ্যাট · ১৮+',
      heroTitle: 'নতুন কারো সাথে প্রাণবন্ত আড্ডা দিন।',
      heroSubtitle: 'বাংলাদেশ ও বিশ্বব্যাপী তাৎক্ষণিকভাবে যুক্ত হোন। কোনো সাইন-আপ নেই, কোনো হিস্ট্রি সেভ হয় না।',
      regionBD: 'বাংলাদেশ',
      regionGlobal: 'বিশ্বব্যাপী',
      startChatting: 'এখনই চ্যাট শুরু করুন',
      rulesNote: 'ব্যবহার করতে বয়স ১৮+ হতে হবে। চালিয়ে যাওয়ার মাধ্যমে আপনি মানছেন আমাদের',
      communityGuidelines: 'কমিউনিটি গাইডলাইন',
      privacyPolicy: 'প্রাইভেসি পলিসি',
      termsOfUse: 'ব্যবহারের শর্তাবলী',
      feat1Title: 'তাৎক্ষণিক ম্যাচিং',
      feat1Desc: 'কোনো ইমেইল, ফোন নম্বর বা রেজিস্ট্রেশন ছাড়াই কয়েক সেকেন্ডে নতুন কারো সাথে যুক্ত হোন।',
      feat2Title: 'কখনো সেভ হয় না',
      feat2Desc: 'চ্যাট শেষ হলেই সব মেসেজ স্থায়ীভাবে মুছে যায়—কোনো ডেটাবেসে রাখা হয় না।',
      feat3Title: 'নিরাপদ ও মডারেটেড',
      feat3Desc: 'স্মার্ট ওয়ার্নিং ফিল্টার, তাৎক্ষণিক রিপোর্ট ও Quiet Zone ব্যবস্থা পরিবেশ নিরাপদ রাখে।',
      faqTitle: 'সাধারণ জিজ্ঞাসা (FAQ)',
      faq1Q: 'Two Strangers BD কি ফ্রি এবং সাইন-আপ লাগে?',
      faq1A: 'হ্যাঁ, এটি ১০০% ফ্রি। কোনো অ্যাকাউন্ট, ইমেইল বা ফোন নম্বর লাগে না।',
      faq2Q: 'আমার মেসেজ কি কোথাও সেভ থাকে?',
      faq2A: 'না। চ্যাট শেষ হলেই সব মেসেজ সাথে সাথে মুছে যায়।',
      faq3Q: 'বাংলায় এবং বাংলাদেশ বা বিশ্বব্যাপী চ্যাট করা যাবে?',
      faq3A: 'হ্যাঁ! হোমপেজ থেকেই বাংলাদেশ বা বিশ্বব্যাপী সিলেক্ট করতে এবং বাংলা/ইংরেজি ভাষা বদলাতে পারবেন।',
      faq4Q: 'নিরাপত্তা ও রিপোর্ট সিস্টেম কীভাবে কাজ করে?',
      faq4A: 'আপত্তিকর শব্দে ওয়ার্নিং দিয়ে মেসেজ ব্লক করা হয় এবং যেকোনো সময় Report বাটনে ক্লিক করে চ্যাট বন্ধ করা যায়।',
      report: 'রিপোর্ট',
      next: 'পরবর্তী',
      confirmNext: 'নিশ্চিত?',
      stop: 'বন্ধ',
      lookingForStranger: 'আপনার জন্য কাউকে খোঁজা হচ্ছে...',
      searchingSub: 'অপেক্ষা করুন, খুব শীঘ্রই সংযোগ হচ্ছে।',
      cancel: 'বাতিল',
      strangerTyping: 'অপরিচিত ব্যক্তি টাইপ করছেন...',
      rulesModalTitle: '১৮+ এবং কমিউনিটি গাইডলাইন',
      rulesIntro: 'Two Strangers BD সবার জন্য নিরাপদ রাখতে নিচের নিয়মগুলো মেনে চলুন:',
      rule1: '<strong>শুধুমাত্র ১৮+:</strong> আপনার বয়স কমপক্ষে ১৮ বছর হতে হবে।',
      rule2: '<strong>সম্মানজনক আচরণ:</strong> কোনো হয়রানি বা গালিগালাজ করা যাবে না।',
      rule3: '<strong>স্প্যাম নিষিদ্ধ:</strong> স্ক্যাম, অশ্লীল কনটেন্ট বা স্প্যাম লিংক নিষিদ্ধ।',
      rule4: '<strong>গোপনীয়তা রক্ষা:</strong> কখনো পাসওয়ার্ড, ফোন নম্বর বা ব্যক্তিগত তথ্য দেবেন না।',
      agreeAndContinue: 'আমার বয়স ১৮+ এবং আমি সম্মত',
      reportModalTitle: 'রিপোর্ট করুন এবং বিচ্ছিন্ন হোন',
      reportDesc: 'রিপোর্টের কারণ নির্বাচন করুন। এতে বর্তমান চ্যাট সাথে সাথে বন্ধ হবে।',
      reasonHarassment: 'হয়রানি বা অশালীন ভাষা',
      reasonNSFW: 'অশ্লীল / অনুপযুক্ত কনটেন্ট',
      reasonSpam: 'স্প্যাম বা স্ক্যাম লিংক',
      reasonUnderage: 'অপ্রাপ্তবয়স্ক ব্যবহারকারী',
      submitReport: 'রিপোর্ট ও বিদায়',
      statusSearching: 'অপরিচিত কাউকে খোঁজা হচ্ছে...',
      statusConnected: 'অপরিচিত ব্যক্তির সাথে যুক্ত',
      statusDisconnected: 'সংযোগ বিচ্ছিন্ন হয়েছে',
      matchedNotice: 'একজন অপরিচিত ব্যক্তির সাথে সংযোগ হয়েছে। হ্যালো বলুন!',
      matchedShared: 'কমন টপিক:',
      strangerLeft: 'অপরিচিত ব্যক্তি চ্যাট ছেড়ে চলে গেছেন।',
      reportSent: 'রিপোর্ট জমা হয়েছে এবং চ্যাট বিচ্ছিন্ন করা হয়েছে।',
      warnRateLimit: 'আপনি খুব দ্রুত মেসেজ পাঠাচ্ছেন। একটু ধীরে লিখুন।',
      warnProfanity: 'সতর্কবার্তা: আপত্তিকর শব্দ থাকায় আপনার মেসেজটি পাঠানো হয়নি। অনুগ্রহ করে শালীন ভাষা ব্যবহার করুন।',
      findNewStranger: 'নতুন কাউকে খুঁজুন',
      inputPlaceholder: 'মেসেজ লিখুন...',
      inputPlaceholderOff: 'চ্যাট শেষ। নতুন কাউকে খুঁজতে "পরবর্তী" ক্লিক করুন।'
    }
  };

  const ICEBREAKERS = {
    en: [
      'Hey! How is your day going?',
      'Tea or coffee — which team are you on?',
      'What movie or series would you recommend?',
      'Night owl or early bird?',
      'What song is on repeat for you lately?'
    ],
    bn: [
      'হ্যালো! দিনকাল কেমন যাচ্ছে?',
      'চা নাকি কফি — কোনটা বেশি পছন্দ?',
      'সম্প্রতি দেখা সবচেয়ে ভালো মুভি বা সিরিজ কোনটা?',
      'রাত জাগা মানুষ নাকি সকালের পাখি?',
      'বৃষ্টির দিনে খিচুড়ি নাকি ঝালমুড়ি?'
    ]
  };

  let lang = localStorage.getItem('tsbd_lang') || 'en';
  let theme = localStorage.getItem('tsbd_theme') || 'light';
  let soundEnabled = localStorage.getItem('tsbd_sound') !== 'false';
  let rulesAccepted = localStorage.getItem('tsbd_rules_v1') === 'true';

  let selectedRegion = 'bd';
  let interests = [];
  let chatState = 'lobby';
  let skipConfirmPending = false;
  let skipConfirmTimeout = null;
  let typingTimeout = null;
  let isCurrentlyTyping = false;
  let quietCountdownInterval = null;
  let pendingStartAfterRules = false;

  const el = {
    brandHome: document.getElementById('brandHome'),
    onlineCount: document.getElementById('onlineCount'),
    langToggle: document.getElementById('langToggle'),
    langLabel: document.getElementById('langLabel'),
    soundToggle: document.getElementById('soundToggle'),
    soundEmoji: document.getElementById('soundEmoji'),
    themeToggle: document.getElementById('themeToggle'),
    sunIcon: document.getElementById('sunIcon'),
    moonIcon: document.getElementById('moonIcon'),
    quietZoneBanner: document.getElementById('quietZoneBanner'),
    quietZoneTimer: document.getElementById('quietZoneTimer'),

    landingView: document.getElementById('landingView'),
    chatView: document.getElementById('chatView'),

    regionBtns: document.querySelectorAll('.region-btn'),
    interestInput: document.getElementById('interestInput'),
    tagsList: document.getElementById('tagsList'),
    quickChips: document.querySelectorAll('.chip'),
    startChatBtn: document.getElementById('startChatBtn'),
    openRulesBtn: document.getElementById('openRulesBtn'),

    statusDot: document.getElementById('statusDot'),
    chatStatusTitle: document.getElementById('chatStatusTitle'),
    chatStatusSub: document.getElementById('chatStatusSub'),
    reportBtn: document.getElementById('reportBtn'),
    nextBtn: document.getElementById('nextBtn'),
    nextBtnText: document.getElementById('nextBtnText'),
    leaveBtn: document.getElementById('leaveBtn'),

    chatBody: document.getElementById('chatBody'),
    searchingState: document.getElementById('searchingState'),
    cancelSearchBtn: document.getElementById('cancelSearchBtn'),
    messagesList: document.getElementById('messagesList'),
    typingIndicator: document.getElementById('typingIndicator'),

    chatForm: document.getElementById('chatForm'),
    icebreakerBtn: document.getElementById('icebreakerBtn'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),

    rulesModal: document.getElementById('rulesModal'),
    closeRulesBtn: document.getElementById('closeRulesBtn'),
    acceptRulesBtn: document.getElementById('acceptRulesBtn'),

    reportModal: document.getElementById('reportModal'),
    closeReportBtn: document.getElementById('closeReportBtn'),
    cancelReportBtn: document.getElementById('cancelReportBtn'),
    submitReportBtn: document.getElementById('submitReportBtn')
  };

  let audioCtx = null;
  function playTone(freq = 620, duration = 0.08) {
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
    el.soundEmoji.textContent = soundEnabled ? '🔔' : '🔕';
    localStorage.setItem('tsbd_sound', String(soundEnabled));
  }

  function updateDynamicStatusText() {
    const regionText = selectedRegion === 'bd' ? t('regionBD') : t('regionGlobal');
    el.chatStatusSub.textContent = interests.length
      ? `${regionText} · ${interests.map((i) => '#' + i).join(' ')}`
      : regionText;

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

  function showView(view) {
    const isLobby = view === 'lobby';
    el.landingView.classList.toggle('hidden', !isLobby);
    el.chatView.classList.toggle('hidden', isLobby);
  }

  function setChatInputEnabled(enabled) {
    el.messageInput.disabled = !enabled;
    el.sendBtn.disabled = !enabled;
    el.icebreakerBtn.disabled = !enabled;
    el.reportBtn.disabled = !enabled;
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
    btn.className = 'btn-start-cta modal-cta';
    btn.style.padding = '0 22px';
    btn.textContent = t('findNewStranger');
    btn.addEventListener('click', startSearching);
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

  function startSearching() {
    if (el.interestInput.value.trim()) {
      addInterest(el.interestInput.value);
      el.interestInput.value = '';
    }
    if (!rulesAccepted) {
      pendingStartAfterRules = true;
      el.rulesModal.classList.remove('hidden');
      return;
    }

    resetSkipConfirm();
    el.messagesList.innerHTML = '';
    el.typingIndicator.classList.add('hidden');
    chatState = 'searching';
    showView('chat');

    el.searchingState.classList.remove('hidden');
    el.messagesList.classList.add('hidden');
    el.statusDot.className = 'status-dot';
    setChatInputEnabled(false);
    updateDynamicStatusText();

    socket.emit('find_stranger', { region: selectedRegion, interests });
  }

  function returnToLobby() {
    resetSkipConfirm();
    socket.emit('leave_chat');
    chatState = 'lobby';
    showView('lobby');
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
    startSearching();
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

  // 0ms Instant Hydration + Smooth Rolling Online Counter
  let displayedOnlineVal = null;
  let countAnimFrame = null;
  const cachedOnline = parseInt(localStorage.getItem('tsbd_last_online') || '', 10);
  if (cachedOnline >= 9100 && cachedOnline <= 25000) {
    displayedOnlineVal = cachedOnline;
    el.onlineCount.textContent = cachedOnline.toLocaleString();
  } else {
    displayedOnlineVal = 10200 + Math.floor(Math.random() * 900);
    el.onlineCount.textContent = displayedOnlineVal.toLocaleString();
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
      el.onlineCount.textContent = displayedOnlineVal.toLocaleString();
      if (p < 1) countAnimFrame = requestAnimationFrame(step);
      else {
        displayedOnlineVal = target;
        el.onlineCount.textContent = target.toLocaleString();
      }
    };
    countAnimFrame = requestAnimationFrame(step);
  }

  socket.on('disconnect', () => {
    if (chatState === 'connected') {
      chatState = 'disconnected';
      setChatInputEnabled(false);
      el.statusDot.className = 'status-dot disconnected';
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
    el.messagesList.innerHTML = '';
    el.typingIndicator.classList.add('hidden');
    el.searchingState.classList.add('hidden');
    el.messagesList.classList.remove('hidden');
    el.statusDot.className = 'status-dot connected';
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
    el.statusDot.className = 'status-dot disconnected';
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
    el.statusDot.className = 'status-dot disconnected';
    setChatInputEnabled(false);
    updateDynamicStatusText();
    appendSystemMessage(t('reportSent'), 'warn');
    appendDisconnectedCTA();
  });

  socket.on('quiet_zone', (data = {}) => {
    startQuietZoneCountdown(data.remainingMs || 300000);
    if (chatState !== 'lobby') {
      chatState = 'lobby';
      showView('lobby');
    }
  });

  // UI Listeners
  el.brandHome.addEventListener('click', (e) => {
    e.preventDefault();
    if (chatState !== 'lobby') returnToLobby();
  });

  el.langToggle.addEventListener('click', () => {
    lang = lang === 'en' ? 'bn' : 'en';
    applyLanguage();
  });

  el.themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });

  el.soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    applySoundUI();
    if (soundEnabled) playTone(660, 0.08);
  });

  el.regionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      el.regionBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedRegion = btn.getAttribute('data-region');
      updateDynamicStatusText();
    });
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

  el.startChatBtn.addEventListener('click', startSearching);
  el.cancelSearchBtn.addEventListener('click', () => {
    socket.emit('cancel_search');
    chatState = 'lobby';
    showView('lobby');
  });
  el.nextBtn.addEventListener('click', handleNextClick);
  el.leaveBtn.addEventListener('click', returnToLobby);

  let msgSeq = 0;
  function resizeComposer() {
    el.messageInput.style.height = 'auto';
    el.messageInput.style.height = Math.min(el.messageInput.scrollHeight, 120) + 'px';
    el.messageInput.classList.toggle('has-scroll', el.messageInput.scrollHeight > 120);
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
      if (!el.rulesModal.classList.contains('hidden')) return el.rulesModal.classList.add('hidden');
      if (!el.reportModal.classList.contains('hidden')) return el.reportModal.classList.add('hidden');
      if (chatState === 'connected' || chatState === 'disconnected') handleNextClick();
    }
  });

  el.openRulesBtn.addEventListener('click', () => {
    pendingStartAfterRules = false;
    el.rulesModal.classList.remove('hidden');
  });
  el.closeRulesBtn.addEventListener('click', () => {
    pendingStartAfterRules = false;
    el.rulesModal.classList.add('hidden');
  });
  el.acceptRulesBtn.addEventListener('click', () => {
    rulesAccepted = true;
    localStorage.setItem('tsbd_rules_v1', 'true');
    el.rulesModal.classList.add('hidden');
    if (pendingStartAfterRules) {
      pendingStartAfterRules = false;
      startSearching();
    }
  });

  el.reportBtn.addEventListener('click', () => {
    if (chatState === 'connected') el.reportModal.classList.remove('hidden');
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
  applySoundUI();
  applyLanguage();
})();
