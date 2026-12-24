import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Shuffle, Sparkles, Trophy, Flame, Heart, Volume2, VolumeX, Moon, Sun, Check, X, Zap, Award, BookOpen, Layers, HelpCircle, Timer, ArrowRight, BarChart2, CheckCircle2, AlertCircle, CheckCircle, Send, Bot, Settings, Lightbulb, User, AlertTriangle, Users, RotateCcw } from 'lucide-react';

// ==========================================
// ENGLISH VOCABULARY DATABASE (39 WORDS)
// ==========================================
const VOCAB_CATEGORIES = [{
  id: 'all',
  label: 'Tất cả',
  desc: 'Toàn bộ bộ từ'
}, {
  id: 'verbs',
  label: 'Hành động',
  desc: 'Di chuyển & thao tác'
}, {
  id: 'house',
  label: 'Sắp xếp & Dọn dẹp',
  desc: 'Vệ sinh & bố trí'
}, {
  id: 'nouns',
  label: 'Danh từ & Dễ nhầm',
  desc: 'Đồ vật & từ gần giống'
}];
const ALL_VOCAB = [
// Hành động & Di chuyển (14 từ)
{
  id: 'v1',
  category: 'verbs',
  word: 'pull',
  ipa: '/pʊl/',
  meaning: 'kéo',
  sentence: 'Please pull the door to open it.',
  translation: 'Làm ơn kéo cửa để mở.'
}, {
  id: 'v2',
  category: 'verbs',
  word: 'pulling',
  ipa: '/ˈpʊlɪŋ/',
  meaning: 'đang kéo',
  sentence: 'A worker is pulling a heavy cart.',
  translation: 'Một công nhân đang kéo chiếc xe đẩy nặng.'
}, {
  id: 'v3',
  category: 'verbs',
  word: 'push',
  ipa: '/pʊʃ/',
  meaning: 'đẩy',
  sentence: 'Push the button to start the machine.',
  translation: 'Đẩy/nhấn nút để khởi động máy.'
}, {
  id: 'v4',
  category: 'verbs',
  word: 'lie',
  ipa: '/laɪ/',
  meaning: 'nằm',
  sentence: 'I like to lie on the sofa after work.',
  translation: 'Tôi thích nằm trên ghế sofa sau giờ làm.'
}, {
  id: 'v5',
  category: 'verbs',
  word: 'lying',
  ipa: '/ˈlaɪɪŋ/',
  meaning: 'đang nằm',
  sentence: 'Some boxes are lying on the floor.',
  translation: 'Một vài chiếc hộp đang nằm trên sàn.'
}, {
  id: 'v6',
  category: 'verbs',
  word: 'lie on',
  ipa: '/laɪ ɑːn/',
  meaning: 'nằm trên',
  sentence: 'The books lie on the top shelf.',
  translation: 'Những quyển sách nằm trên kệ trên cùng.'
}, {
  id: 'v7',
  category: 'verbs',
  word: 'repair',
  ipa: '/rɪˈper/',
  meaning: 'sửa chữa',
  sentence: 'A technician is going to repair the car.',
  translation: 'Một kỹ thuật viên sắp sửa chữa chiếc ô tô.'
}, {
  id: 'v8',
  category: 'verbs',
  word: 'ride',
  ipa: '/raɪd/',
  meaning: 'đi, cưỡi',
  sentence: 'She loves to ride a bicycle to the park.',
  translation: 'Cô ấy thích đi xe đạp đến công viên.'
}, {
  id: 'v9',
  category: 'verbs',
  word: 'park',
  ipa: '/pɑːrk/',
  meaning: 'đỗ xe',
  sentence: 'You can park your car near the counter.',
  translation: 'Bạn có thể đỗ xe gần quầy.'
}, {
  id: 'v10',
  category: 'verbs',
  word: 'drive',
  ipa: '/draɪv/',
  meaning: 'lái xe',
  sentence: 'He knows how to drive a delivery truck.',
  translation: 'Anh ấy biết cách lái xe tải giao hàng.'
}, {
  id: 'v11',
  category: 'verbs',
  word: 'driving',
  ipa: '/ˈdraɪvɪŋ/',
  meaning: 'đang lái xe',
  sentence: 'She is driving along the main road.',
  translation: 'Cô ấy đang lái xe dọc theo con đường chính.'
}, {
  id: 'v12',
  category: 'verbs',
  word: 'carry',
  ipa: '/ˈkæri/',
  meaning: 'mang, vác',
  sentence: 'He is trying to carry a large suitcase.',
  translation: 'Anh ấy đang cố mang một chiếc vali lớn.'
}, {
  id: 'v13',
  category: 'verbs',
  word: 'weave',
  ipa: '/wiːv/',
  meaning: 'dệt',
  sentence: 'The artisans weave baskets by hand.',
  translation: 'Các nghệ nhân dệt/đan giỏ bằng tay.'
}, {
  id: 'v14',
  category: 'verbs',
  word: 'examining',
  ipa: '/ɪɡˈzæmɪnɪŋ/',
  meaning: 'đang kiểm tra',
  sentence: 'The woman is examining a document carefully.',
  translation: 'Người phụ nữ đang kiểm tra kỹ một tài liệu.'
},
// Sắp xếp & Dọn dẹp (17 từ)
{
  id: 'h1',
  category: 'house',
  word: 'stack',
  ipa: '/stæk/',
  meaning: 'xếp chồng',
  sentence: 'They stack the chairs against the wall.',
  translation: 'Họ xếp chồng những chiếc ghế dựa vào tường.'
}, {
  id: 'h2',
  category: 'house',
  word: 'wipe',
  ipa: '/waɪp/',
  meaning: 'lau, lau chùi',
  sentence: 'Please wipe the table after lunch.',
  translation: 'Vui lòng lau bàn sau bữa trưa.'
}, {
  id: 'h3',
  category: 'house',
  word: 'wiping',
  ipa: '/ˈwaɪpɪŋ/',
  meaning: 'đang lau',
  sentence: 'A waiter is wiping the counter with a cloth.',
  translation: 'Một nhân viên phục vụ đang lau quầy bằng khăn.'
}, {
  id: 'h4',
  category: 'house',
  word: 'wear',
  ipa: '/wer/',
  meaning: 'mặc, đeo',
  sentence: 'Workers must wear safety helmets here.',
  translation: 'Công nhân phải đội mũ bảo hộ ở đây.'
}, {
  id: 'h5',
  category: 'house',
  word: 'spread',
  ipa: '/spred/',
  meaning: 'trải, trải rộng',
  sentence: 'She spread a blanket on the grass.',
  translation: 'Cô ấy trải một tấm chăn trên cỏ.'
}, {
  id: 'h6',
  category: 'house',
  word: 'arrange',
  ipa: '/əˈreɪndʒ/',
  meaning: 'sắp xếp',
  sentence: "Let's arrange the flowers in the vase.",
  translation: 'Hãy sắp xếp hoa vào bình nhé.'
}, {
  id: 'h7',
  category: 'house',
  word: 'place',
  ipa: '/pleɪs/',
  meaning: 'đặt, vị trí',
  sentence: 'Please place your mug on the desk.',
  translation: 'Vui lòng đặt cái cốc của bạn lên bàn.',
  note: 'Đồng nghĩa với position'
}, {
  id: 'h8',
  category: 'house',
  word: 'position',
  ipa: '/pəˈzɪʃən/',
  meaning: 'vị trí',
  sentence: 'Move the chair to a better position.',
  translation: 'Di chuyển chiếc ghế sang một vị trí tốt hơn.',
  note: 'Đồng nghĩa với place'
}, {
  id: 'h9',
  category: 'house',
  word: 'post',
  ipa: '/poʊst/',
  meaning: 'đăng, dán',
  sentence: 'They will post the schedule on the board.',
  translation: 'Họ sẽ dán lịch trình lên bảng.'
}, {
  id: 'h10',
  category: 'house',
  word: 'posting a notice',
  ipa: '/ˈpoʊstɪŋ ə ˈnoʊtɪs/',
  meaning: 'đang dán thông báo',
  sentence: 'A man is posting a notice on the wall.',
  translation: 'Một người đàn ông đang dán thông báo lên tường.'
}, {
  id: 'h11',
  category: 'house',
  word: 'wrap',
  ipa: '/ræp/',
  meaning: 'bọc, gói',
  sentence: 'Could you wrap this gift for me?',
  translation: 'Bạn có thể gói món quà này giúp tôi không?',
  note: 'Tránh nhầm với wrong /rɔːŋ/ (sai, nhầm)'
}, {
  id: 'h12',
  category: 'house',
  word: 'wrapping',
  ipa: '/ˈræpɪŋ/',
  meaning: 'đang bọc',
  sentence: 'The clerk is wrapping a box at the counter.',
  translation: 'Nhân viên đang bọc một chiếc hộp tại quầy.'
}, {
  id: 'h13',
  category: 'house',
  word: 'sweep',
  ipa: '/swiːp/',
  meaning: 'quét',
  sentence: 'I need to sweep the kitchen floor.',
  translation: 'Tôi cần quét sàn nhà bếp.'
}, {
  id: 'h14',
  category: 'house',
  word: 'sweeping',
  ipa: '/ˈswiːpɪŋ/',
  meaning: 'đang quét',
  sentence: 'He is sweeping leaves off the sidewalk.',
  translation: 'Anh ấy đang quét lá khỏi vỉa hè.'
}, {
  id: 'h15',
  category: 'house',
  word: 'scatter',
  ipa: '/ˈskætər/',
  meaning: 'rải rác',
  sentence: 'Papers were scattered across the floor.',
  translation: 'Giấy tờ nằm rải rác khắp sàn nhà.'
}, {
  id: 'h16',
  category: 'house',
  word: 'vacuuming',
  ipa: '/ˈvækjuːmɪŋ/',
  meaning: 'đang hút bụi',
  sentence: 'She is vacuuming the living room carpet.',
  translation: 'Cô ấy đang hút bụi tấm thảm phòng khách.'
}, {
  id: 'h17',
  category: 'house',
  word: 'refill',
  ipa: '/ˈriːfɪl/',
  meaning: 'làm đầy lại, đổ đầy lại',
  sentence: 'Waiters refill the water mugs quickly.',
  translation: 'Nhân viên phục vụ châm đầy lại cốc nước rất nhanh.'
},
// Danh từ & Từ dễ nhầm (8 từ)
{
  id: 'n1',
  category: 'nouns',
  word: 'life',
  ipa: '/laɪf/',
  meaning: 'cuộc sống',
  sentence: 'Exercise is an important part of daily life.',
  translation: 'Tập thể dục là phần quan trọng của cuộc sống hằng ngày.',
  note: 'Phân biệt: life /laɪf/ (cuộc sống) ≠ line /laɪn/ (đường kẻ, hàng)'
}, {
  id: 'n2',
  category: 'nouns',
  word: 'line',
  ipa: '/laɪn/',
  meaning: 'đường kẻ, hàng, dây',
  sentence: 'Customers are standing in a long line.',
  translation: 'Khách hàng đang xếp thành một hàng dài.',
  note: 'Phân biệt: line /laɪn/ (đường kẻ, hàng) ≠ life /laɪf/ (cuộc sống)'
}, {
  id: 'n3',
  category: 'nouns',
  word: 'basket',
  ipa: '/ˈbæs.kɪt/',
  meaning: 'cái giỏ',
  sentence: 'She put the fresh fruit into a basket.',
  translation: 'Cô ấy bỏ trái cây tươi vào một cái giỏ.'
}, {
  id: 'n4',
  category: 'nouns',
  word: 'mug',
  ipa: '/mʌɡ/',
  meaning: 'cái cốc',
  sentence: 'He is holding a hot mug of coffee.',
  translation: 'Anh ấy đang cầm một cốc cà phê nóng.'
}, {
  id: 'n5',
  category: 'nouns',
  word: 'suitcase',
  ipa: '/ˈsuːt.keɪs/',
  meaning: 'vali',
  sentence: 'My suitcase is too heavy to carry alone.',
  translation: 'Vali của tôi quá nặng để tự mang một mình.'
}, {
  id: 'n6',
  category: 'nouns',
  word: 'floor',
  ipa: '/flɔːr/',
  meaning: 'sàn nhà, tầng',
  sentence: 'The office is on the third floor.',
  translation: 'Văn phòng nằm ở tầng ba.'
}, {
  id: 'n7',
  category: 'nouns',
  word: 'counter',
  ipa: '/ˈkaʊntər/',
  meaning: 'quầy hàng, quầy thu ngân',
  sentence: 'Please pay at the front counter.',
  translation: 'Vui lòng thanh toán tại quầy phía trước.',
  note: 'Danh từ (n): quầy giao dịch / mặt quầy bếp'
}, {
  id: 'n8',
  category: 'nouns',
  word: 'wrong',
  ipa: '/rɔːŋ/',
  meaning: 'sai, nhầm',
  sentence: 'I think I took the wrong suitcase.',
  translation: 'Tôi nghĩ mình đã cầm nhầm vali.',
  note: 'Tránh nhầm với wrap /ræp/ (bọc, gói)'
}];
const VOCAB_BY_CATEGORY = {
  all: ALL_VOCAB,
  verbs: ALL_VOCAB.filter(w => w.category === 'verbs'),
  house: ALL_VOCAB.filter(w => w.category === 'house'),
  nouns: ALL_VOCAB.filter(w => w.category === 'nouns')
};

// Fisher-Yates (Knuth) True Uniform Random Shuffle Algorithm
function shuffleArray(array) {
  if (!array || array.length <= 1) return array ? [...array] : [];
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

// RPG Titles based on XP Level
const getPlayerTitle = level => {
  if (level <= 2) return `Tân Binh Từ Vựng (LV.${level})`;
  if (level <= 5) return `Người Chinh Phục (LV.${level})`;
  if (level <= 9) return `Cao Thủ Tiếng Anh (LV.${level})`;
  return `Bậc Thầy Ngôn Ngữ (LV.${level})`;
};

// ==========================================
// SOUND SYNTHESIS & AUDIO SYSTEM
// ==========================================
class SoundFxManager {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  playBeep(freq, type, duration, vol = 0.1) {
    try {
      this.init();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }
  correct() {
    this.playBeep(523.25, 'sine', 0.1, 0.15);
    setTimeout(() => this.playBeep(659.25, 'sine', 0.25, 0.15), 80);
  }
  wrong() {
    this.playBeep(220, 'sawtooth', 0.15, 0.15);
    setTimeout(() => this.playBeep(180, 'sawtooth', 0.25, 0.15), 100);
  }
  levelUp() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playBeep(freq, 'triangle', 0.2, 0.2), idx * 90);
    });
  }
  click() {
    this.playBeep(800, 'sine', 0.04, 0.05);
  }
  chat() {
    this.playBeep(600, 'sine', 0.06, 0.08);
    setTimeout(() => this.playBeep(900, 'sine', 0.08, 0.08), 50);
  }
}
const sfx = new SoundFxManager();

// Native English TTS Speech Synthesis
const speakText = (text, isMuted = false) => {
  if (isMuted || !('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
};

// ==========================================
// AI ENGLISH ROLEPLAY PERSONAS & GRAMMAR ENGINE
// ==========================================
const AI_PERSONAS = [{
  id: 'tutor',
  name: 'Cô Emma (Gia Sư)',
  shortName: 'Emma',
  char: 'E',
  role: 'Gia sư Tiếng Anh',
  gradient: 'from-rose-500 via-red-500 to-amber-500',
  badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  desc: 'Luyện đặt câu với 39 từ vựng hôm nay, phát âm chuẩn en-US và sửa lỗi ngữ pháp.',
  welcomeMsg: {
    text: "Hello! I'm Emma. Let's practice today's 39 English words together! Try making a sentence with 'pulling', 'wiping', 'posting a notice', or 'suitcase'.",
    ipa: '/həˈloʊ aɪm ˈemə/',
    translation: 'Xin chào! Cô là Emma. Hãy cùng luyện 39 từ tiếng Anh hôm nay nhé! Thử đặt một câu với "pulling", "wiping", "posting a notice" hoặc "suitcase".',
    notes: '💡 Bạn có thể gõ tiếng Anh hoặc bấm gợi ý bên trên. Nếu sai ngữ pháp, mình sẽ chỉ lỗi và cách sửa ngay!'
  },
  quickTopics: [{
    label: '🛒 Đặt câu với pulling',
    prompt: 'A man is pulling a suitcase near the counter.'
  }, {
    label: '🧹 Đặt câu với sweeping',
    prompt: 'She is sweeping the floor and vacuuming the rug.'
  }, {
    label: '🧪 Thử câu thiếu is/are',
    prompt: 'He pulling a heavy cart.'
  }, {
    label: '🧪 Thử câu sai He + V',
    prompt: 'She carry a basket of fruit.'
  }]
}, {
  id: 'clerk',
  name: 'Nhân viên Sam',
  shortName: 'Sam',
  char: 'S',
  role: 'Nhân viên tại quầy',
  gradient: 'from-sky-500 via-blue-600 to-indigo-600',
  badgeColor: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
  desc: 'Thực hành giao tiếp tại quầy hàng: wrap, counter, mug, basket, refill, wrong.',
  welcomeMsg: {
    text: 'Welcome! You can place your basket on the counter. Would you like me to wrap anything or refill your mug?',
    ipa: '/ˈwelkəm juː kæn pleɪs jɔːr ˈbæskɪt ɑːn ðə ˈkaʊntər/',
    translation: 'Chào mừng bạn! Bạn có thể đặt giỏ lên quầy. Bạn muốn tôi gói món nào hay châm đầy cốc của bạn không?',
    notes: '💡 Luyện từ: counter, basket, wrap, wrapping, mug, refill, wrong.'
  },
  quickTopics: [{
    label: '🎁 Nhờ gói quà',
    prompt: 'Could you please wrap this mug for me?'
  }, {
    label: '☕ Nhờ châm nước',
    prompt: 'Excuse me, can you refill my mug at the counter?'
  }, {
    label: '😅 Báo nhầm vali',
    prompt: 'Sorry, I think I took the wrong suitcase!'
  }, {
    label: '🧪 Thử câu sai wrap/wrong',
    prompt: 'Could you wrong this gift?'
  }]
}, {
  id: 'manager',
  name: 'Quản lý Alex',
  shortName: 'Alex',
  char: 'A',
  role: 'Quản lý văn phòng',
  gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
  badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  desc: 'Luyện câu mô tả công việc: arrange, stack, examining, posting a notice, repair.',
  welcomeMsg: {
    text: 'Good morning! Please arrange the chairs, stack the boxes, and start posting a notice on the wall before 9 AM.',
    ipa: '/ɡʊd ˈmɔːrnɪŋ/',
    translation: 'Chào buổi sáng! Vui lòng sắp xếp ghế, xếp chồng các hộp và bắt đầu dán thông báo lên tường trước 9 giờ sáng nhé.',
    notes: '💡 Luyện từ: arrange, stack, place, position, examining, posting a notice, repair.'
  },
  quickTopics: [{
    label: '📌 Báo đang dán thông báo',
    prompt: 'I am posting a notice near the front counter.'
  }, {
    label: '🔍 Báo đang kiểm tra',
    prompt: 'The technician is examining the machine to repair it.'
  }, {
    label: '📦 Xếp chồng & sắp xếp',
    prompt: 'We are stacking the boxes and arranging the room.'
  }, {
    label: '🧪 Thử câu sai line/life',
    prompt: 'Please stand in a straight life.'
  }]
}, {
  id: 'friend',
  name: 'Bạn học Mia',
  shortName: 'Mia',
  char: 'M',
  role: 'Bạn cùng ôn tập',
  gradient: 'from-amber-500 via-orange-500 to-red-600',
  badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  desc: 'Ôn bài nhẹ nhàng, phân biệt từ dễ nhầm (life vs line, wrap vs wrong, place = position).',
  welcomeMsg: {
    text: "Hey! Ready to quiz each other? Remember: 'life' means cuộc sống, 'line' means đường kẻ/hàng, and 'place' is the same as 'position'!",
    ipa: '/heɪ ˈredi tuː kwɪz iːtʃ ˈʌðər/',
    translation: 'Này! Sẵn sàng đố nhau chưa? Nhớ nhé: "life" là cuộc sống, "line" là đường kẻ/hàng, còn "place" đồng nghĩa với "position"!',
    notes: '💡 Hỏi Mia nghĩa của bất kỳ từ nào trong 39 từ vựng hôm nay nhé!'
  },
  quickTopics: [{
    label: '🆚 Phân biệt life & line',
    prompt: 'What is the difference between life and line?'
  }, {
    label: '🚗 Nói về lái & đỗ xe',
    prompt: 'I am driving to the park and will park near the line.'
  }, {
    label: '🛋️ Dùng lie on & spread',
    prompt: 'I spread a blanket and lie on it.'
  }, {
    label: '🧪 Thử câu sai V-ing',
    prompt: 'She is sweep the floor.'
  }]
}];
function analyzeEnglishGrammar(input) {
  if (!input || typeof input !== 'string') return {
    hasError: false
  };
  const text = input.trim();
  const lower = text.toLowerCase();

  // 1. Missing be-verb before V-ing: e.g. "He pulling..." / "She sweeping..."
  const missingBe = text.match(/\b(i|he|she|it|we|you|they|a man|a woman)\s+(pulling|lying|examining|wiping|posting|wrapping|sweeping|driving|vacuuming|stacking|arranging|carrying)\b/i);
  if (missingBe) {
    const subj = missingBe[1].toLowerCase();
    const be = subj === 'i' ? 'am' : subj === 'we' || subj === 'you' || subj === 'they' ? 'are' : 'is';
    return {
      hasError: true,
      errorSnippet: missingBe[0],
      corrected: text.replace(missingBe[0], `${missingBe[1]} ${be} ${missingBe[2]}`),
      explanation: `Thì hiện tại tiếp diễn bắt buộc phải có động từ "to be" (${be}) trước V-ing: [S] + am/is/are + V-ing.`
    };
  }

  // 2. "am/is/are" + bare verb instead of V-ing
  const beBare = text.match(/\b(am|is|are)\s+(pull|push|lie|repair|ride|park|weave|stack|carry|wipe|wear|spread|arrange|place|post|wrap|sweep|drive|scatter|refill)\b/i);
  if (beBare) {
    const verb = beBare[2].toLowerCase();
    const ingMap = {
      lie: 'lying',
      wipe: 'wiping',
      arrange: 'arranging',
      place: 'placing',
      drive: 'driving',
      wrap: 'wrapping',
      weave: 'weaving'
    };
    const fixedVerb = ingMap[verb] || `${verb}ing`;
    return {
      hasError: true,
      errorSnippet: beBare[0],
      corrected: text.replace(beBare[0], `${beBare[1]} ${fixedVerb}`),
      explanation: `Sau động từ "to be" (${beBare[1]}) khi mô tả hành động đang diễn ra, động từ phải thêm "-ing" (${verb} → ${fixedVerb}).`
    };
  }

  // 3. Third-person singular missing -s/-es: "She carry...", "He park..."
  const thirdPerson = text.match(/\b(he|she|it)\s+(pull|push|lie|repair|ride|park|weave|stack|carry|wipe|wear|spread|arrange|place|post|wrap|sweep|drive|scatter|refill)\b/i);
  if (thirdPerson) {
    const verb = thirdPerson[2].toLowerCase();
    const sForm = verb === 'carry' ? 'carries' : verb === 'push' ? 'pushes' : `${verb}s`;
    return {
      hasError: true,
      errorSnippet: thirdPerson[0],
      corrected: text.replace(thirdPerson[0], `${thirdPerson[1]} ${sForm}`),
      explanation: `Với chủ ngữ ngôi thứ 3 số ít (${thirdPerson[1]}), động từ ở thì hiện tại đơn phải thêm "-s" hoặc "-es" (${verb} → ${sForm}).`
    };
  }

  // 4. Confusion between "wrong" and "wrap"
  if (/\bwrong\s+(a|the|this|my|some)\s+(gift|box|mug|item|present|package|parcel)\b/i.test(lower)) {
    return {
      hasError: true,
      errorSnippet: text.match(/\bwrong\s+(?:a|the|this|my|some)\s+\w+/i)[0],
      corrected: text.replace(/\bwrong\b/i, 'wrap'),
      explanation: 'Bạn đang dùng "wrong" (sai, nhầm) thay vì "wrap" (bọc, gói)! Hai từ này có chữ "wr-" đầu giống nhau nhưng nghĩa và cách đọc khác nhau (/rɔːŋ/ vs /ræp/).'
    };
  }

  // 5. Confusion between "life" and "line"
  if (/\b(in a|long|straight|waiting)\s+(?:\w+\s+)?life\b/i.test(lower) || /\bstand in (?:a )?life\b/i.test(lower)) {
    return {
      hasError: true,
      errorSnippet: 'life (/laɪf/ - cuộc sống)',
      corrected: text.replace(/\blife\b/gi, 'line'),
      explanation: '"life" /laɪf/ nghĩa là "cuộc sống". Khi nói xếp hàng hoặc đường kẻ, bạn phải dùng "line" /laɪn/ (ví dụ: "stand in a long line").'
    };
  }
  return {
    hasError: false
  };
}
function getBuiltInEnglishAIResponse(userText, personaId = 'tutor') {
  const q = userText.trim().toLowerCase();
  const grammarRes = analyzeEnglishGrammar(userText);

  // Check if user asks about a specific word from the 39 words
  const matchedWord = ALL_VOCAB.find(w => q.includes(w.word.toLowerCase()));
  let reply = null;
  if (q.includes('life') && q.includes('line')) {
    reply = {
      text: "'Life' /laɪf/ means cuộc sống (e.g., daily life), while 'line' /laɪn/ means đường kẻ/hàng (e.g., wait in line).",
      ipa: '/laɪf/ ≠ /laɪn/',
      translation: '"Life" có âm cuối /f/ nghĩa là cuộc sống, còn "line" có âm cuối /n/ nghĩa là đường kẻ, hàng, dây.',
      notes: '💡 Mẹo nhớ: li-FE = cuộc sống, li-NE = hàng/đường kẻ.'
    };
  } else if (q.includes('difference') || q.includes('phân biệt')) {
    reply = {
      text: "Great question! Key pairs to watch: 'life' ≠ 'line', 'wrap' ≠ 'wrong', and 'place' = 'position' (vị trí).",
      ipa: '/pleɪs/ = /pəˈzɪʃən/',
      translation: 'Câu hỏi hay lắm! Các cặp cần chú ý: "life" ≠ "line", "wrap" ≠ "wrong", và "place" đồng nghĩa với "position" (vị trí).',
      notes: '💡 Bạn cũng có thể bấm nghe phát âm từng từ trong Flashcard để phân biệt rõ hơn.'
    };
  } else if (personaId === 'clerk') {
    if (q.includes('wrap')) {
      reply = {
        text: "Sure! I'm wrapping it nicely at the counter right now. Would you like to put it in a basket?",
        ipa: '/ʃʊr aɪm ˈræpɪŋ ɪt ˈnaɪsli æt ðə ˈkaʊntər/',
        translation: 'Chắc chắn rồi! Tôi đang gói cẩn thận ngay tại quầy đây. Bạn có muốn bỏ vào giỏ không?',
        notes: '💡 Phân biệt: wrap /ræp/ (bọc, gói) ≠ wrong /rɔːŋ/ (sai, nhầm).'
      };
    } else if (q.includes('refill') || q.includes('mug')) {
      reply = {
        text: 'Of course! Let me refill your hot mug of coffee at the counter. Anything else?',
        ipa: '/əv kɔːrs let miː ˈriːfɪl jɔːr hɑːt mʌɡ/',
        translation: 'Tất nhiên rồi! Để tôi châm đầy cốc cà phê nóng của bạn tại quầy nhé. Còn gì nữa không ạ?',
        notes: '💡 Từ vựng: refill (làm đầy lại), mug (cái cốc có quai), counter (quầy).'
      };
    } else if (q.includes('suitcase') || q.includes('wrong')) {
      reply = {
        text: "Oh no, let's check the tag! I'll help you find the right suitcase and carry it to your car.",
        ipa: '/aɪl help juː faɪnd ðə raɪt ˈsuːtkeɪs/',
        translation: 'Ôi không, để tôi kiểm tra thẻ tên nhé! Tôi sẽ giúp bạn tìm đúng vali và mang ra xe giúp bạn.',
        notes: '💡 Từ vựng: wrong (sai, nhầm), suitcase (vali), carry (mang, vác).'
      };
    } else {
      reply = {
        text: 'Got it! Please place your items on the counter, and I will arrange and wrap them for you.',
        ipa: '/pliːz pleɪs jɔːr ˈaɪtəmz ɑːn ðə ˈkaʊntər/',
        translation: 'Tôi hiểu rồi! Vui lòng đặt đồ lên quầy, tôi sẽ sắp xếp và gói lại cho bạn.',
        notes: '💡 Từ vựng: place (= position), counter, arrange, wrap.'
      };
    }
  } else if (personaId === 'manager') {
    if (q.includes('notice') || q.includes('post')) {
      reply = {
        text: 'Great work! After posting a notice, please examine the schedule and make sure nothing is wrong.',
        ipa: '/ˈæftər ˈpoʊstɪŋ ə ˈnoʊtɪs/',
        translation: 'Làm tốt lắm! Sau khi dán thông báo, hãy kiểm tra lại lịch trình và chắc chắn không có gì sai sót nhé.',
        notes: '💡 Cụm cần nhớ: posting a notice (đang dán thông báo), examining (đang kiểm tra).'
      };
    } else if (q.includes('repair') || q.includes('examin')) {
      reply = {
        text: 'Thank you for examining it carefully. Tell the team when they can repair the equipment and clear the floor.',
        ipa: '/θæŋk juː fɔːr ɪɡˈzæmɪnɪŋ ɪt ˈkerfəli/',
        translation: 'Cảm ơn bạn đã kiểm tra kỹ. Báo đội biết khi nào họ có thể sửa chữa thiết bị và dọn sạch sàn nhé.',
        notes: '💡 Từ vựng: examining (đang kiểm tra), repair (sửa chữa), floor (sàn nhà/tầng).'
      };
    } else {
      reply = {
        text: 'Understood. Please stack the boxes in the right position and keep the floor clean—no papers scattered around!',
        ipa: '/pliːz stæk ðə ˈbɑːksɪz ɪn ðə raɪt pəˈzɪʃən/',
        translation: 'Tôi nắm được rồi. Vui lòng xếp chồng các hộp đúng vị trí và giữ sàn sạch sẽ — đừng để giấy tờ rải rác nhé!',
        notes: '💡 Từ vựng: stack, position (= place), floor, scatter.'
      };
    }
  } else if (matchedWord) {
    reply = {
      text: `Nice use of "${matchedWord.word}"! Example: "${matchedWord.sentence}"`,
      ipa: matchedWord.ipa,
      translation: `Dùng từ "${matchedWord.word}" (${matchedWord.meaning}) hay lắm! Ví dụ: ${matchedWord.translation}`,
      notes: matchedWord.note ? `💡 ${matchedWord.note}` : '💡 Hãy thử đặt thêm một câu khác với động từ dạng V-ing nhé!'
    };
  } else {
    reply = {
      text: "Great effort! Try using words like 'pulling', 'wiping', 'vacuuming', 'suitcase', or 'counter' in your next sentence.",
      ipa: '/ɡreɪt ˈefərt/',
      translation: 'Bạn làm tốt lắm! Thử dùng các từ như "pulling", "wiping", "vacuuming", "suitcase" hoặc "counter" trong câu tiếp theo nhé.',
      notes: '💡 Mẹo: Gõ câu sai thử (như "He pulling a cart.") để xem AI bắt lỗi ngữ pháp ngay!'
    };
  }
  return {
    text: reply.text,
    ipa: reply.ipa,
    translation: reply.translation,
    correction: grammarRes.hasError ? grammarRes : null,
    notes: grammarRes.hasError ? `💡 ${grammarRes.explanation}` : reply.notes
  };
}

// Optional Gemini API integration for English roleplay
async function callExternalAI(userText, apiKey, persona) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const systemPrompt = `You are roleplaying as "${persona.name}" (${persona.role}) to help a Vietnamese learner practice these 39 TOEIC-style English words:
pull, pulling, push, lie, lying, lie on, life, line, repair, ride, park, weave, examining, basket, stack, carry, wipe, wiping, wear, mug, spread, arrange, suitcase, place, position, floor, post, posting a notice, wrap, wrapping, wrong, sweep, sweeping, drive, driving, scatter, vacuuming, refill, counter.

User message: "${userText}"

Return ONLY valid JSON:
{
  "correction": { "hasError": true, "errorSnippet": "...", "corrected": "...", "explanation": "short Vietnamese explanation" } or null,
  "text": "Natural English reply in character",
  "ipa": "Brief IPA for key word/phrase",
  "translation": "Natural Vietnamese translation",
  "notes": "Short Vietnamese tip"
}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: systemPrompt
        }]
      }],
      generationConfig: {
        responseMimeType: 'application/json'
      }
    })
  });
  const data = await res.json();
  const candidate = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (candidate) return JSON.parse(candidate);
  throw new Error('API request failed');
}

// ==========================================
// AI CHATBOT MODAL COMPONENT
// ==========================================
function AIChatModal({
  darkMode,
  onClose,
  muted,
  onGainXp
}) {
  const [selectedPersonaId, setSelectedPersonaId] = useState('tutor');
  const currentPersona = useMemo(() => AI_PERSONAS.find(p => p.id === selectedPersonaId) || AI_PERSONAS[0], [selectedPersonaId]);
  const [messages, setMessages] = useState([{
    id: 'welcome',
    sender: 'ai',
    personaId: 'tutor',
    ...AI_PERSONAS[0].welcomeMsg,
    correction: null,
    timestamp: Date.now()
  }]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('eng_ai_api_key') || '');
  const [aiProvider, setAiProvider] = useState(() => localStorage.getItem('eng_ai_provider') || 'builtin');
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, isTyping]);
  const handleSelectPersona = personaId => {
    if (personaId === selectedPersonaId) return;
    if (!muted) sfx.click();
    setSelectedPersonaId(personaId);
    const newP = AI_PERSONAS.find(p => p.id === personaId) || AI_PERSONAS[0];
    setMessages(prev => [...prev, {
      id: 'switch_' + Date.now(),
      sender: 'ai',
      personaId: newP.id,
      ...newP.welcomeMsg,
      correction: null,
      timestamp: Date.now()
    }]);
  };
  const handleSendMessage = async textToSend => {
    const text = (textToSend || inputText).trim();
    if (!text || isTyping) return;
    if (!muted) sfx.click();
    setInputText('');
    setMessages(prev => [...prev, {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text,
      timestamp: Date.now()
    }]);
    setIsTyping(true);
    try {
      let replyData = null;
      if (apiKey.trim() && aiProvider === 'gemini') {
        try {
          replyData = await callExternalAI(text, apiKey.trim(), currentPersona);
        } catch (e) {
          replyData = getBuiltInEnglishAIResponse(text, selectedPersonaId);
        }
      } else {
        await new Promise(r => setTimeout(r, 500));
        replyData = getBuiltInEnglishAIResponse(text, selectedPersonaId);
      }
      setMessages(prev => [...prev, {
        id: 'ai_' + Date.now(),
        sender: 'ai',
        personaId: selectedPersonaId,
        text: replyData.text,
        ipa: replyData.ipa,
        translation: replyData.translation,
        correction: replyData.correction,
        notes: replyData.notes,
        timestamp: Date.now()
      }]);
      if (!muted) sfx.chat();
      onGainXp(10);
    } finally {
      setIsTyping(false);
    }
  };
  const saveSettings = (newKey, newProvider) => {
    setApiKey(newKey);
    setAiProvider(newProvider);
    localStorage.setItem('eng_ai_api_key', newKey);
    localStorage.setItem('eng_ai_provider', newProvider);
    setShowSettings(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-md animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-full max-w-2xl h-[94vh] sm:h-[88vh] rounded-3xl border flex flex-col shadow-2xl overflow-hidden transition-all ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `p-4 border-b flex items-center justify-between ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-11 h-11 rounded-2xl bg-gradient-to-tr ${currentPersona.gradient} flex items-center justify-center text-white text-xl shadow-lg font-bold`
  }, currentPersona.char), /*#__PURE__*/React.createElement("span", {
    className: "absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
  }), /*#__PURE__*/React.createElement("span", {
    className: "relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-slate-900"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-extrabold text-base sm:text-lg"
  }, currentPersona.name), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded-full border ${currentPersona.badgeColor}`
  }, currentPersona.role)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 font-medium"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-400 font-bold"
  }, "\u25CF Tr\u1EF1c tuy\u1EBFn"), " \xB7 ", currentPersona.desc))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSettings(!showSettings),
    className: `p-2 rounded-xl transition ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "C\xE0i \u0111\u1EB7t AI Key"
  }, /*#__PURE__*/React.createElement(Settings, {
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: `p-2 rounded-xl transition ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "\u0110\xF3ng chatbox"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-5 h-5"
  })))), /*#__PURE__*/React.createElement("div", {
    className: `px-4 py-2 border-b flex items-center gap-2 overflow-x-auto ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-400 shrink-0 flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Users, {
    className: "w-3.5 h-3.5 text-rose-500"
  }), " Nh\xE2n v\u1EADt:"), AI_PERSONAS.map(p => {
    const isSelected = p.id === selectedPersonaId;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => handleSelectPersona(p.id),
      className: `shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${isSelected ? `bg-gradient-to-r ${p.gradient} text-white shadow-md scale-105` : darkMode ? 'bg-slate-800/80 hover:bg-slate-800 text-slate-400 border border-slate-700/60' : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-4 h-4 rounded-md bg-black/20 flex items-center justify-center text-[10px] font-black"
    }, p.char), /*#__PURE__*/React.createElement("span", null, p.shortName));
  })), showSettings && /*#__PURE__*/React.createElement("div", {
    className: `p-4 border-b space-y-2 text-xs ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-100 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center font-bold"
  }, /*#__PURE__*/React.createElement("span", null, "C\xE0i \u0111\u1EB7t AI (T\xF9y ch\u1ECDn)"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSettings(false),
    className: "text-slate-400 hover:underline"
  }, "\u0110\xF3ng")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-400"
  }, "M\u1EB7c \u0111\u1ECBnh d\xF9ng AI Offline t\xEDch h\u1EE3p s\u1EB5n. N\u1EBFu mu\u1ED1n linh ho\u1EA1t h\u01A1n, nh\u1EADp Gemini API Key d\u01B0\u1EDBi \u0111\xE2y:"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "password",
    placeholder: "D\xE1n Gemini API Key...",
    value: apiKey,
    onChange: e => setApiKey(e.target.value),
    className: `flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => saveSettings(apiKey, apiKey.trim() ? 'gemini' : 'builtin'),
    className: "px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold"
  }, "L\u01B0u"))), /*#__PURE__*/React.createElement("div", {
    className: `px-4 py-2 border-b flex items-center gap-2 overflow-x-auto ${darkMode ? 'bg-slate-900/30 border-slate-800/60' : 'bg-slate-50 border-slate-100'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-400 shrink-0 flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Lightbulb, {
    className: "w-3.5 h-3.5 text-amber-500"
  }), " G\u1EE3i \xFD:"), currentPersona.quickTopics.map((topic, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => handleSendMessage(topic.prompt),
    className: `shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition hover:scale-105 ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}`
  }, topic.label))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-4 space-y-4"
  }, messages.map(msg => {
    const isAI = msg.sender === 'ai';
    const msgPersona = isAI ? AI_PERSONAS.find(p => p.id === msg.personaId) || currentPersona : null;
    return /*#__PURE__*/React.createElement("div", {
      key: msg.id,
      className: `flex items-start gap-2.5 ${isAI ? 'justify-start' : 'justify-end'}`
    }, isAI && /*#__PURE__*/React.createElement("div", {
      className: `w-8 h-8 rounded-xl bg-gradient-to-tr ${msgPersona.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-md`
    }, msgPersona.char), /*#__PURE__*/React.createElement("div", {
      className: `max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 space-y-2 shadow-sm ${isAI ? darkMode ? 'bg-slate-800/90 border border-slate-700 text-slate-100' : 'bg-slate-100 border border-slate-200 text-slate-800' : 'bg-gradient-to-r from-red-600 to-amber-500 text-white rounded-br-none'}`
    }, isAI ? /*#__PURE__*/React.createElement("div", {
      className: "space-y-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-base sm:text-lg font-bold leading-snug"
    }, msg.text), /*#__PURE__*/React.createElement("button", {
      onClick: () => speakText(msg.text, muted),
      className: "p-1.5 rounded-full hover:bg-red-500/10 text-red-500 shrink-0",
      title: "Nghe ph\xE1t \xE2m ti\u1EBFng Anh"
    }, /*#__PURE__*/React.createElement(Volume2, {
      className: "w-5 h-5"
    }))), msg.ipa && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-semibold text-amber-400"
    }, msg.ipa), msg.translation && /*#__PURE__*/React.createElement("div", {
      className: `text-xs sm:text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`
    }, "\uD83C\uDDFB\uD83C\uDDF3 ", msg.translation), msg.correction && msg.correction.hasError && /*#__PURE__*/React.createElement("div", {
      className: `mt-2 p-3 rounded-2xl border text-xs space-y-1.5 ${darkMode ? 'bg-amber-950/30 border-amber-500/40 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-900'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-1.5 font-bold text-amber-500 uppercase tracking-wider"
    }, /*#__PURE__*/React.createElement(AlertTriangle, {
      className: "w-4 h-4 shrink-0"
    }), /*#__PURE__*/React.createElement("span", null, "S\u1EEDa l\u1ED7i ng\u1EEF ph\xE1p & t\u1EEB v\u1EF1ng:")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "font-semibold text-red-400"
    }, "\u274C Ch\u01B0a chu\u1EA9n:"), " ", /*#__PURE__*/React.createElement("span", {
      className: "line-through opacity-80"
    }, msg.correction.errorSnippet)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "font-semibold text-emerald-400"
    }, "\u2705 N\xEAn s\u1EEDa:"), " ", /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-emerald-300"
    }, msg.correction.corrected)), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] opacity-90"
    }, "\uD83D\uDCA1 ", msg.correction.explanation)), msg.notes && !msg.correction?.hasError && /*#__PURE__*/React.createElement("div", {
      className: `p-2.5 rounded-xl border text-xs ${darkMode ? 'bg-slate-900/80 border-slate-700/60 text-slate-300' : 'bg-amber-50 border-amber-200 text-amber-900'}`
    }, msg.notes)) : /*#__PURE__*/React.createElement("div", {
      className: "text-sm sm:text-base font-medium"
    }, msg.text)), !isAI && /*#__PURE__*/React.createElement("div", {
      className: "w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center text-white shrink-0"
    }, /*#__PURE__*/React.createElement(User, {
      className: "w-4 h-4"
    })));
  }), isTyping && /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 text-xs text-slate-400"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-7 h-7 rounded-xl bg-gradient-to-tr ${currentPersona.gradient} flex items-center justify-center text-white text-xs font-bold`
  }, currentPersona.char), /*#__PURE__*/React.createElement("div", {
    className: `p-3 rounded-2xl flex items-center gap-1.5 ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-red-500 animate-bounce"
  }), /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-rose-500 animate-bounce [animation-delay:0.4s]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ml-1"
  }, currentPersona.shortName, " \u0111ang tr\u1EA3 l\u1EDDi..."))), /*#__PURE__*/React.createElement("div", {
    ref: messagesEndRef
  })), /*#__PURE__*/React.createElement("div", {
    className: `p-3 sm:p-4 border-t ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      handleSendMessage();
    },
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: inputText,
    onChange: e => setInputText(e.target.value),
    placeholder: "G\xF5 c\xE2u ti\u1EBFng Anh \u0111\u1EC3 luy\u1EC7n t\u1EADp...",
    className: `flex-1 px-4 py-3 rounded-2xl border text-sm outline-none focus:ring-2 focus:ring-red-500/50 ${darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400'}`
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: !inputText.trim() || isTyping,
    className: "p-3 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-red-600 to-amber-500 hover:opacity-90 disabled:opacity-40 text-white font-bold flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(Send, {
    className: "w-5 h-5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline text-sm"
  }, "G\u1EEDi"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mt-2 px-1 text-[11px] text-slate-400"
  }, /*#__PURE__*/React.createElement("span", null, "\u2728 Luy\u1EC7n \u0111\u1EB7t c\xE2u nh\u1EADn +10 XP"), /*#__PURE__*/React.createElement("span", null, "Nh\u1EA5n Enter \u0111\u1EC3 g\u1EEDi")))));
}

// ==========================================
// MAIN REACT APP COMPONENT
// ==========================================
export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [muted, setMuted] = useState(false);

  // Active vocabulary group ('all' | 'verbs' | 'house' | 'nouns')
  const [activeCategory, setActiveCategory] = useState('all');

  // Persistent Player Progress
  const [xp, setXp] = useState(() => Number(localStorage.getItem('eng_vocab_xp')) || 0);
  const [streak] = useState(1);
  const [masteredWords, setMasteredWords] = useState(() => {
    try {
      const saved = localStorage.getItem('eng_vocab_mastered');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [highScores, setHighScores] = useState(() => {
    try {
      const saved = localStorage.getItem('eng_vocab_scores');
      return saved ? JSON.parse(saved) : {
        speedrun: 0,
        quiz: 0,
        match: 0
      };
    } catch {
      return {
        speedrun: 0,
        quiz: 0,
        match: 0
      };
    }
  });
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showAIChatModal, setShowAIChatModal] = useState(false);
  const [mode, setMode] = useState('hub');
  useEffect(() => {
    localStorage.setItem('eng_vocab_xp', String(xp));
  }, [xp]);
  useEffect(() => {
    localStorage.setItem('eng_vocab_mastered', JSON.stringify([...masteredWords]));
  }, [masteredWords]);
  useEffect(() => {
    localStorage.setItem('eng_vocab_scores', JSON.stringify(highScores));
  }, [highScores]);
  const playerLevel = Math.floor(xp / 100) + 1;
  const currentXpProgress = xp % 100;
  const title = getPlayerTitle(playerLevel);
  const activeWords = VOCAB_BY_CATEGORY[activeCategory] || ALL_VOCAB;
  const gainXp = amount => {
    setXp(prevXp => {
      const nextXp = prevXp + amount;
      if (Math.floor(nextXp / 100) > Math.floor(prevXp / 100)) {
        if (!muted) sfx.levelUp();
      }
      return nextXp;
    });
  };
  const toggleMastered = wordId => {
    setMasteredWords(prev => {
      const updated = new Set(prev);
      if (updated.has(wordId)) {
        updated.delete(wordId);
      } else {
        updated.add(wordId);
        gainXp(10);
      }
      return updated;
    });
  };
  const resetProgress = () => {
    setMasteredWords(new Set());
    setXp(0);
    setHighScores({
      speedrun: 0,
      quiz: 0,
      match: 0
    });
  };
  const updateHighScore = (gameMode, newScore) => {
    setHighScores(prev => ({
      ...prev,
      [gameMode]: Math.max(prev[gameMode] || 0, newScore)
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: `min-h-screen transition-colors duration-300 font-sans relative overflow-x-hidden ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-64 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute bottom-10 left-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -z-10"
  }), /*#__PURE__*/React.createElement("header", {
    className: `sticky top-0 z-40 backdrop-blur-md border-b ${darkMode ? 'bg-slate-900/80 border-slate-800 shadow-lg shadow-black/20' : 'bg-white/80 border-slate-200 shadow-sm'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto px-4 py-3 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 cursor-pointer group",
    onClick: () => setMode('hub')
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-500 p-2.5 rounded-2xl shadow-lg shadow-indigo-500/25 text-white font-black text-lg flex items-center justify-center group-hover:scale-105 transition-transform"
  }, "EN"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent"
  }, "Vocab Quest Master"), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
  }, "39 T\u1EEB Ti\u1EBFng Anh")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 font-medium"
  }, title))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 sm:gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => setShowStatsModal(true),
    className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer hover:opacity-80 transition ${darkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-700'}`
  }, /*#__PURE__*/React.createElement(Award, {
    className: "w-4 h-4 text-amber-500"
  }), /*#__PURE__*/React.createElement("span", null, "LV. ", playerLevel), /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-2 bg-slate-700 rounded-full overflow-hidden ml-1 hidden sm:block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-400 h-full transition-all duration-300",
    style: {
      width: `${currentXpProgress}%`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: `hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${darkMode ? 'bg-slate-800 border-slate-700 text-orange-400' : 'bg-orange-50 border-orange-200 text-orange-600'}`
  }, /*#__PURE__*/React.createElement(Flame, {
    className: "w-4 h-4 text-orange-500 fill-orange-500"
  }), /*#__PURE__*/React.createElement("span", null, masteredWords.size, "/", ALL_VOCAB.length)), /*#__PURE__*/React.createElement("div", {
    className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${darkMode ? 'bg-slate-800 border-slate-700 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`
  }, /*#__PURE__*/React.createElement(Zap, {
    className: "w-4 h-4 text-emerald-500"
  }), /*#__PURE__*/React.createElement("span", null, xp, " XP")), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (!muted) sfx.click();
      setShowAIChatModal(true);
    },
    className: "hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition hover:scale-105 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-amber-500/20 border-indigo-500/30 text-indigo-300"
  }, /*#__PURE__*/React.createElement(Bot, {
    className: "w-4 h-4 text-indigo-400"
  }), /*#__PURE__*/React.createElement("span", null, "AI Luy\u1EC7n C\xE2u")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center border-l border-slate-700/50 pl-2 gap-1"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowStatsModal(true),
    className: `p-2 rounded-lg transition ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "H\u1ED3 s\u01A1 & Th\u1ED1ng k\xEA"
  }, /*#__PURE__*/React.createElement(BarChart2, {
    className: "w-5 h-5 text-indigo-400"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMuted(!muted),
    className: `p-2 rounded-lg transition ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: muted ? 'Bật âm thanh' : 'Tắt âm thanh'
  }, muted ? /*#__PURE__*/React.createElement(VolumeX, {
    className: "w-5 h-5 text-red-400"
  }) : /*#__PURE__*/React.createElement(Volume2, {
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setDarkMode(!darkMode),
    className: `p-2 rounded-lg transition ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: darkMode ? 'Chế độ Sáng' : 'Chế độ Tối'
  }, darkMode ? /*#__PURE__*/React.createElement(Sun, {
    className: "w-5 h-5 text-amber-300"
  }) : /*#__PURE__*/React.createElement(Moon, {
    className: "w-5 h-5 text-indigo-600"
  })))))), /*#__PURE__*/React.createElement("main", {
    className: "max-w-5xl mx-auto px-4 py-8"
  }, mode === 'hub' && /*#__PURE__*/React.createElement(HubView, {
    activeCategory: activeCategory,
    setActiveCategory: setActiveCategory,
    setMode: m => {
      if (!muted) sfx.click();
      if (m === 'ai-chat') setShowAIChatModal(true);else setMode(m);
    },
    darkMode: darkMode,
    muted: muted,
    masteredWords: masteredWords,
    onOpenAIChat: () => setShowAIChatModal(true)
  }), mode === 'flashcards' && /*#__PURE__*/React.createElement(FlashcardView, {
    words: activeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    masteredWords: masteredWords,
    toggleMastered: toggleMastered
  }), mode === 'quiz' && /*#__PURE__*/React.createElement(QuizQuestView, {
    words: activeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    updateHighScore: sc => updateHighScore('quiz', sc)
  }), mode === 'match' && /*#__PURE__*/React.createElement(WordMatchView, {
    words: activeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    updateHighScore: sc => updateHighScore('match', sc)
  }), mode === 'speedrun' && /*#__PURE__*/React.createElement(SpeedRunView, {
    words: activeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    highScore: highScores.speedrun,
    updateHighScore: sc => updateHighScore('speedrun', sc)
  })), /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-6 right-6 z-40"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (!muted) sfx.click();
      setShowAIChatModal(true);
    },
    className: "relative p-3.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 text-white shadow-xl shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border-2 border-white/20",
    title: "Luy\u1EC7n \u0111\u1EB7t c\xE2u Ti\u1EBFng Anh c\xF9ng AI"
  }, /*#__PURE__*/React.createElement("span", {
    className: "relative flex h-3 w-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
  }), /*#__PURE__*/React.createElement("span", {
    className: "relative inline-flex rounded-full h-3 w-3 bg-emerald-500"
  })), /*#__PURE__*/React.createElement(Bot, {
    className: "w-6 h-6"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline font-bold text-sm tracking-wide"
  }, "AI Luy\u1EC7n C\xE2u"))), showStatsModal && /*#__PURE__*/React.createElement(StatsModal, {
    darkMode: darkMode,
    onClose: () => setShowStatsModal(false),
    xp: xp,
    playerLevel: playerLevel,
    streak: streak,
    masteredCount: masteredWords.size,
    totalCount: ALL_VOCAB.length,
    highScores: highScores,
    title: title,
    onReset: resetProgress
  }), showAIChatModal && /*#__PURE__*/React.createElement(AIChatModal, {
    darkMode: darkMode,
    onClose: () => setShowAIChatModal(false),
    muted: muted,
    onGainXp: gainXp
  }));
}

// ==========================================
// 1. HUB / HOME VIEW
// ==========================================
function HubView({
  activeCategory,
  setActiveCategory,
  setMode,
  darkMode,
  muted,
  masteredWords,
  onOpenAIChat
}) {
  const [showList, setShowList] = useState(false);
  const modes = [{
    id: 'flashcards',
    title: 'Flashcard Master',
    desc: 'Lật thẻ xem phiên âm IPA, nghĩa tiếng Việt, ví dụ & nghe phát âm chuẩn.',
    icon: Layers,
    color: 'from-blue-500 to-indigo-600',
    badge: 'Ghi Nhớ'
  }, {
    id: 'quiz',
    title: 'Quiz Quest',
    desc: 'Trắc nghiệm 4 đáp án với 3 Trái Tim sinh tồn & xáo trộn ngẫu nhiên.',
    icon: HelpCircle,
    color: 'from-amber-500 to-red-600',
    badge: 'Thử Thách'
  }, {
    id: 'match',
    title: 'Ghép Từ (Word Match)',
    desc: 'Nối từ tiếng Anh & IPA với nghĩa tiếng Việt tương ứng trên bảng ô.',
    icon: Sparkles,
    color: 'from-emerald-500 to-teal-600',
    badge: 'Phản Xạ'
  }, {
    id: 'speedrun',
    title: 'Speed Run 30s',
    desc: 'Thách thức 30 giây trả lời cực nhanh đạt điểm kỷ lục.',
    icon: Timer,
    color: 'from-purple-600 to-pink-600',
    badge: 'Tốc Độ'
  }, {
    id: 'ai-chat',
    title: 'AI Luyện Câu Tiếng Anh',
    desc: 'Đóng vai 4 nhân vật luyện đặt câu & sửa lỗi ngữ pháp, từ dễ nhầm (life/line, wrap/wrong).',
    icon: Bot,
    color: 'from-rose-500 to-pink-600',
    badge: '4 Nhân Vật'
  }];
  const currentWords = VOCAB_BY_CATEGORY[activeCategory] || ALL_VOCAB;
  const currentCatInfo = VOCAB_CATEGORIES.find(c => c.id === activeCategory) || VOCAB_CATEGORIES[0];
  const masteredCount = currentWords.filter(w => masteredWords.has(w.id)).length;
  const percentMastered = currentWords.length > 0 ? Math.round(masteredCount / currentWords.length * 100) : 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-8 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: `relative overflow-hidden rounded-3xl p-6 sm:p-8 border shadow-xl ${darkMode ? 'bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border-slate-800' : 'bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-amber-500/10 border-blue-100'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 max-w-xl space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full bg-indigo-500/20 text-indigo-400 inline-flex items-center gap-1 border border-indigo-500/30"
  }, /*#__PURE__*/React.createElement(Sparkles, {
    className: "w-3.5 h-3.5"
  }), " \xD4n T\u1EADp T\u1EEB V\u1EF1ng Ti\u1EBFng Anh"), /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 text-xs font-bold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20"
  }, ALL_VOCAB.length, " T\u1EEB v\u1EF1ng + IPA + Ph\xE1t \xE2m"), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenAIChat,
    className: "px-3 py-1 text-xs font-bold rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:scale-105 transition flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Bot, {
    className: "w-3.5 h-3.5"
  }), " Luy\u1EC7n c\xE2u AI")), /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-4xl font-extrabold tracking-tight"
  }, "Chinh Ph\u1EE5c ", currentWords.length, " T\u1EEB Ti\u1EBFng Anh!"), /*#__PURE__*/React.createElement("p", {
    className: `${darkMode ? 'text-slate-400' : 'text-slate-600'} text-sm sm:text-base leading-relaxed`
  }, "\u0110\xE3 thu\u1ED9c: ", /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-400 font-bold"
  }, masteredCount, "/", currentWords.length), " t\u1EEB (", percentMastered, "% ho\xE0n th\xE0nh). Ch\u1ECDn nh\xF3m t\u1EEB v\xE0 ch\u1EBF \u0111\u1ED9 \xF4n t\u1EADp b\xEAn d\u01B0\u1EDBi!"), /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-md h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 transition-all duration-500",
    style: {
      width: `${percentMastered}%`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "absolute right-6 bottom-2 opacity-10 sm:opacity-15 pointer-events-none select-none text-8xl sm:text-9xl font-black text-indigo-500"
  }, "ABC")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(BookOpen, {
    className: "w-4 h-4 text-indigo-400"
  }), " Ch\u1ECDn Nh\xF3m T\u1EEB \xD4n T\u1EADp"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowList(s => !s),
    className: "text-xs font-bold text-indigo-400 hover:underline"
  }, showList ? 'Ẩn danh sách từ ▲' : `Xem bảng ${currentWords.length} từ ▼`)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-4"
  }, VOCAB_CATEGORIES.map(cat => {
    const isSelected = activeCategory === cat.id;
    const list = VOCAB_BY_CATEGORY[cat.id] || [];
    const catMastered = list.filter(w => masteredWords.has(w.id)).length;
    const pct = list.length > 0 ? Math.round(catMastered / list.length * 100) : 0;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      onClick: () => {
        if (!muted) sfx.click();
        setActiveCategory(cat.id);
      },
      className: `relative p-5 rounded-2xl border transition-all text-left overflow-hidden ${isSelected ? 'border-indigo-500 shadow-xl shadow-indigo-500/20 bg-gradient-to-b from-indigo-500/10 to-transparent scale-[1.02]' : darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between mb-1.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: `text-base sm:text-lg font-black ${isSelected ? 'text-indigo-400' : darkMode ? 'text-slate-200' : 'text-slate-700'}`
    }, cat.label), isSelected ? /*#__PURE__*/React.createElement(CheckCircle2, {
      className: "w-5 h-5 text-indigo-400"
    }) : /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold text-slate-500"
    }, pct, "%")), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400 mb-2 font-medium"
    }, list.length, " t\u1EEB \xB7 ", cat.desc), /*#__PURE__*/React.createElement("div", {
      className: "w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-indigo-500 h-full transition-all duration-300",
      style: {
        width: `${pct}%`
      }
    })));
  })), showList && /*#__PURE__*/React.createElement("div", {
    className: `mt-4 rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto max-h-96"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-sm text-left"
  }, /*#__PURE__*/React.createElement("thead", {
    className: `text-xs uppercase sticky top-0 ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`
  }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    className: "px-4 py-3"
  }, "T\u1EEB v\u1EF1ng"), /*#__PURE__*/React.createElement("th", {
    className: "px-4 py-3"
  }, "IPA"), /*#__PURE__*/React.createElement("th", {
    className: "px-4 py-3"
  }, "Ngh\u0129a"), /*#__PURE__*/React.createElement("th", {
    className: "px-4 py-3 text-center"
  }, "Nghe"))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-slate-800/60"
  }, currentWords.map(w => /*#__PURE__*/React.createElement("tr", {
    key: w.id,
    className: darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'
  }, /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-2.5 font-bold text-indigo-400"
  }, w.word, w.note && /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-normal text-amber-400/90 mt-0.5"
  }, w.note)), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-2.5 text-amber-500 font-mono text-xs whitespace-nowrap"
  }, w.ipa), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-2.5"
  }, w.meaning), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-2.5 text-center"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => speakText(w.word, muted),
    className: "p-1.5 rounded-full hover:bg-indigo-500/10 text-indigo-400",
    title: `Phát âm ${w.word}`
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-4 h-4"
  })))))))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold tracking-wider uppercase text-slate-400 mb-4 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Trophy, {
    className: "w-4 h-4 text-amber-500"
  }), " Ch\u1ECDn Ch\u1EBF \u0110\u1ED9 Luy\u1EC7n T\u1EADp (", currentCatInfo.label, ": ", currentWords.length, " t\u1EEB)"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
  }, modes.map(m => {
    const Icon = m.icon;
    const isAIChat = m.id === 'ai-chat';
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      onClick: () => setMode(m.id),
      className: `group relative p-6 rounded-2xl border cursor-pointer transition-all duration-300 hover:-translate-y-1 ${isAIChat ? 'border-rose-500/50 hover:border-rose-500' : ''} ${darkMode ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40' : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xl'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: `p-3.5 rounded-2xl bg-gradient-to-br ${m.color} text-white shadow-lg group-hover:scale-110 transition-transform`
    }, /*#__PURE__*/React.createElement(Icon, {
      className: "w-6 h-6"
    })), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 space-y-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("h4", {
      className: "font-bold text-base sm:text-lg group-hover:text-indigo-400 transition"
    }, m.title), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 shrink-0"
    }, m.badge)), /*#__PURE__*/React.createElement("p", {
      className: `text-xs sm:text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`
    }, m.desc), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 flex items-center text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform"
    }, isAIChat ? 'Trò chuyện ngay' : 'Bắt đầu ngay', " ", /*#__PURE__*/React.createElement(ArrowRight, {
      className: "w-3.5 h-3.5 ml-1"
    })))));
  }))));
}

// ==========================================
// 2. FLASHCARD MASTER MODE
// ==========================================
function FlashcardView({
  words,
  onBack,
  darkMode,
  muted,
  onGainXp,
  masteredWords,
  toggleMastered
}) {
  const [isShuffled, setIsShuffled] = useState(true);
  const [deckKey, setDeckKey] = useState(0);
  const deck = useMemo(() => isShuffled ? shuffleArray(words) : [...words], [words, isShuffled, deckKey]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const currentWord = deck[index] || deck[0];
  const isMastered = masteredWords.has(currentWord?.id);
  const handleShuffle = () => {
    if (!muted) sfx.click();
    setDeckKey(k => k + 1);
    setIndex(0);
    setFlipped(false);
  };
  const handleNext = () => {
    if (!muted) sfx.click();
    setFlipped(false);
    setIndex(prev => prev < deck.length - 1 ? prev + 1 : 0);
    onGainXp(5);
  };
  const handlePrev = () => {
    if (!muted) sfx.click();
    setFlipped(false);
    setIndex(prev => prev > 0 ? prev - 1 : deck.length - 1);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold transition ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleShuffle,
    className: `px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-amber-400' : 'bg-slate-200 hover:bg-slate-300 text-amber-700'}`
  }, /*#__PURE__*/React.createElement(Shuffle, {
    className: "w-3.5 h-3.5"
  }), /*#__PURE__*/React.createElement("span", null, "X\xE1o th\u1EBB")), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setIsShuffled(!isShuffled);
      setIndex(0);
      setFlipped(false);
    },
    className: `px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${isShuffled ? 'border-amber-500/40 text-amber-400 bg-amber-500/10' : 'border-slate-700 text-slate-400'}`
  }, isShuffled ? '🎲 Ngẫu nhiên' : '🔤 Thứ tự gốc'), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-semibold text-slate-400 ml-1"
  }, index + 1, " / ", deck.length))), /*#__PURE__*/React.createElement("div", {
    onClick: () => setFlipped(!flipped),
    className: `relative min-h-[360px] rounded-3xl border cursor-pointer transition-all duration-300 p-8 flex flex-col items-center justify-between shadow-2xl text-center select-none ${darkMode ? 'bg-gradient-to-b from-slate-900 to-slate-900/90 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full flex justify-between items-center text-xs text-slate-400"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      toggleMastered(currentWord.id);
    },
    className: `flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition ${isMastered ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'}`
  }, /*#__PURE__*/React.createElement(CheckCircle, {
    className: "w-3.5 h-3.5"
  }), isMastered ? 'Đã thuộc (+10 XP)' : 'Đánh dấu đã thuộc'), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      speakText(currentWord.word, muted);
    },
    className: "p-2 rounded-full hover:bg-indigo-500/10 text-indigo-400 transition flex items-center gap-1",
    title: "Nghe ph\xE1t \xE2m ti\u1EBFng Anh"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-5 h-5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "my-auto py-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400"
  }, currentWord.word), flipped ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-amber-500 font-mono"
  }, currentWord.ipa), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-extrabold text-emerald-400"
  }, currentWord.meaning), currentWord.note && /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-semibold px-3 py-1.5 rounded-full inline-block bg-amber-500/10 text-amber-400 border border-amber-500/30"
  }, "\uD83D\uDCA1 ", currentWord.note), /*#__PURE__*/React.createElement("div", {
    className: `mt-4 pt-4 border-t text-xs sm:text-sm italic ${darkMode ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-600'}`
  }, "\"", currentWord.sentence, "\"", /*#__PURE__*/React.createElement("div", {
    className: "not-italic text-xs font-medium text-slate-500 mt-1"
  }, "(", currentWord.translation, ")"), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      speakText(currentWord.sentence, muted);
    },
    className: "mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:underline not-italic"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-3.5 h-3.5"
  }), " Nghe c\u1EA3 c\xE2u v\xED d\u1EE5"))) : /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-500 font-medium tracking-wider uppercase"
  }, "Click \u0111\u1EC3 l\u1EADt th\u1EBB xem IPA & ngh\u0129a")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500"
  }, "+5 XP khi xem t\u1EEB ti\u1EBFp theo")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handlePrev,
    className: `flex-1 py-3 rounded-xl font-bold transition text-sm ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
  }, "Tr\u01B0\u1EDBc"), /*#__PURE__*/React.createElement("button", {
    onClick: handleNext,
    className: "flex-1 py-3 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white transition text-sm shadow-lg shadow-indigo-500/20"
  }, "Ti\u1EBFp Theo")));
}

// ==========================================
// 3. QUIZ QUEST MODE
// ==========================================
function QuizQuestView({
  words,
  onBack,
  darkMode,
  muted,
  onGainXp,
  updateHighScore
}) {
  const [sessionKey, setSessionKey] = useState(0);
  const questionCount = Math.min(15, words.length);
  const sessionWords = useMemo(() => shuffleArray(words).slice(0, questionCount), [words, sessionKey, questionCount]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const currentWord = sessionWords[currentIndex] || sessionWords[0];
  const options = useMemo(() => {
    if (!currentWord) return [];
    const pool = words.length >= 4 ? words : ALL_VOCAB;
    const wrong = pool.filter(w => w.id !== currentWord.id);
    const selectedWrong = shuffleArray(wrong).slice(0, 3);
    return shuffleArray([...selectedWrong, currentWord]);
  }, [currentIndex, words, currentWord, sessionKey]);
  const handleSelect = option => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option.id === currentWord.id) {
      if (!muted) sfx.correct();
      const newScore = score + 10;
      setScore(newScore);
      onGainXp(15);
      updateHighScore(newScore);
    } else {
      if (!muted) sfx.wrong();
      setHearts(h => {
        const nextH = h - 1;
        if (nextH <= 0) setGameOver(true);
        return nextH;
      });
    }
  };
  const handleNextQuestion = () => {
    if (!muted) sfx.click();
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentIndex < sessionWords.length - 1) setCurrentIndex(c => c + 1);else setGameOver(true);
  };
  const resetGame = () => {
    setSessionKey(k => k + 1);
    setCurrentIndex(0);
    setHearts(3);
    setScore(0);
    setGameOver(false);
    setIsAnswered(false);
    setSelectedOption(null);
  };
  if (gameOver) {
    return /*#__PURE__*/React.createElement("div", {
      className: `max-w-md mx-auto p-8 rounded-3xl border text-center space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-16 h-16 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto"
    }, hearts > 0 ? /*#__PURE__*/React.createElement(Trophy, {
      className: "w-8 h-8"
    }) : /*#__PURE__*/React.createElement(AlertCircle, {
      className: "w-8 h-8 text-red-500"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "text-2xl font-black"
    }, hearts > 0 ? 'Thành Công Rực Rỡ!' : 'Hết Trái Tim Rồi!'), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400 mt-1"
    }, "B\u1EA1n \u0111\xE3 ho\xE0n th\xE0nh th\u1EED th\xE1ch Quiz Quest.")), /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-800/40 p-4 rounded-2xl flex justify-around"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-400"
    }, "\u0110i\u1EC3m s\u1ED1"), /*#__PURE__*/React.createElement("div", {
      className: "text-xl font-extrabold text-amber-400"
    }, score)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-400"
    }, "XP Nh\u1EADn \u0111\u01B0\u1EE3c"), /*#__PURE__*/React.createElement("div", {
      className: "text-xl font-extrabold text-emerald-400"
    }, "+", Math.round(score * 1.5)))), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-3"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: onBack,
      className: `flex-1 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
    }, "Quay l\u1EA1i"), /*#__PURE__*/React.createElement("button", {
      onClick: resetGame,
      className: "flex-1 py-3 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-500 text-white"
    }, "V\xF2ng M\u1EDBi")));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1"
  }, [1, 2, 3].map(h => /*#__PURE__*/React.createElement(Heart, {
    key: h,
    className: `w-6 h-6 transition-transform ${h <= hearts ? 'text-red-500 fill-red-500 scale-100' : 'text-slate-600 scale-90 opacity-40'}`
  })))), /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-slate-400 uppercase tracking-widest"
  }, "C\xE2u h\u1ECFi #", currentIndex + 1, " / ", sessionWords.length), /*#__PURE__*/React.createElement("div", {
    className: "text-4xl sm:text-5xl font-black text-indigo-400 my-4 flex items-center justify-center gap-3 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", null, currentWord.word), /*#__PURE__*/React.createElement("button", {
    onClick: () => speakText(currentWord.word, muted),
    className: "p-2 rounded-full hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-400 transition",
    title: "Nghe ph\xE1t \xE2m"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-6 h-6"
  }))), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-400"
  }, "Ch\u1ECDn ngh\u0129a ti\u1EBFng Vi\u1EC7t chu\u1EA9n x\xE1c nh\u1EA5t:")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, options.map(opt => {
    let stateStyle = darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300';
    if (isAnswered) {
      if (opt.id === currentWord.id) stateStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold';else if (selectedOption?.id === opt.id) stateStyle = 'bg-red-500/20 border-red-500 text-red-400 font-bold';
    }
    return /*#__PURE__*/React.createElement("button", {
      key: opt.id,
      disabled: isAnswered,
      onClick: () => handleSelect(opt),
      className: `p-4 rounded-2xl border text-left transition-all text-sm flex items-center justify-between gap-2 ${stateStyle}`
    }, /*#__PURE__*/React.createElement("span", null, opt.meaning, isAnswered && opt.id === currentWord.id && /*#__PURE__*/React.createElement("span", {
      className: "block text-xs opacity-75 font-mono mt-0.5"
    }, opt.ipa)), isAnswered && opt.id === currentWord.id && /*#__PURE__*/React.createElement(Check, {
      className: "w-5 h-5 text-emerald-500 shrink-0"
    }), isAnswered && selectedOption?.id === opt.id && opt.id !== currentWord.id && /*#__PURE__*/React.createElement(X, {
      className: "w-5 h-5 text-red-500 shrink-0"
    }));
  })), isAnswered && /*#__PURE__*/React.createElement("button", {
    onClick: handleNextQuestion,
    className: "w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
  }, "C\xE2u Ti\u1EBFp Theo \u2192"));
}

// ==========================================
// 4. WORD MATCH MODE
// ==========================================
function WordMatchView({
  words,
  onBack,
  darkMode,
  muted,
  onGainXp,
  updateHighScore
}) {
  const pairCount = Math.min(6, words.length);
  const [gridItems, setGridItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [roundKey, setRoundKey] = useState(0);
  useEffect(() => {
    const selectedSub = shuffleArray(words).slice(0, pairCount);
    const wordList = selectedSub.map(w => ({
      id: w.id,
      type: 'word',
      val: w.word,
      ipa: w.ipa
    }));
    const meaningList = selectedSub.map(w => ({
      id: w.id,
      type: 'meaning',
      val: w.meaning
    }));
    setGridItems(shuffleArray([...wordList, ...meaningList]));
    setSelectedItem(null);
    setMatchedIds([]);
  }, [words, roundKey, pairCount]);
  const restartRound = () => {
    if (!muted) sfx.click();
    setRoundKey(k => k + 1);
  };
  const handleCardClick = item => {
    if (matchedIds.includes(item.id)) return;
    if (item.type === 'word') speakText(item.val, muted);
    if (!selectedItem) {
      if (!muted) sfx.click();
      setSelectedItem(item);
      return;
    }
    if (selectedItem.type === item.type) {
      setSelectedItem(item);
      return;
    }
    if (selectedItem.id === item.id) {
      if (!muted) sfx.correct();
      setMatchedIds(prev => [...prev, item.id]);
      const newScore = score + 20;
      setScore(newScore);
      onGainXp(20);
      updateHighScore(newScore);
      setSelectedItem(null);
    } else {
      if (!muted) sfx.wrong();
      setSelectedItem(null);
    }
  };
  const isCompleted = matchedIds.length === pairCount && pairCount > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-2xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: restartRound,
    className: `px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-emerald-400' : 'bg-slate-200 hover:bg-slate-300 text-emerald-700'}`
  }, /*#__PURE__*/React.createElement(Shuffle, {
    className: "w-3.5 h-3.5"
  }), /*#__PURE__*/React.createElement("span", null, "\u0110\u1ED5i b\u1ED9 t\u1EEB m\u1EDBi")), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-400"
  }, "\u0110\xE3 gh\xE9p: ", matchedIds.length, " / ", pairCount, " C\u1EB7p"))), /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-bold"
  }, "Gh\xE9p Ti\u1EBFng Anh & Ngh\u0129a Ti\u1EBFng Vi\u1EC7t"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 mt-1"
  }, "B\u1EA5m v\xE0o th\u1EBB ti\u1EBFng Anh s\u1EBD t\u1EF1 \u0111\u1ED9ng ph\xE1t \xE2m. C\xE1c th\u1EBB \u0111\u01B0\u1EE3c x\xE1o ng\u1EABu nhi\xEAn.")), isCompleted ? /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center space-y-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
  }, /*#__PURE__*/React.createElement(Sparkles, {
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("h4", {
    className: "text-2xl font-black"
  }, "Xu\u1EA5t S\u1EAFc! Ho\xE0n Th\xE0nh Gh\xE9p T\u1EEB!"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "+ ", pairCount * 20, " XP \u0111\xE3 \u0111\u01B0\u1EE3c c\u1ED9ng."), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-5 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
  }, "Trang Ch\u1EE7"), /*#__PURE__*/React.createElement("button", {
    onClick: restartRound,
    className: "px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white"
  }, "Ch\u01A1i V\xF2ng M\u1EDBi"))) : /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, gridItems.map((item, idx) => {
    const isMatched = matchedIds.includes(item.id);
    const isSelected = selectedItem?.id === item.id && selectedItem?.type === item.type;
    let cardStyle = darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300';
    if (isMatched) cardStyle = 'bg-emerald-500/10 border-emerald-500/30 opacity-30 pointer-events-none';else if (isSelected) cardStyle = 'bg-amber-500/20 border-amber-500 scale-95 ring-2 ring-amber-500/50';
    return /*#__PURE__*/React.createElement("button", {
      key: idx,
      onClick: () => handleCardClick(item),
      className: `p-4 min-h-[92px] rounded-2xl border flex flex-col items-center justify-center transition-all ${cardStyle}`
    }, /*#__PURE__*/React.createElement("span", {
      className: `font-bold text-center break-words ${item.type === 'word' ? 'text-base sm:text-lg text-indigo-400' : 'text-sm'}`
    }, item.val), item.ipa && /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-mono text-amber-400/80 mt-1"
    }, item.ipa));
  })));
}

// ==========================================
// 5. SPEED RUN 30S MODE
// ==========================================
function SpeedRunView({
  words,
  onBack,
  darkMode,
  muted,
  onGainXp,
  highScore,
  updateHighScore
}) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const shuffledRunWords = useMemo(() => shuffleArray(words), [words, runKey]);
  const currentWord = shuffledRunWords[currentIndex % shuffledRunWords.length] || shuffledRunWords[0];
  const options = useMemo(() => {
    if (!currentWord) return [];
    const pool = words.length >= 4 ? words : ALL_VOCAB;
    const wrong = pool.filter(w => w.id !== currentWord.id);
    const selectedWrong = shuffleArray(wrong).slice(0, 3);
    return shuffleArray([...selectedWrong, currentWord]);
  }, [currentIndex, words, currentWord, runKey]);
  useEffect(() => {
    let timer = null;
    if (isActive && timeLeft > 0) timer = setInterval(() => setTimeLeft(t => t - 1), 1000);else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsEnded(true);
      updateHighScore(score);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, score, updateHighScore]);
  const startSpeedRun = () => {
    if (!muted) sfx.click();
    setRunKey(k => k + 1);
    setTimeLeft(30);
    setScore(0);
    setCurrentIndex(0);
    setIsActive(true);
    setIsEnded(false);
  };
  const handleAnswer = opt => {
    if (!isActive) return;
    if (opt.id === currentWord.id) {
      if (!muted) sfx.correct();
      setScore(s => s + 20);
      onGainXp(10);
    } else if (!muted) {
      sfx.wrong();
    }
    setCurrentIndex(c => c + 1);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 text-xs font-bold text-amber-500"
  }, /*#__PURE__*/React.createElement(Trophy, {
    className: "w-4 h-4"
  }), " K\u1EF7 L\u1EE5c: ", highScore)), !isActive && !isEnded && /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mx-auto"
  }, /*#__PURE__*/React.createElement(Timer, {
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-2xl font-black"
  }, "Speed Run 30s Attack"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 mt-1"
  }, "T\u1EEB v\u1EF1ng ti\u1EBFng Anh xu\u1EA5t hi\u1EC7n ng\u1EABu nhi\xEAn. Tr\u1EA3 l\u1EDDi \u0111\xFAng c\xE0ng nhi\u1EC1u c\xE0ng t\u1ED1t!")), /*#__PURE__*/React.createElement("button", {
    onClick: startSpeedRun,
    className: "w-full py-4 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:opacity-90 active:scale-95 transition"
  }, "S\u1EB5n S\xE0ng? B\u1EAFt \u0110\u1EA7u!")), isActive && /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 text-xl font-black text-purple-400"
  }, /*#__PURE__*/React.createElement(Timer, {
    className: "w-6 h-6 animate-pulse"
  }), " ", timeLeft, "s"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-black text-amber-400"
  }, score, " \u0110i\u1EC3m")), /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-4xl sm:text-5xl font-black text-indigo-400 mb-2 flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement("span", null, currentWord.word), /*#__PURE__*/React.createElement("button", {
    onClick: () => speakText(currentWord.word, muted),
    className: "p-1.5 rounded-full hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-400"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-5 h-5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold text-amber-500 font-mono"
  }, currentWord.ipa)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, options.map(opt => /*#__PURE__*/React.createElement("button", {
    key: opt.id,
    onClick: () => handleAnswer(opt),
    className: `p-4 rounded-2xl border text-center font-bold text-sm transition hover:scale-105 active:scale-95 ${darkMode ? 'bg-slate-900 border-slate-800 hover:border-purple-500' : 'bg-white border-slate-200 hover:border-purple-500'}`
  }, opt.meaning)))), isEnded && /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-3xl font-black text-amber-400"
  }, "H\u1EBFt Gi\u1EDD!"), /*#__PURE__*/React.createElement("div", {
    className: "text-lg"
  }, "T\u1ED5ng \u0111i\u1EC3m c\u1EE7a b\u1EA1n: ", /*#__PURE__*/React.createElement("span", {
    className: "font-extrabold text-2xl text-emerald-400"
  }, score)), /*#__PURE__*/React.createElement("button", {
    onClick: startSpeedRun,
    className: "w-full py-3.5 rounded-xl font-bold bg-purple-600 hover:bg-purple-500 text-white"
  }, "Ch\u01A1i L\u1EA1i V\xF2ng M\u1EDBi")));
}

// ==========================================
// 6. STATS MODAL
// ==========================================
function StatsModal({
  darkMode,
  onClose,
  xp,
  playerLevel,
  masteredCount,
  totalCount,
  highScores,
  title,
  onReset
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-full max-w-md p-6 rounded-3xl border space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b pb-4 border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-amber-500/10 text-amber-500 rounded-2xl"
  }, /*#__PURE__*/React.createElement(Award, {
    className: "w-6 h-6"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-extrabold text-lg"
  }, "H\u1ED3 S\u01A1 H\u1ECDc T\u1EADp"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, title))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "p-2 text-slate-400 hover:text-white"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-5 h-5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "C\u1EA5p \u0110\u1ED9"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-black text-amber-400"
  }, "LV.", playerLevel)), /*#__PURE__*/React.createElement("div", {
    className: "p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "Kinh Nghi\u1EC7m"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-black text-emerald-400"
  }, xp, " XP")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50 col-span-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "T\u1EEB \u0110\xE3 Thu\u1ED9c"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-black text-blue-400"
  }, masteredCount, " / ", totalCount, " T\u1EEB"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 border-t pt-4 border-slate-700/50"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2"
  }, "K\u1EF7 L\u1EE5c Mini Game"), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs py-1.5 border-b border-slate-800"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, "Speed Run 30s:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-400"
  }, highScores.speedrun || 0, " \u0111i\u1EC3m")), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs py-1.5 border-b border-slate-800"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, "Quiz Quest:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-400"
  }, highScores.quiz || 0, " \u0111i\u1EC3m")), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs py-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, "Gh\xE9p T\u1EEB:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-400"
  }, highScores.match || 0, " \u0111i\u1EC3m"))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onReset();
    },
    className: "px-4 py-3 rounded-xl font-bold text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 flex items-center gap-1.5",
    title: "\u0110\u1EB7t l\u1EA1i ti\u1EBFn \u0111\u1ED9 \xF4n t\u1EADp"
  }, /*#__PURE__*/React.createElement(RotateCcw, {
    className: "w-3.5 h-3.5"
  }), " \u0110\u1EB7t l\u1EA1i"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "flex-1 py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-sm text-white"
  }, "\u0110\xF3ng"))));
}