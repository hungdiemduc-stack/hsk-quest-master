import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Shuffle, Sparkles, Trophy, Heart, Volume2, VolumeX, Moon, Sun, Check, X, Zap, Award, BookOpen, Layers, HelpCircle, Timer, ArrowRight, BarChart2, CheckCircle2, AlertCircle, CheckCircle, Send, Bot, Settings, Lightbulb, User, AlertTriangle, Users, RotateCcw, Plus, Search, Trash2, Keyboard } from 'lucide-react';

// ==========================================
// ENGLISH VOCABULARY DECKS (189 CORE WORDS + CUSTOM)
// ==========================================
const DECK_LIST = [{
  id: 'all',
  label: 'Tất cả bộ từ',
  desc: 'Toàn bộ kho từ vựng'
}, {
  id: 'toeic_action',
  label: 'TOEIC & Hành Động',
  desc: '39 từ hành động & đồ vật'
}, {
  id: 'daily',
  label: 'Giao Tiếp Hàng Ngày',
  desc: '40 từ thông dụng'
}, {
  id: 'work',
  label: 'Công Sở & Kinh Doanh',
  desc: '40 từ đi làm & phỏng vấn'
}, {
  id: 'travel',
  label: 'Du Lịch & Đời Sống',
  desc: '40 từ sân bay, khách sạn'
}, {
  id: 'phrasal',
  label: 'Cụm Động Từ',
  desc: '30 Phrasal Verbs hay gặp'
}, {
  id: 'custom',
  label: 'Từ Của Tôi',
  desc: 'Từ bạn tự thêm'
}];
const BASE_VOCAB = [
// 1. TOEIC & Hành động (39 từ của người dùng)
{
  id: 'ta1',
  deck: 'toeic_action',
  pos: 'v',
  word: 'pull',
  ipa: '/pʊl/',
  meaning: 'kéo',
  sentence: 'Please pull the door to open it.',
  translation: 'Làm ơn kéo cửa để mở.'
}, {
  id: 'ta2',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'pulling',
  ipa: '/ˈpʊlɪŋ/',
  meaning: 'đang kéo',
  sentence: 'A worker is pulling a heavy cart.',
  translation: 'Một công nhân đang kéo chiếc xe đẩy nặng.'
}, {
  id: 'ta3',
  deck: 'toeic_action',
  pos: 'v',
  word: 'push',
  ipa: '/pʊʃ/',
  meaning: 'đẩy',
  sentence: 'Push the button to start the machine.',
  translation: 'Đẩy/nhấn nút để khởi động máy.'
}, {
  id: 'ta4',
  deck: 'toeic_action',
  pos: 'v',
  word: 'lie',
  ipa: '/laɪ/',
  meaning: 'nằm',
  sentence: 'I like to lie on the sofa after work.',
  translation: 'Tôi thích nằm trên ghế sofa sau giờ làm.'
}, {
  id: 'ta5',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'lying',
  ipa: '/ˈlaɪɪŋ/',
  meaning: 'đang nằm',
  sentence: 'Some boxes are lying on the floor.',
  translation: 'Một vài chiếc hộp đang nằm trên sàn.'
}, {
  id: 'ta6',
  deck: 'toeic_action',
  pos: 'phr',
  word: 'lie on',
  ipa: '/laɪ ɑːn/',
  meaning: 'nằm trên',
  sentence: 'The books lie on the top shelf.',
  translation: 'Những quyển sách nằm trên kệ trên cùng.'
}, {
  id: 'ta7',
  deck: 'toeic_action',
  pos: 'n',
  word: 'life',
  ipa: '/laɪf/',
  meaning: 'cuộc sống',
  sentence: 'Exercise is an important part of daily life.',
  translation: 'Tập thể dục là phần quan trọng của cuộc sống hằng ngày.',
  note: 'Phân biệt: life /laɪf/ (cuộc sống) ≠ line /laɪn/ (đường kẻ, hàng)'
}, {
  id: 'ta8',
  deck: 'toeic_action',
  pos: 'v',
  word: 'repair',
  ipa: '/rɪˈper/',
  meaning: 'sửa chữa',
  sentence: 'A technician is going to repair the car.',
  translation: 'Một kỹ thuật viên sắp sửa chữa chiếc ô tô.'
}, {
  id: 'ta9',
  deck: 'toeic_action',
  pos: 'v',
  word: 'ride',
  ipa: '/raɪd/',
  meaning: 'đi, cưỡi',
  sentence: 'She loves to ride a bicycle to the park.',
  translation: 'Cô ấy thích đi xe đạp đến công viên.'
}, {
  id: 'ta10',
  deck: 'toeic_action',
  pos: 'v',
  word: 'park',
  ipa: '/pɑːrk/',
  meaning: 'đỗ xe',
  sentence: 'You can park your car near the counter.',
  translation: 'Bạn có thể đỗ xe gần quầy.'
}, {
  id: 'ta11',
  deck: 'toeic_action',
  pos: 'v',
  word: 'weave',
  ipa: '/wiːv/',
  meaning: 'dệt',
  sentence: 'The artisans weave baskets by hand.',
  translation: 'Các nghệ nhân dệt/đan giỏ bằng tay.'
}, {
  id: 'ta12',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'examining',
  ipa: '/ɪɡˈzæmɪnɪŋ/',
  meaning: 'đang kiểm tra',
  sentence: 'The woman is examining a document carefully.',
  translation: 'Người phụ nữ đang kiểm tra kỹ một tài liệu.'
}, {
  id: 'ta13',
  deck: 'toeic_action',
  pos: 'n',
  word: 'basket',
  ipa: '/ˈbæskɪt/',
  meaning: 'cái giỏ',
  sentence: 'She put the fresh fruit into a basket.',
  translation: 'Cô ấy bỏ trái cây tươi vào một cái giỏ.'
}, {
  id: 'ta14',
  deck: 'toeic_action',
  pos: 'v',
  word: 'stack',
  ipa: '/stæk/',
  meaning: 'xếp chồng',
  sentence: 'They stack the chairs against the wall.',
  translation: 'Họ xếp chồng những chiếc ghế dựa vào tường.'
}, {
  id: 'ta15',
  deck: 'toeic_action',
  pos: 'v',
  word: 'carry',
  ipa: '/ˈkæri/',
  meaning: 'mang, vác',
  sentence: 'He is trying to carry a large suitcase.',
  translation: 'Anh ấy đang cố mang một chiếc vali lớn.'
}, {
  id: 'ta16',
  deck: 'toeic_action',
  pos: 'v',
  word: 'wipe',
  ipa: '/waɪp/',
  meaning: 'lau, lau chùi',
  sentence: 'Please wipe the table after lunch.',
  translation: 'Vui lòng lau bàn sau bữa trưa.'
}, {
  id: 'ta17',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'wiping',
  ipa: '/ˈwaɪpɪŋ/',
  meaning: 'đang lau',
  sentence: 'A waiter is wiping the counter with a cloth.',
  translation: 'Một nhân viên phục vụ đang lau quầy bằng khăn.'
}, {
  id: 'ta18',
  deck: 'toeic_action',
  pos: 'v',
  word: 'wear',
  ipa: '/wer/',
  meaning: 'mặc, đeo',
  sentence: 'Workers must wear safety helmets here.',
  translation: 'Công nhân phải đội mũ bảo hộ ở đây.'
}, {
  id: 'ta19',
  deck: 'toeic_action',
  pos: 'n',
  word: 'mug',
  ipa: '/mʌɡ/',
  meaning: 'cái cốc',
  sentence: 'He is holding a hot mug of coffee.',
  translation: 'Anh ấy đang cầm một cốc cà phê nóng.'
}, {
  id: 'ta20',
  deck: 'toeic_action',
  pos: 'v',
  word: 'spread',
  ipa: '/spred/',
  meaning: 'trải, trải rộng',
  sentence: 'She spread a blanket on the grass.',
  translation: 'Cô ấy trải một tấm chăn trên cỏ.'
}, {
  id: 'ta21',
  deck: 'toeic_action',
  pos: 'v',
  word: 'arrange',
  ipa: '/əˈreɪndʒ/',
  meaning: 'sắp xếp',
  sentence: "Let's arrange the flowers in the vase.",
  translation: 'Hãy sắp xếp hoa vào bình nhé.'
}, {
  id: 'ta22',
  deck: 'toeic_action',
  pos: 'n',
  word: 'suitcase',
  ipa: '/ˈsuːtkeɪs/',
  meaning: 'vali',
  sentence: 'My suitcase is too heavy to carry alone.',
  translation: 'Vali của tôi quá nặng để tự mang một mình.'
}, {
  id: 'ta23',
  deck: 'toeic_action',
  pos: 'v/n',
  word: 'place',
  ipa: '/pleɪs/',
  meaning: 'đặt, vị trí',
  sentence: 'Please place your mug on the desk.',
  translation: 'Vui lòng đặt cái cốc của bạn lên bàn.',
  note: 'Đồng nghĩa với position'
}, {
  id: 'ta24',
  deck: 'toeic_action',
  pos: 'n',
  word: 'floor',
  ipa: '/flɔːr/',
  meaning: 'sàn nhà, tầng',
  sentence: 'The office is on the third floor.',
  translation: 'Văn phòng nằm ở tầng ba.'
}, {
  id: 'ta25',
  deck: 'toeic_action',
  pos: 'v',
  word: 'post',
  ipa: '/poʊst/',
  meaning: 'đăng, dán',
  sentence: 'They will post the schedule on the board.',
  translation: 'Họ sẽ dán lịch trình lên bảng.'
}, {
  id: 'ta26',
  deck: 'toeic_action',
  pos: 'phr',
  word: 'posting a notice',
  ipa: '/ˈpoʊstɪŋ ə ˈnoʊtɪs/',
  meaning: 'đang dán thông báo',
  sentence: 'A man is posting a notice on the wall.',
  translation: 'Một người đàn ông đang dán thông báo lên tường.'
}, {
  id: 'ta27',
  deck: 'toeic_action',
  pos: 'v',
  word: 'wrap',
  ipa: '/ræp/',
  meaning: 'bọc, gói',
  sentence: 'Could you wrap this gift for me?',
  translation: 'Bạn có thể gói món quà này giúp tôi không?',
  note: 'Tránh nhầm với wrong /rɔːŋ/ (sai, nhầm)'
}, {
  id: 'ta28',
  deck: 'toeic_action',
  pos: 'adj',
  word: 'wrong',
  ipa: '/rɔːŋ/',
  meaning: 'sai, nhầm',
  sentence: 'I think I took the wrong suitcase.',
  translation: 'Tôi nghĩ mình đã cầm nhầm vali.',
  note: 'Tránh nhầm với wrap /ræp/ (bọc, gói)'
}, {
  id: 'ta29',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'wrapping',
  ipa: '/ˈræpɪŋ/',
  meaning: 'đang bọc',
  sentence: 'The clerk is wrapping a box at the counter.',
  translation: 'Nhân viên đang bọc một chiếc hộp tại quầy.'
}, {
  id: 'ta30',
  deck: 'toeic_action',
  pos: 'v',
  word: 'sweep',
  ipa: '/swiːp/',
  meaning: 'quét',
  sentence: 'I need to sweep the kitchen floor.',
  translation: 'Tôi cần quét sàn nhà bếp.'
}, {
  id: 'ta31',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'sweeping',
  ipa: '/ˈswiːpɪŋ/',
  meaning: 'đang quét',
  sentence: 'He is sweeping leaves off the sidewalk.',
  translation: 'Anh ấy đang quét lá khỏi vỉa hè.'
}, {
  id: 'ta32',
  deck: 'toeic_action',
  pos: 'v',
  word: 'drive',
  ipa: '/draɪv/',
  meaning: 'lái xe',
  sentence: 'He knows how to drive a delivery truck.',
  translation: 'Anh ấy biết cách lái xe tải giao hàng.'
}, {
  id: 'ta33',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'driving',
  ipa: '/ˈdraɪvɪŋ/',
  meaning: 'đang lái xe',
  sentence: 'She is driving along the main road.',
  translation: 'Cô ấy đang lái xe dọc theo con đường chính.'
}, {
  id: 'ta34',
  deck: 'toeic_action',
  pos: 'v',
  word: 'scatter',
  ipa: '/ˈskætər/',
  meaning: 'rải rác',
  sentence: 'Papers were scattered across the floor.',
  translation: 'Giấy tờ nằm rải rác khắp sàn nhà.'
}, {
  id: 'ta35',
  deck: 'toeic_action',
  pos: 'n',
  word: 'line',
  ipa: '/laɪn/',
  meaning: 'đường kẻ, hàng, dây',
  sentence: 'Customers are standing in a long line.',
  translation: 'Khách hàng đang xếp thành một hàng dài.',
  note: 'Phân biệt: line /laɪn/ ≠ life /laɪf/'
}, {
  id: 'ta36',
  deck: 'toeic_action',
  pos: 'v-ing',
  word: 'vacuuming',
  ipa: '/ˈvækjuːmɪŋ/',
  meaning: 'đang hút bụi',
  sentence: 'She is vacuuming the living room carpet.',
  translation: 'Cô ấy đang hút bụi tấm thảm phòng khách.'
}, {
  id: 'ta37',
  deck: 'toeic_action',
  pos: 'v',
  word: 'refill',
  ipa: '/ˈriːfɪl/',
  meaning: 'làm đầy lại, đổ đầy',
  sentence: 'Waiters refill the water mugs quickly.',
  translation: 'Nhân viên phục vụ châm đầy lại cốc nước rất nhanh.'
}, {
  id: 'ta38',
  deck: 'toeic_action',
  pos: 'n',
  word: 'position',
  ipa: '/pəˈzɪʃən/',
  meaning: 'vị trí',
  sentence: 'Move the chair to a better position.',
  translation: 'Di chuyển chiếc ghế sang một vị trí tốt hơn.',
  note: 'Đồng nghĩa với place'
}, {
  id: 'ta39',
  deck: 'toeic_action',
  pos: 'n',
  word: 'counter',
  ipa: '/ˈkaʊntər/',
  meaning: 'quầy hàng, quầy thu ngân',
  sentence: 'Please pay at the front counter.',
  translation: 'Vui lòng thanh toán tại quầy phía trước.'
},
// 2. Giao tiếp hàng ngày (40 từ)
{
  id: 'd1',
  deck: 'daily',
  pos: 'v',
  word: 'achieve',
  ipa: '/əˈtʃiːv/',
  meaning: 'đạt được',
  sentence: 'You can achieve your goals with daily practice.',
  translation: 'Bạn có thể đạt được mục tiêu nhờ luyện tập hằng ngày.'
}, {
  id: 'd2',
  deck: 'daily',
  pos: 'n',
  word: 'advice',
  ipa: '/ədˈvaɪs/',
  meaning: 'lời khuyên',
  sentence: 'She gave me some useful advice.',
  translation: 'Cô ấy đã cho tôi vài lời khuyên hữu ích.'
}, {
  id: 'd3',
  deck: 'daily',
  pos: 'v',
  word: 'afford',
  ipa: '/əˈfɔːrd/',
  meaning: 'đủ khả năng chi trả',
  sentence: 'I cannot afford a new car right now.',
  translation: 'Hiện tại tôi chưa đủ khả năng mua xe mới.'
}, {
  id: 'd4',
  deck: 'daily',
  pos: 'v',
  word: 'agree',
  ipa: '/əˈɡriː/',
  meaning: 'đồng ý',
  sentence: 'I completely agree with your idea.',
  translation: 'Tôi hoàn toàn đồng ý với ý kiến của bạn.'
}, {
  id: 'd5',
  deck: 'daily',
  pos: 'adj',
  word: 'amazing',
  ipa: '/əˈmeɪzɪŋ/',
  meaning: 'tuyệt vời, kinh ngạc',
  sentence: 'The view from the mountain is amazing.',
  translation: 'Khung cảnh từ trên núi thật tuyệt vời.'
}, {
  id: 'd6',
  deck: 'daily',
  pos: 'adj',
  word: 'ancient',
  ipa: '/ˈeɪnʃənt/',
  meaning: 'cổ đại, xưa',
  sentence: 'We visited an ancient temple yesterday.',
  translation: 'Hôm qua chúng tôi đã thăm một ngôi đền cổ.'
}, {
  id: 'd7',
  deck: 'daily',
  pos: 'adj',
  word: 'anxious',
  ipa: '/ˈæŋkʃəs/',
  meaning: 'lo lắng, bồn chồn',
  sentence: 'He felt anxious before the speaking test.',
  translation: 'Anh ấy cảm thấy lo lắng trước bài thi nói.'
}, {
  id: 'd8',
  deck: 'daily',
  pos: 'v',
  word: 'appreciate',
  ipa: '/əˈpriːʃieɪt/',
  meaning: 'trân trọng, cảm kích',
  sentence: 'I really appreciate your help today.',
  translation: 'Tôi thực sự cảm kích sự giúp đỡ của bạn hôm nay.'
}, {
  id: 'd9',
  deck: 'daily',
  pos: 'v',
  word: 'approach',
  ipa: '/əˈproʊtʃ/',
  meaning: 'tiếp cận, đến gần',
  sentence: 'Winter is approaching quickly.',
  translation: 'Mùa đông đang đến gần nhanh chóng.'
}, {
  id: 'd10',
  deck: 'daily',
  pos: 'v',
  word: 'argue',
  ipa: '/ˈɑːrɡjuː/',
  meaning: 'tranh luận, cãi nhau',
  sentence: 'Try not to argue over small things.',
  translation: 'Cố gắng đừng tranh cãi vì những chuyện nhỏ.'
}, {
  id: 'd11',
  deck: 'daily',
  pos: 'v',
  word: 'arrive',
  ipa: '/əˈraɪv/',
  meaning: 'đến nơi',
  sentence: 'The train will arrive at 8 o’clock.',
  translation: 'Chuyến tàu sẽ đến nơi lúc 8 giờ.'
}, {
  id: 'd12',
  deck: 'daily',
  pos: 'n',
  word: 'attitude',
  ipa: '/ˈætɪtuːd/',
  meaning: 'thái độ',
  sentence: 'A positive attitude makes learning easier.',
  translation: 'Thái độ tích cực giúp việc học dễ dàng hơn.'
}, {
  id: 'd13',
  deck: 'daily',
  pos: 'v',
  word: 'avoid',
  ipa: '/əˈvɔɪd/',
  meaning: 'tránh, né tránh',
  sentence: 'Leave early to avoid heavy traffic.',
  translation: 'Đi sớm để tránh kẹt xe nhé.'
}, {
  id: 'd14',
  deck: 'daily',
  pos: 'adj',
  word: 'awful',
  ipa: '/ˈɔːfəl/',
  meaning: 'tồi tệ, kinh khủng',
  sentence: 'The weather was awful all weekend.',
  translation: 'Thời tiết cuối tuần qua thật tệ.'
}, {
  id: 'd15',
  deck: 'daily',
  pos: 'n',
  word: 'balance',
  ipa: '/ˈbæləns/',
  meaning: 'sự cân bằng',
  sentence: 'Keep a healthy balance between work and rest.',
  translation: 'Hãy giữ sự cân bằng lành mạnh giữa làm việc và nghỉ ngơi.'
}, {
  id: 'd16',
  deck: 'daily',
  pos: 'n',
  word: 'behavior',
  ipa: '/bɪˈheɪvjər/',
  meaning: 'hành vi, cách cư xử',
  sentence: 'Good behavior is always appreciated.',
  translation: 'Cách cư xử tốt luôn được trân trọng.'
}, {
  id: 'd17',
  deck: 'daily',
  pos: 'v',
  word: 'believe',
  ipa: '/bɪˈliːv/',
  meaning: 'tin tưởng',
  sentence: 'Believe in yourself and keep trying.',
  translation: 'Hãy tin vào bản thân và tiếp tục cố gắng.'
}, {
  id: 'd18',
  deck: 'daily',
  pos: 'n',
  word: 'benefit',
  ipa: '/ˈbenɪfɪt/',
  meaning: 'lợi ích',
  sentence: 'Reading daily brings many benefits.',
  translation: 'Đọc sách mỗi ngày mang lại nhiều lợi ích.'
}, {
  id: 'd19',
  deck: 'daily',
  pos: 'v',
  word: 'borrow',
  ipa: '/ˈbɑːroʊ/',
  meaning: 'mượn',
  sentence: 'May I borrow your pen for a minute?',
  translation: 'Tôi mượn cây bút của bạn một phút được không?'
}, {
  id: 'd20',
  deck: 'daily',
  pos: 'v',
  word: 'bother',
  ipa: '/ˈbɑːðər/',
  meaning: 'làm phiền',
  sentence: "Sorry to bother you, what's the time?",
  translation: 'Xin lỗi đã làm phiền, mấy giờ rồi ạ?'
}, {
  id: 'd21',
  deck: 'daily',
  pos: 'adj',
  word: 'brave',
  ipa: '/breɪv/',
  meaning: 'dũng cảm',
  sentence: 'It was brave of you to speak up.',
  translation: 'Bạn thật dũng cảm khi dám lên tiếng.'
}, {
  id: 'd22',
  deck: 'daily',
  pos: 'adj',
  word: 'bright',
  ipa: '/braɪt/',
  meaning: 'sáng sủa, thông minh',
  sentence: 'The morning sun is very bright today.',
  translation: 'Nắng sáng nay rất rực rỡ.'
}, {
  id: 'd23',
  deck: 'daily',
  pos: 'adj',
  word: 'calm',
  ipa: '/kɑːm/',
  meaning: 'bình tĩnh, êm đềm',
  sentence: 'Stay calm during an emergency.',
  translation: 'Hãy giữ bình tĩnh trong tình huống khẩn cấp.'
}, {
  id: 'd24',
  deck: 'daily',
  pos: 'adj',
  word: 'careful',
  ipa: '/ˈkerfəl/',
  meaning: 'cẩn thận',
  sentence: 'Be careful when crossing the street.',
  translation: 'Hãy cẩn thận khi qua đường.'
}, {
  id: 'd25',
  deck: 'daily',
  pos: 'v',
  word: 'celebrate',
  ipa: '/ˈselɪbreɪt/',
  meaning: 'ăn mừng, kỷ niệm',
  sentence: 'Let us celebrate your new job!',
  translation: 'Hãy cùng ăn mừng công việc mới của bạn nào!'
}, {
  id: 'd26',
  deck: 'daily',
  pos: 'n',
  word: 'challenge',
  ipa: '/ˈtʃælɪndʒ/',
  meaning: 'thử thách',
  sentence: 'Learning a new language is a fun challenge.',
  translation: 'Học ngôn ngữ mới là một thử thách thú vị.'
}, {
  id: 'd27',
  deck: 'daily',
  pos: 'n',
  word: 'chance',
  ipa: '/tʃæns/',
  meaning: 'cơ hội',
  sentence: 'Do not miss this golden chance.',
  translation: 'Đừng bỏ lỡ cơ hội vàng này.'
}, {
  id: 'd28',
  deck: 'daily',
  pos: 'adj',
  word: 'cheerful',
  ipa: '/ˈtʃɪrfəl/',
  meaning: 'vui vẻ, phấn khởi',
  sentence: 'She always has a cheerful smile.',
  translation: 'Cô ấy luôn có nụ cười tươi tắn.'
}, {
  id: 'd29',
  deck: 'daily',
  pos: 'v',
  word: 'choose',
  ipa: '/tʃuːz/',
  meaning: 'lựa chọn',
  sentence: 'Choose the best answer from the list.',
  translation: 'Chọn đáp án đúng nhất từ danh sách.'
}, {
  id: 'd30',
  deck: 'daily',
  pos: 'adj',
  word: 'comfortable',
  ipa: '/ˈkʌmftərbəl/',
  meaning: 'thoải mái',
  sentence: 'This chair is very comfortable.',
  translation: 'Chiếc ghế này rất thoải mái.'
}, {
  id: 'd31',
  deck: 'daily',
  pos: 'v',
  word: 'compare',
  ipa: '/kəmˈper/',
  meaning: 'so sánh',
  sentence: 'Compare the prices before buying.',
  translation: 'Hãy so sánh giá trước khi mua.'
}, {
  id: 'd32',
  deck: 'daily',
  pos: 'v',
  word: 'complain',
  ipa: '/kəmˈpleɪn/',
  meaning: 'phàn nàn',
  sentence: 'Customers rarely complain about our service.',
  translation: 'Khách hàng hiếm khi phàn nàn về dịch vụ của chúng tôi.'
}, {
  id: 'd33',
  deck: 'daily',
  pos: 'adj',
  word: 'confident',
  ipa: '/ˈkɑːnfɪdənt/',
  meaning: 'tự tin',
  sentence: 'Feel confident when you speak English.',
  translation: 'Hãy tự tin khi nói tiếng Anh.'
}, {
  id: 'd34',
  deck: 'daily',
  pos: 'v',
  word: 'confirm',
  ipa: '/kənˈfɜːrm/',
  meaning: 'xác nhận',
  sentence: 'Please confirm your email address.',
  translation: 'Vui lòng xác nhận địa chỉ email của bạn.'
}, {
  id: 'd35',
  deck: 'daily',
  pos: 'adj',
  word: 'confused',
  ipa: '/kənˈfjuːzd/',
  meaning: 'bối rối, nhầm lẫn',
  sentence: 'I was confused by the directions.',
  translation: 'Tôi đã bị rối bởi chỉ dẫn đường.'
}, {
  id: 'd36',
  deck: 'daily',
  pos: 'v',
  word: 'connect',
  ipa: '/kəˈnekt/',
  meaning: 'kết nối',
  sentence: 'Click here to connect to the Wi-Fi.',
  translation: 'Bấm vào đây để kết nối Wi-Fi.'
}, {
  id: 'd37',
  deck: 'daily',
  pos: 'v',
  word: 'consider',
  ipa: '/kənˈsɪdər/',
  meaning: 'cân nhắc, xem xét',
  sentence: 'We will consider your suggestion.',
  translation: 'Chúng tôi sẽ cân nhắc đề xuất của bạn.'
}, {
  id: 'd38',
  deck: 'daily',
  pos: 'adj',
  word: 'convenient',
  ipa: '/kənˈviːniənt/',
  meaning: 'tiện lợi, thuận tiện',
  sentence: 'Online learning is very convenient.',
  translation: 'Học trực tuyến rất tiện lợi.'
}, {
  id: 'd39',
  deck: 'daily',
  pos: 'n',
  word: 'courage',
  ipa: '/ˈkɜːrɪdʒ/',
  meaning: 'lòng can đảm',
  sentence: 'It takes courage to start over.',
  translation: 'Cần lòng can đảm để bắt đầu lại.'
}, {
  id: 'd40',
  deck: 'daily',
  pos: 'adj',
  word: 'curious',
  ipa: '/ˈkjʊriəs/',
  meaning: 'tò mò, ham học hỏi',
  sentence: 'Children are naturally curious about everything.',
  translation: 'Trẻ em vốn tò mò về mọi thứ.'
},
// 3. Công sở & Kinh doanh (40 từ)
{
  id: 'w1',
  deck: 'work',
  pos: 'v',
  word: 'accomplish',
  ipa: '/əˈkɑːmplɪʃ/',
  meaning: 'hoàn thành xuất sắc',
  sentence: 'We accomplished the project on time.',
  translation: 'Chúng tôi đã hoàn thành dự án đúng hạn.'
}, {
  id: 'w2',
  deck: 'work',
  pos: 'n',
  word: 'agenda',
  ipa: '/əˈdʒendə/',
  meaning: 'chương trình nghị sự',
  sentence: 'What is the first item on the agenda?',
  translation: 'Mục đầu tiên trong chương trình họp là gì?'
}, {
  id: 'w3',
  deck: 'work',
  pos: 'n',
  word: 'agreement',
  ipa: '/əˈɡriːmənt/',
  meaning: 'thỏa thuận, hợp đồng',
  sentence: 'Both sides signed the agreement.',
  translation: 'Hai bên đã ký thỏa thuận.'
}, {
  id: 'w4',
  deck: 'work',
  pos: 'v',
  word: 'announce',
  ipa: '/əˈnaʊns/',
  meaning: 'thông báo',
  sentence: 'The company will announce the results tomorrow.',
  translation: 'Công ty sẽ thông báo kết quả vào ngày mai.'
}, {
  id: 'w5',
  deck: 'work',
  pos: 'adj',
  word: 'annual',
  ipa: '/ˈænjuəl/',
  meaning: 'hằng năm',
  sentence: 'Our annual meeting takes place in December.',
  translation: 'Cuộc họp thường niên diễn ra vào tháng 12.'
}, {
  id: 'w6',
  deck: 'work',
  pos: 'n',
  word: 'applicant',
  ipa: '/ˈæplɪkənt/',
  meaning: 'ứng viên',
  sentence: 'Each applicant must submit a resume.',
  translation: 'Mỗi ứng viên phải nộp hồ sơ xin việc.'
}, {
  id: 'w7',
  deck: 'work',
  pos: 'v',
  word: 'appoint',
  ipa: '/əˈpɔɪnt/',
  meaning: 'bổ nhiệm, chỉ định',
  sentence: 'They appointed a new team leader.',
  translation: 'Họ đã bổ nhiệm một trưởng nhóm mới.'
}, {
  id: 'w8',
  deck: 'work',
  pos: 'v',
  word: 'approve',
  ipa: '/əˈpruːv/',
  meaning: 'phê duyệt, tán thành',
  sentence: 'The manager approved my leave request.',
  translation: 'Quản lý đã phê duyệt đơn xin nghỉ của tôi.'
}, {
  id: 'w9',
  deck: 'work',
  pos: 'v',
  word: 'assign',
  ipa: '/əˈsaɪn/',
  meaning: 'phân công, giao việc',
  sentence: 'She will assign tasks to each member.',
  translation: 'Cô ấy sẽ phân công nhiệm vụ cho từng thành viên.'
}, {
  id: 'w10',
  deck: 'work',
  pos: 'v',
  word: 'attend',
  ipa: '/əˈtend/',
  meaning: 'tham dự',
  sentence: 'All staff must attend the workshop.',
  translation: 'Toàn bộ nhân viên phải tham dự hội thảo.'
}, {
  id: 'w11',
  deck: 'work',
  pos: 'adj',
  word: 'available',
  ipa: '/əˈveɪləbəl/',
  meaning: 'có sẵn, rảnh',
  sentence: 'Are you available for a call at 2 PM?',
  translation: 'Bạn có rảnh để gọi điện lúc 2 giờ chiều không?'
}, {
  id: 'w12',
  deck: 'work',
  pos: 'n',
  word: 'budget',
  ipa: '/ˈbʌdʒɪt/',
  meaning: 'ngân sách',
  sentence: 'We need to stay within the budget.',
  translation: 'Chúng ta cần chi tiêu trong phạm vi ngân sách.'
}, {
  id: 'w13',
  deck: 'work',
  pos: 'n',
  word: 'candidate',
  ipa: '/ˈkændɪdət/',
  meaning: 'ứng cử viên',
  sentence: 'She is the strongest candidate for the role.',
  translation: 'Cô ấy là ứng viên sáng giá nhất cho vị trí này.'
}, {
  id: 'w14',
  deck: 'work',
  pos: 'n',
  word: 'client',
  ipa: '/ˈklaɪənt/',
  meaning: 'khách hàng',
  sentence: 'We are meeting a major client today.',
  translation: 'Hôm nay chúng tôi gặp một khách hàng lớn.'
}, {
  id: 'w15',
  deck: 'work',
  pos: 'v',
  word: 'collaborate',
  ipa: '/kəˈlæbəreɪt/',
  meaning: 'hợp tác, cộng tác',
  sentence: 'Two departments collaborate on this campaign.',
  translation: 'Hai phòng ban hợp tác trong chiến dịch này.'
}, {
  id: 'w16',
  deck: 'work',
  pos: 'n',
  word: 'colleague',
  ipa: '/ˈkɑːliːɡ/',
  meaning: 'đồng nghiệp',
  sentence: 'My colleagues are very supportive.',
  translation: 'Đồng nghiệp của tôi rất nhiệt tình hỗ trợ.'
}, {
  id: 'w17',
  deck: 'work',
  pos: 'v',
  word: 'commit',
  ipa: '/kəˈmɪt/',
  meaning: 'cam kết',
  sentence: 'We commit to delivering high quality.',
  translation: 'Chúng tôi cam kết mang lại chất lượng cao.'
}, {
  id: 'w18',
  deck: 'work',
  pos: 'v',
  word: 'compete',
  ipa: '/kəmˈpiːt/',
  meaning: 'cạnh tranh',
  sentence: 'Local brands compete with global firms.',
  translation: 'Các thương hiệu nội địa cạnh tranh với tập đoàn toàn cầu.'
}, {
  id: 'w19',
  deck: 'work',
  pos: 'v',
  word: 'complete',
  ipa: '/kəmˈpliːt/',
  meaning: 'hoàn thành',
  sentence: 'Please complete the form before Friday.',
  translation: 'Vui lòng hoàn thành biểu mẫu trước thứ Sáu.'
}, {
  id: 'w20',
  deck: 'work',
  pos: 'n',
  word: 'contract',
  ipa: '/ˈkɑːntrækt/',
  meaning: 'hợp đồng',
  sentence: 'Read the contract carefully before signing.',
  translation: 'Đọc kỹ hợp đồng trước khi ký.'
}, {
  id: 'w21',
  deck: 'work',
  pos: 'v',
  word: 'cooperate',
  ipa: '/koʊˈɑːpəreɪt/',
  meaning: 'hợp tác',
  sentence: 'Thank you for cooperating with our team.',
  translation: 'Cảm ơn bạn đã hợp tác với đội ngũ của chúng tôi.'
}, {
  id: 'w22',
  deck: 'work',
  pos: 'n',
  word: 'deadline',
  ipa: '/ˈdedlaɪn/',
  meaning: 'hạn chót',
  sentence: 'The deadline for this report is Monday.',
  translation: 'Hạn chót cho báo cáo này là thứ Hai.'
}, {
  id: 'w23',
  deck: 'work',
  pos: 'v',
  word: 'deliver',
  ipa: '/dɪˈlɪvər/',
  meaning: 'giao hàng, truyền tải',
  sentence: 'We deliver orders within 24 hours.',
  translation: 'Chúng tôi giao đơn hàng trong vòng 24 giờ.'
}, {
  id: 'w24',
  deck: 'work',
  pos: 'n',
  word: 'department',
  ipa: '/dɪˈpɑːrtmənt/',
  meaning: 'phòng ban, bộ phận',
  sentence: 'She works in the marketing department.',
  translation: 'Cô ấy làm việc ở phòng tiếp thị.'
}, {
  id: 'w25',
  deck: 'work',
  pos: 'v',
  word: 'develop',
  ipa: '/dɪˈveləp/',
  meaning: 'phát triển',
  sentence: 'We aim to develop new software tools.',
  translation: 'Chúng tôi hướng tới phát triển công cụ phần mềm mới.'
}, {
  id: 'w26',
  deck: 'work',
  pos: 'v',
  word: 'discuss',
  ipa: '/dɪˈskʌs/',
  meaning: 'thảo luận',
  sentence: 'Let us discuss the plan at noon.',
  translation: 'Hãy cùng thảo luận kế hoạch vào buổi trưa.'
}, {
  id: 'w27',
  deck: 'work',
  pos: 'adj',
  word: 'efficient',
  ipa: '/ɪˈfɪʃənt/',
  meaning: 'hiệu quả, năng suất',
  sentence: 'This is a much more efficient workflow.',
  translation: 'Đây là quy trình làm việc hiệu quả hơn nhiều.'
}, {
  id: 'w28',
  deck: 'work',
  pos: 'v',
  word: 'employ',
  ipa: '/ɪmˈplɔɪ/',
  meaning: 'tuyển dụng, thuê',
  sentence: 'The factory employs over 200 workers.',
  translation: 'Nhà máy tuyển dụng hơn 200 công nhân.'
}, {
  id: 'w29',
  deck: 'work',
  pos: 'v',
  word: 'encourage',
  ipa: '/ɪnˈkɜːrɪdʒ/',
  meaning: 'khuyến khích, động viên',
  sentence: 'Good leaders encourage creative thinking.',
  translation: 'Lãnh đạo giỏi khuyến khích tư duy sáng tạo.'
}, {
  id: 'w30',
  deck: 'work',
  pos: 'v',
  word: 'estimate',
  ipa: '/ˈestɪmeɪt/',
  meaning: 'ước tính',
  sentence: 'Can you estimate the total cost?',
  translation: 'Bạn có thể ước tính tổng chi phí không?'
}, {
  id: 'w31',
  deck: 'work',
  pos: 'v',
  word: 'evaluate',
  ipa: '/ɪˈvæljueɪt/',
  meaning: 'đánh giá',
  sentence: 'Managers evaluate performance twice a year.',
  translation: 'Quản lý đánh giá hiệu suất hai lần mỗi năm.'
}, {
  id: 'w32',
  deck: 'work',
  pos: 'v',
  word: 'expand',
  ipa: '/ɪkˈspænd/',
  meaning: 'mở rộng',
  sentence: 'They plan to expand into new markets.',
  translation: 'Họ dự định mở rộng sang các thị trường mới.'
}, {
  id: 'w33',
  deck: 'work',
  pos: 'n',
  word: 'experience',
  ipa: '/ɪkˈspɪriəns/',
  meaning: 'kinh nghiệm, trải nghiệm',
  sentence: 'He has five years of sales experience.',
  translation: 'Anh ấy có 5 năm kinh nghiệm bán hàng.'
}, {
  id: 'w34',
  deck: 'work',
  pos: 'n',
  word: 'feedback',
  ipa: '/ˈfiːdbæk/',
  meaning: 'phản hồi, góp ý',
  sentence: 'We welcome your honest feedback.',
  translation: 'Chúng tôi hoan nghênh góp ý chân thành của bạn.'
}, {
  id: 'w35',
  deck: 'work',
  pos: 'n',
  word: 'finance',
  ipa: '/ˈfaɪnæns/',
  meaning: 'tài chính',
  sentence: 'She studied finance at university.',
  translation: 'Cô ấy học ngành tài chính ở đại học.'
}, {
  id: 'w36',
  deck: 'work',
  pos: 'n',
  word: 'goal',
  ipa: '/ɡoʊl/',
  meaning: 'mục tiêu',
  sentence: 'Set a clear goal for this quarter.',
  translation: 'Hãy đặt mục tiêu rõ ràng cho quý này.'
}, {
  id: 'w37',
  deck: 'work',
  pos: 'v',
  word: 'handle',
  ipa: '/ˈhændəl/',
  meaning: 'xử lý, đảm nhận',
  sentence: 'She knows how to handle tough clients.',
  translation: 'Cô ấy biết cách xử lý những khách hàng khó tính.'
}, {
  id: 'w38',
  deck: 'work',
  pos: 'v',
  word: 'improve',
  ipa: '/ɪmˈpruːv/',
  meaning: 'cải thiện',
  sentence: 'Daily reading will improve your vocabulary.',
  translation: 'Đọc hằng ngày sẽ cải thiện vốn từ vựng của bạn.'
}, {
  id: 'w39',
  deck: 'work',
  pos: 'n',
  word: 'opportunity',
  ipa: '/ˌɑːpərˈtuːnəti/',
  meaning: 'cơ hội',
  sentence: 'This internship is a great opportunity.',
  translation: 'Kỳ thực tập này là một cơ hội tuyệt vời.'
}, {
  id: 'w40',
  deck: 'work',
  pos: 'n',
  word: 'strategy',
  ipa: '/ˈstrætədʒi/',
  meaning: 'chiến lược',
  sentence: 'We need a new marketing strategy.',
  translation: 'Chúng ta cần một chiến lược tiếp thị mới.'
},
// 4. Du lịch & Đời sống (40 từ)
{
  id: 't1',
  deck: 'travel',
  pos: 'n',
  word: 'accommodation',
  ipa: '/əˌkɑːməˈdeɪʃən/',
  meaning: 'chỗ ở, nơi lưu trú',
  sentence: 'The tour price includes hotel accommodation.',
  translation: 'Giá tour đã bao gồm chỗ ở khách sạn.'
}, {
  id: 't2',
  deck: 'travel',
  pos: 'n',
  word: 'adventure',
  ipa: '/ədˈventʃər/',
  meaning: 'cuộc phiêu lưu',
  sentence: 'Hiking in the mountains was a great adventure.',
  translation: 'Đi bộ leo núi là một chuyến phiêu lưu tuyệt vời.'
}, {
  id: 't3',
  deck: 'travel',
  pos: 'n',
  word: 'airport',
  ipa: '/ˈerpɔːrt/',
  meaning: 'sân bay',
  sentence: 'Arrive at the airport two hours early.',
  translation: 'Hãy đến sân bay sớm hai tiếng.'
}, {
  id: 't4',
  deck: 'travel',
  pos: 'n',
  word: 'luggage',
  ipa: '/ˈlʌɡɪdʒ/',
  meaning: 'hành lý',
  sentence: 'Please do not leave your luggage unattended.',
  translation: 'Vui lòng không để hành lý không có người trông coi.'
}, {
  id: 't5',
  deck: 'travel',
  pos: 'n',
  word: 'boarding',
  ipa: '/ˈbɔːrdɪŋ/',
  meaning: 'việc lên tàu/máy bay',
  sentence: 'Show your boarding pass at gate 5.',
  translation: 'Xuất trình thẻ lên máy bay tại cổng số 5.'
}, {
  id: 't6',
  deck: 'travel',
  pos: 'v',
  word: 'book',
  ipa: '/bʊk/',
  meaning: 'đặt trước (vé, phòng)',
  sentence: 'We should book our flight tickets early.',
  translation: 'Chúng ta nên đặt vé máy bay sớm.'
}, {
  id: 't7',
  deck: 'travel',
  pos: 'n',
  word: 'brochure',
  ipa: '/broʊˈʃʊr/',
  meaning: 'tập sách quảng cáo/du lịch',
  sentence: 'Pick up a travel brochure at the desk.',
  translation: 'Lấy tờ rơi du lịch tại quầy nhé.'
}, {
  id: 't8',
  deck: 'travel',
  pos: 'v',
  word: 'cancel',
  ipa: '/ˈkænsəl/',
  meaning: 'hủy bỏ',
  sentence: 'The flight was canceled due to heavy fog.',
  translation: 'Chuyến bay bị hủy do sương mù dày đặc.'
}, {
  id: 't9',
  deck: 'travel',
  pos: 'n',
  word: 'currency',
  ipa: '/ˈkɜːrənsi/',
  meaning: 'tiền tệ',
  sentence: 'You can exchange currency at the counter.',
  translation: 'Bạn có thể đổi tiền tệ tại quầy.'
}, {
  id: 't10',
  deck: 'travel',
  pos: 'n',
  word: 'customs',
  ipa: '/ˈkʌstəmz/',
  meaning: 'hải quan',
  sentence: 'Passengers must pass through customs.',
  translation: 'Hành khách phải đi qua khu vực hải quan.'
}, {
  id: 't11',
  deck: 'travel',
  pos: 'n/v',
  word: 'delay',
  ipa: '/dɪˈleɪ/',
  meaning: 'sự trì hoãn, trễ',
  sentence: 'There is a 30-minute delay on flight 102.',
  translation: 'Chuyến bay 102 bị trễ 30 phút.'
}, {
  id: 't12',
  deck: 'travel',
  pos: 'n',
  word: 'departure',
  ipa: '/dɪˈpɑːrtʃər/',
  meaning: 'sự khởi hành',
  sentence: 'Check the departure screen for updates.',
  translation: 'Kiểm tra màn hình khởi hành để xem cập nhật.'
}, {
  id: 't13',
  deck: 'travel',
  pos: 'n',
  word: 'destination',
  ipa: '/ˌdestɪˈneɪʃən/',
  meaning: 'điểm đến',
  sentence: 'Da Nang is a popular summer destination.',
  translation: 'Đà Nẵng là điểm đến mùa hè nổi tiếng.'
}, {
  id: 't14',
  deck: 'travel',
  pos: 'n',
  word: 'direction',
  ipa: '/dəˈrekʃən/',
  meaning: 'phương hướng, chỉ đường',
  sentence: 'Ask the officer for directions to the station.',
  translation: 'Hỏi nhân viên để được chỉ đường tới nhà ga.'
}, {
  id: 't15',
  deck: 'travel',
  pos: 'n',
  word: 'discount',
  ipa: '/ˈdɪskaʊnt/',
  meaning: 'giảm giá',
  sentence: 'Students get a 20% discount on museum tickets.',
  translation: 'Sinh viên được giảm 20% vé bảo tàng.'
}, {
  id: 't16',
  deck: 'travel',
  pos: 'v',
  word: 'explore',
  ipa: '/ɪkˈsplɔːr/',
  meaning: 'khám phá',
  sentence: 'Let us explore the old quarter on foot.',
  translation: 'Hãy đi bộ khám phá khu phố cổ nhé.'
}, {
  id: 't17',
  deck: 'travel',
  pos: 'n',
  word: 'ferry',
  ipa: '/ˈferi/',
  meaning: 'phà',
  sentence: 'We took a ferry across the river.',
  translation: 'Chúng tôi đi phà qua sông.'
}, {
  id: 't18',
  deck: 'travel',
  pos: 'n',
  word: 'flight',
  ipa: '/flaɪt/',
  meaning: 'chuyến bay',
  sentence: 'Have a safe and pleasant flight!',
  translation: 'Chúc bạn có chuyến bay an toàn và vui vẻ!'
}, {
  id: 't19',
  deck: 'travel',
  pos: 'adj',
  word: 'foreign',
  ipa: '/ˈfɔːrən/',
  meaning: 'nước ngoài',
  sentence: 'Speaking foreign languages opens many doors.',
  translation: 'Nói ngoại ngữ mở ra nhiều cánh cửa cơ hội.'
}, {
  id: 't20',
  deck: 'travel',
  pos: 'n',
  word: 'itinerary',
  ipa: '/aɪˈtɪnəreri/',
  meaning: 'lịch trình chuyến đi',
  sentence: 'Our itinerary includes three cities.',
  translation: 'Lịch trình của chúng tôi gồm ba thành phố.'
}, {
  id: 't21',
  deck: 'travel',
  pos: 'n',
  word: 'journey',
  ipa: '/ˈdʒɜːrni/',
  meaning: 'hành trình',
  sentence: 'The train journey took four hours.',
  translation: 'Hành trình tàu hỏa mất 4 tiếng.'
}, {
  id: 't22',
  deck: 'travel',
  pos: 'n',
  word: 'landmark',
  ipa: '/ˈlændmɑːrk/',
  meaning: 'địa danh nổi tiếng',
  sentence: 'The Eiffel Tower is a famous landmark.',
  translation: 'Tháp Eiffel là một địa danh nổi tiếng.'
}, {
  id: 't23',
  deck: 'travel',
  pos: 'adj',
  word: 'local',
  ipa: '/ˈloʊkəl/',
  meaning: 'địa phương',
  sentence: 'We love trying local street food.',
  translation: 'Chúng tôi thích thử đồ ăn đường phố địa phương.'
}, {
  id: 't24',
  deck: 'travel',
  pos: 'n',
  word: 'passport',
  ipa: '/ˈpæspɔːrt/',
  meaning: 'hộ chiếu',
  sentence: 'Keep your passport in a safe pocket.',
  translation: 'Giữ hộ chiếu ở ngăn túi an toàn.'
}, {
  id: 't25',
  deck: 'travel',
  pos: 'n',
  word: 'passenger',
  ipa: '/ˈpæsɪndʒər/',
  meaning: 'hành khách',
  sentence: 'Each passenger may bring one suitcase.',
  translation: 'Mỗi hành khách được mang theo một vali.'
}, {
  id: 't26',
  deck: 'travel',
  pos: 'n',
  word: 'receipt',
  ipa: '/rɪˈsiːt/',
  meaning: 'hóa đơn, biên lai',
  sentence: 'Keep the receipt if you need a refund.',
  translation: 'Giữ lại hóa đơn nếu bạn cần hoàn tiền.'
}, {
  id: 't27',
  deck: 'travel',
  pos: 'v',
  word: 'recommend',
  ipa: '/ˌrekəˈmend/',
  meaning: 'gợi ý, đề xuất',
  sentence: 'Can you recommend a good seafood restaurant?',
  translation: 'Bạn có thể gợi ý một nhà hàng hải sản ngon không?'
}, {
  id: 't28',
  deck: 'travel',
  pos: 'v',
  word: 'reserve',
  ipa: '/rɪˈzɜːrv/',
  meaning: 'đặt chỗ trước',
  sentence: 'I would like to reserve a table for two.',
  translation: 'Tôi muốn đặt một bàn cho hai người.'
}, {
  id: 't29',
  deck: 'travel',
  pos: 'n',
  word: 'route',
  ipa: '/ruːt/',
  meaning: 'tuyến đường',
  sentence: 'This is the fastest route to the beach.',
  translation: 'Đây là tuyến đường nhanh nhất ra bãi biển.'
}, {
  id: 't30',
  deck: 'travel',
  pos: 'n',
  word: 'scenery',
  ipa: '/ˈsiːnəri/',
  meaning: 'phong cảnh',
  sentence: 'The coastal scenery is breathtaking.',
  translation: 'Phong cảnh ven biển thật ngoạn mục.'
}, {
  id: 't31',
  deck: 'travel',
  pos: 'n',
  word: 'souvenir',
  ipa: '/ˌsuːvəˈnɪr/',
  meaning: 'quà lưu niệm',
  sentence: 'She bought small souvenirs for her family.',
  translation: 'Cô ấy mua quà lưu niệm nhỏ cho gia đình.'
}, {
  id: 't32',
  deck: 'travel',
  pos: 'n',
  word: 'tourist',
  ipa: '/ˈtʊrɪst/',
  meaning: 'khách du lịch',
  sentence: 'Many tourists visit the island in summer.',
  translation: 'Nhiều du khách đến thăm hòn đảo vào mùa hè.'
}, {
  id: 't33',
  deck: 'travel',
  pos: 'n',
  word: 'traffic',
  ipa: '/ˈtræfɪk/',
  meaning: 'giao thông',
  sentence: 'Morning traffic is heavy on Main Street.',
  translation: 'Giao thông buổi sáng rất đông trên đường Main.'
}, {
  id: 't34',
  deck: 'travel',
  pos: 'v/n',
  word: 'transfer',
  ipa: '/trænsˈfɜːr/',
  meaning: 'chuyển tuyến, chuyển khoản',
  sentence: 'You need to transfer at Central Station.',
  translation: 'Bạn cần chuyển tuyến tại ga Trung Tâm.'
}, {
  id: 't35',
  deck: 'travel',
  pos: 'n',
  word: 'vacation',
  ipa: '/veɪˈkeɪʃən/',
  meaning: 'kỳ nghỉ',
  sentence: 'They are planning a summer vacation.',
  translation: 'Họ đang lên kế hoạch cho kỳ nghỉ hè.'
}, {
  id: 't36',
  deck: 'travel',
  pos: 'n',
  word: 'platform',
  ipa: '/ˈplætfɔːrm/',
  meaning: 'sân ga',
  sentence: 'The express train leaves from platform 3.',
  translation: 'Tàu tốc hành rời bến từ sân ga số 3.'
}, {
  id: 't37',
  deck: 'travel',
  pos: 'n',
  word: 'terminal',
  ipa: '/ˈtɜːrmɪnəl/',
  meaning: 'nhà ga sân bay',
  sentence: 'International flights depart from Terminal 2.',
  translation: 'Các chuyến bay quốc tế khởi hành từ Nhà ga 2.'
}, {
  id: 't38',
  deck: 'travel',
  pos: 'n',
  word: 'exhibition',
  ipa: '/ˌeksɪˈbɪʃən/',
  meaning: 'triển lãm',
  sentence: 'We went to an art exhibition downtown.',
  translation: 'Chúng tôi đã đi xem triển lãm nghệ thuật ở trung tâm.'
}, {
  id: 't39',
  deck: 'travel',
  pos: 'n',
  word: 'beverage',
  ipa: '/ˈbevərɪdʒ/',
  meaning: 'đồ uống',
  sentence: 'Complimentary beverages are served on board.',
  translation: 'Đồ uống miễn phí được phục vụ trên máy bay.'
}, {
  id: 't40',
  deck: 'travel',
  pos: 'n',
  word: 'admission',
  ipa: '/ədˈmɪʃən/',
  meaning: 'phí vào cửa, sự cho vào',
  sentence: 'Admission to the park is free on Sundays.',
  translation: 'Vé vào công viên miễn phí vào Chủ Nhật.'
},
// 5. Cụm động từ thông dụng (30 Phrasal Verbs)
{
  id: 'p1',
  deck: 'phrasal',
  pos: 'phr',
  word: 'look up',
  ipa: '/lʊk ʌp/',
  meaning: 'tra cứu (từ điển, thông tin)',
  sentence: 'Look up any new words in this app.',
  translation: 'Hãy tra cứu bất kỳ từ mới nào trong ứng dụng này.'
}, {
  id: 'p2',
  deck: 'phrasal',
  pos: 'phr',
  word: 'look forward to',
  ipa: '/lʊk ˈfɔːrwərd tuː/',
  meaning: 'mong chờ, háo hức',
  sentence: 'I look forward to hearing from you soon.',
  translation: 'Tôi rất mong sớm nhận được tin từ bạn.'
}, {
  id: 'p3',
  deck: 'phrasal',
  pos: 'phr',
  word: 'give up',
  ipa: '/ɡɪv ʌp/',
  meaning: 'từ bỏ',
  sentence: 'Never give up on practicing English!',
  translation: 'Đừng bao giờ từ bỏ việc luyện tiếng Anh!'
}, {
  id: 'p4',
  deck: 'phrasal',
  pos: 'phr',
  word: 'put off',
  ipa: '/pʊt ɔːf/',
  meaning: 'trì hoãn',
  sentence: 'Do not put off today’s study until tomorrow.',
  translation: 'Đừng trì hoãn việc học hôm nay sang ngày mai.'
}, {
  id: 'p5',
  deck: 'phrasal',
  pos: 'phr',
  word: 'pick up',
  ipa: '/pɪk ʌp/',
  meaning: 'nhặt lên, đón ai đó, học lỏm',
  sentence: 'I will pick you up at the airport.',
  translation: 'Tôi sẽ đón bạn tại sân bay.'
}, {
  id: 'p6',
  deck: 'phrasal',
  pos: 'phr',
  word: 'turn on',
  ipa: '/tɜːrn ɑːn/',
  meaning: 'bật lên (đèn, máy)',
  sentence: 'Turn on the light so you can read clearly.',
  translation: 'Bật đèn lên để bạn đọc cho rõ.'
}, {
  id: 'p7',
  deck: 'phrasal',
  pos: 'phr',
  word: 'turn off',
  ipa: '/tɜːrn ɔːf/',
  meaning: 'tắt đi',
  sentence: 'Remember to turn off the TV before sleeping.',
  translation: 'Nhớ tắt TV trước khi ngủ nhé.'
}, {
  id: 'p8',
  deck: 'phrasal',
  pos: 'phr',
  word: 'find out',
  ipa: '/faɪnd aʊt/',
  meaning: 'tìm ra, phát hiện ra',
  sentence: 'Let us find out what caused the issue.',
  translation: 'Hãy tìm ra nguyên nhân gây ra vấn đề.'
}, {
  id: 'p9',
  deck: 'phrasal',
  pos: 'phr',
  word: 'figure out',
  ipa: '/ˈfɪɡjər aʊt/',
  meaning: 'hiểu ra, giải quyết được',
  sentence: 'It took me a while to figure out the puzzle.',
  translation: 'Tôi mất một lúc để giải ra câu đố.'
}, {
  id: 'p10',
  deck: 'phrasal',
  pos: 'phr',
  word: 'carry on',
  ipa: '/ˈkæri ɑːn/',
  meaning: 'tiếp tục',
  sentence: 'Carry on with your good work!',
  translation: 'Hãy tiếp tục phát huy công việc tốt của bạn!'
}, {
  id: 'p11',
  deck: 'phrasal',
  pos: 'phr',
  word: 'check in',
  ipa: '/tʃek ɪn/',
  meaning: 'làm thủ tục nhận phòng/vé',
  sentence: 'Guests can check in after 2 PM.',
  translation: 'Khách có thể nhận phòng sau 2 giờ chiều.'
}, {
  id: 'p12',
  deck: 'phrasal',
  pos: 'phr',
  word: 'check out',
  ipa: '/tʃek aʊt/',
  meaning: 'trả phòng, xem thử',
  sentence: 'We have to check out before noon.',
  translation: 'Chúng tôi phải trả phòng trước trưa.'
}, {
  id: 'p13',
  deck: 'phrasal',
  pos: 'phr',
  word: 'come across',
  ipa: '/kʌm əˈkrɔːs/',
  meaning: 'tình cờ gặp, bắt gặp',
  sentence: 'I came across an interesting article today.',
  translation: 'Hôm nay tôi tình cờ đọc được một bài viết hay.'
}, {
  id: 'p14',
  deck: 'phrasal',
  pos: 'phr',
  word: 'deal with',
  ipa: '/diːl wɪð/',
  meaning: 'đối phó, xử lý',
  sentence: 'She knows how to deal with stress.',
  translation: 'Cô ấy biết cách đối phó với căng thẳng.'
}, {
  id: 'p15',
  deck: 'phrasal',
  pos: 'phr',
  word: 'depend on',
  ipa: '/dɪˈpend ɑːn/',
  meaning: 'phụ thuộc vào',
  sentence: 'Success depends on consistent effort.',
  translation: 'Thành công phụ thuộc vào nỗ lực bền bỉ.'
}, {
  id: 'p16',
  deck: 'phrasal',
  pos: 'phr',
  word: 'get along',
  ipa: '/ɡet əˈlɔːŋ/',
  meaning: 'hòa thuận với',
  sentence: 'All teammates get along very well.',
  translation: 'Tất cả thành viên trong nhóm rất hòa thuận.'
}, {
  id: 'p17',
  deck: 'phrasal',
  pos: 'phr',
  word: 'get over',
  ipa: '/ɡet ˈoʊvər/',
  meaning: 'vượt qua (khó khăn, ốm)',
  sentence: 'He quickly got over a bad cold.',
  translation: 'Anh ấy nhanh chóng vượt qua trận cảm lạnh.'
}, {
  id: 'p18',
  deck: 'phrasal',
  pos: 'phr',
  word: 'go through',
  ipa: '/ɡoʊ θruː/',
  meaning: 'trải qua, xem kỹ',
  sentence: 'Let us go through the vocabulary list again.',
  translation: 'Hãy xem lại danh sách từ vựng một lần nữa.'
}, {
  id: 'p19',
  deck: 'phrasal',
  pos: 'phr',
  word: 'hang out',
  ipa: '/hæŋ aʊt/',
  meaning: 'đi chơi, tụ tập',
  sentence: 'We often hang out at a coffee shop.',
  translation: 'Chúng tôi hay tụ tập ở quán cà phê.'
}, {
  id: 'p20',
  deck: 'phrasal',
  pos: 'phr',
  word: 'hold on',
  ipa: '/hoʊld ɑːn/',
  meaning: 'chờ một chút, giữ máy',
  sentence: 'Hold on, I will check the schedule for you.',
  translation: 'Chờ chút nhé, tôi sẽ kiểm tra lịch cho bạn.'
}, {
  id: 'p21',
  deck: 'phrasal',
  pos: 'phr',
  word: 'keep up',
  ipa: '/kiːp ʌp/',
  meaning: 'theo kịp, duy trì',
  sentence: 'Keep up the great momentum!',
  translation: 'Hãy duy trì đà tiến bộ tuyệt vời này!'
}, {
  id: 'p22',
  deck: 'phrasal',
  pos: 'phr',
  word: 'make up',
  ipa: '/meɪk ʌp/',
  meaning: 'bịa chuyện, làm hòa, chiếm',
  sentence: 'They decided to make up after the argument.',
  translation: 'Họ quyết định làm hòa sau cuộc cãi vã.'
}, {
  id: 'p23',
  deck: 'phrasal',
  pos: 'phr',
  word: 'put on',
  ipa: '/pʊt ɑːn/',
  meaning: 'mặc vào, đội lên',
  sentence: 'Put on your jacket before going out.',
  translation: 'Mặc áo khoác vào trước khi ra ngoài.'
}, {
  id: 'p24',
  deck: 'phrasal',
  pos: 'phr',
  word: 'run out of',
  ipa: '/rʌn aʊt əv/',
  meaning: 'hết sạch, cạn kiệt',
  sentence: 'We ran out of coffee, so let us buy more.',
  translation: 'Chúng ta hết sạch cà phê rồi, mua thêm thôi.'
}, {
  id: 'p25',
  deck: 'phrasal',
  pos: 'phr',
  word: 'set up',
  ipa: '/set ʌp/',
  meaning: 'thiết lập, thành lập',
  sentence: 'She helped set up the new office.',
  translation: 'Cô ấy đã giúp thiết lập văn phòng mới.'
}, {
  id: 'p26',
  deck: 'phrasal',
  pos: 'phr',
  word: 'show up',
  ipa: '/ʃoʊ ʌp/',
  meaning: 'xuất hiện, có mặt',
  sentence: 'Over fifty guests showed up on time.',
  translation: 'Hơn 50 khách mời đã có mặt đúng giờ.'
}, {
  id: 'p27',
  deck: 'phrasal',
  pos: 'phr',
  word: 'take off',
  ipa: '/teɪk ɔːf/',
  meaning: 'cất cánh, cởi ra',
  sentence: 'The plane will take off in ten minutes.',
  translation: 'Máy bay sẽ cất cánh sau 10 phút nữa.'
}, {
  id: 'p28',
  deck: 'phrasal',
  pos: 'phr',
  word: 'take care of',
  ipa: '/teɪk ker əv/',
  meaning: 'chăm sóc, xử lý',
  sentence: 'Please take care of the luggage.',
  translation: 'Vui lòng trông coi hành lý nhé.'
}, {
  id: 'p29',
  deck: 'phrasal',
  pos: 'phr',
  word: 'work out',
  ipa: '/wɜːrk aʊt/',
  meaning: 'tập thể dục, giải quyết ổn thỏa',
  sentence: 'Everything will work out in the end.',
  translation: 'Mọi chuyện cuối cùng rồi sẽ ổn thỏa.'
}, {
  id: 'p30',
  deck: 'phrasal',
  pos: 'phr',
  word: 'turn down',
  ipa: '/tɜːrn daʊn/',
  meaning: 'từ chối, vặn nhỏ',
  sentence: 'Please turn down the music a little.',
  translation: 'Làm ơn vặn nhỏ nhạc xuống một chút.'
}];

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
const getPlayerTitle = level => {
  if (level <= 2) return `Tân Binh Từ Vựng (LV.${level})`;
  if (level <= 5) return `Người Chinh Phục (LV.${level})`;
  if (level <= 9) return `Cao Thủ Tiếng Anh (LV.${level})`;
  return `Bậc Thầy Ngôn Ngữ (LV.${level})`;
};

// ==========================================
// SOUND SYNTHESIS & ENGLISH TTS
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
  desc: 'Luyện đặt câu với bất kỳ từ mới nào, phát âm en-US và sửa lỗi ngữ pháp.',
  welcomeMsg: {
    text: "Hello! I'm Emma. Pick any new word from our vocabulary decks and try writing a sentence with it!",
    ipa: '/həˈloʊ aɪm ˈemə/',
    translation: 'Xin chào! Cô là Emma. Hãy chọn bất kỳ từ mới nào trong các bộ từ và thử viết một câu với nó nhé!',
    notes: '💡 Gõ câu tiếng Anh bất kỳ. Nếu có lỗi ngữ pháp hoặc nhầm từ, mình sẽ chỉ ra và hướng dẫn sửa ngay!'
  },
  quickTopics: [{
    label: '🛒 Dùng pulling / counter',
    prompt: 'A man is pulling a suitcase near the counter.'
  }, {
    label: '💼 Dùng deadline / collaborate',
    prompt: 'Our team will collaborate to meet the deadline.'
  }, {
    label: '🧪 Thử thiếu am/is/are',
    prompt: 'He pulling a heavy cart.'
  }, {
    label: '🧪 Thử sai chia động từ',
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
  desc: 'Luyện giao tiếp mua sắm & du lịch: counter, wrap, receipt, discount, luggage.',
  welcomeMsg: {
    text: 'Welcome! You can place your luggage by the counter. Would you like a receipt or a gift wrap?',
    ipa: '/ˈwelkəm/',
    translation: 'Chào mừng bạn! Bạn có thể đặt hành lý cạnh quầy. Bạn muốn lấy hóa đơn hay gói quà không?',
    notes: '💡 Thực hành các tình huống tại cửa hàng, sân bay, khách sạn.'
  },
  quickTopics: [{
    label: '🎁 Nhờ gói quà (wrap)',
    prompt: 'Could you please wrap this mug for me?'
  }, {
    label: '🧾 Xin hóa đơn & giảm giá',
    prompt: 'Is there a student discount? May I have the receipt?'
  }, {
    label: '🏨 Nhận phòng (check in)',
    prompt: 'Hello, I would like to check in and reserve a room.'
  }, {
    label: '🧪 Thử nhầm wrap/wrong',
    prompt: 'Could you wrong this gift?'
  }]
}, {
  id: 'manager',
  name: 'Quản lý Alex',
  shortName: 'Alex',
  char: 'A',
  role: 'Quản lý công sở',
  gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
  badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  desc: 'Luyện giao tiếp công sở: agenda, approve, feedback, strategy, improve.',
  welcomeMsg: {
    text: 'Good morning! Please go through the agenda and share your feedback so we can improve our strategy.',
    ipa: '/ɡʊd ˈmɔːrnɪŋ/',
    translation: 'Chào buổi sáng! Vui lòng xem qua chương trình họp và chia sẻ góp ý để chúng ta cải thiện chiến lược nhé.',
    notes: '💡 Luyện từ vựng công sở và cụm động từ đi làm.'
  },
  quickTopics: [{
    label: '📊 Báo cáo hoàn thành',
    prompt: 'We accomplished the project before the deadline.'
  }, {
    label: '🤝 Đề nghị hợp tác',
    prompt: 'Let us collaborate and discuss the budget today.'
  }, {
    label: '📌 Dán thông báo',
    prompt: 'I am posting a notice on the wall.'
  }, {
    label: '🧪 Thử nhầm line/life',
    prompt: 'Please stand in a straight life.'
  }]
}, {
  id: 'friend',
  name: 'Bạn học Mia',
  shortName: 'Mia',
  char: 'M',
  role: 'Bạn cùng ôn từ',
  gradient: 'from-amber-500 via-orange-500 to-red-600',
  badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  desc: 'Hỏi nghĩa bất kỳ từ nào, phân biệt cặp từ dễ nhầm & luyện Phrasal Verbs.',
  welcomeMsg: {
    text: "Hey! Ask me about any word, or try using phrasal verbs like 'look up', 'give up', or 'hang out'!",
    ipa: '/heɪ/',
    translation: 'Này! Hỏi mình bất kỳ từ nào, hoặc thử dùng các cụm động từ như "look up", "give up", "hang out" nhé!',
    notes: '💡 Nhắc mình bất kỳ từ nào trong kho từ, mình sẽ giải nghĩa & cho ví dụ ngay.'
  },
  quickTopics: [{
    label: '🆚 Phân biệt life & line',
    prompt: 'What is the difference between life and line?'
  }, {
    label: '☕ Rủ đi chơi (hang out)',
    prompt: 'Do you want to hang out at a coffee shop?'
  }, {
    label: '💪 Động viên (give up)',
    prompt: 'I will never give up learning English!'
  }, {
    label: '🧪 Thử sai V-ing',
    prompt: 'She is sweep the floor.'
  }]
}];
function analyzeEnglishGrammar(input) {
  if (!input || typeof input !== 'string') return {
    hasError: false
  };
  const text = input.trim();
  const lower = text.toLowerCase();
  const missingBe = text.match(/\b(i|he|she|it|we|you|they|a man|a woman)\s+(pulling|lying|examining|wiping|posting|wrapping|sweeping|driving|vacuuming|stacking|arranging|carrying)\b/i);
  if (missingBe) {
    const subj = missingBe[1].toLowerCase();
    const be = subj === 'i' ? 'am' : subj === 'we' || subj === 'you' || subj === 'they' ? 'are' : 'is';
    return {
      hasError: true,
      errorSnippet: missingBe[0],
      corrected: text.replace(missingBe[0], `${missingBe[1]} ${be} ${missingBe[2]}`),
      explanation: `Thì hiện tại tiếp diễn cần động từ "to be" (${be}) trước V-ing: [Chủ ngữ] + am/is/are + V-ing.`
    };
  }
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
      explanation: `Sau "${beBare[1]}" khi diễn tả hành động đang diễn ra, động từ phải thêm "-ing" (${verb} → ${fixedVerb}).`
    };
  }
  const thirdPerson = text.match(/\b(he|she|it)\s+(pull|push|lie|repair|ride|park|weave|stack|carry|wipe|wear|spread|arrange|place|post|wrap|sweep|drive|scatter|refill|achieve|agree|avoid|believe|borrow|bother|celebrate|choose|compare|complain|confirm|connect|consider|accomplish|announce|appoint|approve|assign|attend|collaborate|commit|compete|complete|cooperate|deliver|develop|discuss|employ|encourage|estimate|evaluate|expand|handle|improve)\b/i);
  if (thirdPerson) {
    const verb = thirdPerson[2].toLowerCase();
    const sForm = verb === 'carry' ? 'carries' : verb.endsWith('sh') || verb.endsWith('ss') || verb.endsWith('ch') ? `${verb}es` : `${verb}s`;
    return {
      hasError: true,
      errorSnippet: thirdPerson[0],
      corrected: text.replace(thirdPerson[0], `${thirdPerson[1]} ${sForm}`),
      explanation: `Chủ ngữ ngôi 3 số ít (${thirdPerson[1]}) ở hiện tại đơn phải chia động từ (${verb} → ${sForm}).`
    };
  }
  if (/\bwrong\s+(?:a|the|this|my|some)\s+(?:gift|box|mug|item|present|package|parcel)\b/i.test(lower)) {
    return {
      hasError: true,
      errorSnippet: text.match(/\bwrong\s+(?:a|the|this|my|some)\s+\w+/i)[0],
      corrected: text.replace(/\bwrong\b/i, 'wrap'),
      explanation: 'Bạn đang dùng "wrong" (sai, nhầm) thay vì "wrap" (bọc, gói)!'
    };
  }
  if (/\b(in a|long|straight|waiting)\s+(?:\w+\s+)?life\b/i.test(lower) || /\bstand in (?:a )?life\b/i.test(lower)) {
    return {
      hasError: true,
      errorSnippet: 'life (/laɪf/ - cuộc sống)',
      corrected: text.replace(/\blife\b/gi, 'line'),
      explanation: '"life" là cuộc sống; khi nói xếp hàng/đường kẻ, hãy dùng "line" (/laɪn/).'
    };
  }
  return {
    hasError: false
  };
}
function getBuiltInEnglishAIResponse(userText, allVocab, personaId = 'tutor') {
  const q = userText.trim().toLowerCase();
  const grammarRes = analyzeEnglishGrammar(userText);
  const matchedWord = allVocab.find(w => {
    const target = w.word.toLowerCase();
    return new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(q);
  });
  let reply;
  if (q.includes('life') && q.includes('line')) {
    reply = {
      text: "'Life' /laɪf/ means cuộc sống (daily life), while 'line' /laɪn/ means đường kẻ/hàng (wait in line).",
      ipa: '/laɪf/ ≠ /laɪn/',
      translation: '"Life" nghĩa là cuộc sống, còn "line" nghĩa là đường kẻ, hàng, dây.',
      notes: '💡 Mẹo nhớ: li-FE = cuộc sống, li-NE = hàng/đường kẻ.'
    };
  } else if (matchedWord) {
    reply = {
      text: `Nice use of "${matchedWord.word}"! ${matchedWord.sentence || `Try using "${matchedWord.word}" in daily conversation.`}`,
      ipa: matchedWord.ipa || '',
      translation: `Từ "${matchedWord.word}" (${matchedWord.meaning}). ${matchedWord.translation || ''}`,
      notes: matchedWord.note ? `💡 ${matchedWord.note}` : '💡 Hãy thử đặt thêm câu khác với một từ mới bất kỳ nhé!'
    };
  } else if (personaId === 'clerk') {
    reply = {
      text: 'Certainly! Please place your items at the counter, and let me know if you need a discount or a receipt.',
      ipa: '/ˈsɜːrtənli/',
      translation: 'Chắc chắn rồi! Vui lòng đặt đồ tại quầy và báo tôi nếu bạn cần giảm giá hoặc hóa đơn nhé.',
      notes: '💡 Gợi ý từ: counter, wrap, discount, receipt, luggage, check in.'
    };
  } else if (personaId === 'manager') {
    reply = {
      text: 'Good point! Let us discuss the strategy with our colleagues and stick to the deadline.',
      ipa: '/ɡʊd pɔɪnt/',
      translation: 'Ý kiến hay! Hãy cùng đồng nghiệp thảo luận chiến lược và bám sát hạn chót nhé.',
      notes: '💡 Gợi ý từ: collaborate, deadline, strategy, feedback, improve.'
    };
  } else {
    reply = {
      text: "Great effort! Try writing a sentence using words like 'achieve', 'collaborate', 'explore', 'look forward to', or 'pulling'.",
      ipa: '/ɡreɪt ˈefərt/',
      translation: 'Bạn làm tốt lắm! Thử viết câu với các từ như "achieve", "collaborate", "explore", "look forward to" hoặc "pulling" nhé.',
      notes: '💡 Gõ câu sai thử (như "He pulling a cart.") để xem AI bắt lỗi ngữ pháp ngay!'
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
async function callExternalAI(userText, apiKey, persona) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const systemPrompt = `You are roleplaying as "${persona.name}" (${persona.role}) helping a Vietnamese learner practice English vocabulary.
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
// AI CHATBOT MODAL
// ==========================================
function AIChatModal({
  darkMode,
  onClose,
  muted,
  onGainXp,
  allVocab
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
      let replyData;
      if (apiKey.trim() && aiProvider === 'gemini') {
        try {
          replyData = await callExternalAI(text, apiKey.trim(), currentPersona);
        } catch {
          replyData = getBuiltInEnglishAIResponse(text, allVocab, selectedPersonaId);
        }
      } else {
        await new Promise(r => setTimeout(r, 450));
        replyData = getBuiltInEnglishAIResponse(text, allVocab, selectedPersonaId);
      }
      setMessages(prev => [...prev, {
        id: 'ai_' + Date.now(),
        sender: 'ai',
        personaId: selectedPersonaId,
        ...replyData,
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
    className: `w-full max-w-2xl h-[94vh] sm:h-[88vh] rounded-3xl border flex flex-col shadow-2xl overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `p-4 border-b flex items-center justify-between ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-11 h-11 rounded-2xl bg-gradient-to-tr ${currentPersona.gradient} flex items-center justify-center text-white text-xl shadow-lg font-bold`
  }, currentPersona.char), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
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
    className: `p-2 rounded-xl ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "C\xE0i \u0111\u1EB7t AI Key"
  }, /*#__PURE__*/React.createElement(Settings, {
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: `p-2 rounded-xl ${darkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "\u0110\xF3ng"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-5 h-5"
  })))), /*#__PURE__*/React.createElement("div", {
    className: `px-4 py-2 border-b flex items-center gap-2 overflow-x-auto ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-400 shrink-0 flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Users, {
    className: "w-3.5 h-3.5 text-rose-500"
  }), " Nh\xE2n v\u1EADt:"), AI_PERSONAS.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    onClick: () => handleSelectPersona(p.id),
    className: `shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${p.id === selectedPersonaId ? `bg-gradient-to-r ${p.gradient} text-white shadow-md scale-105` : darkMode ? 'bg-slate-800/80 hover:bg-slate-800 text-slate-400 border border-slate-700/60' : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-4 h-4 rounded-md bg-black/20 flex items-center justify-center text-[10px] font-black"
  }, p.char), /*#__PURE__*/React.createElement("span", null, p.shortName)))), showSettings && /*#__PURE__*/React.createElement("div", {
    className: `p-4 border-b space-y-2 text-xs ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-100 border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center font-bold"
  }, /*#__PURE__*/React.createElement("span", null, "C\xE0i \u0111\u1EB7t AI (T\xF9y ch\u1ECDn)"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSettings(false),
    className: "text-slate-400 hover:underline"
  }, "\u0110\xF3ng")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-400"
  }, "M\u1EB7c \u0111\u1ECBnh d\xF9ng AI Offline t\xEDch h\u1EE3p s\u1EB5n. N\u1EBFu mu\u1ED1n linh ho\u1EA1t h\u01A1n, d\xE1n Gemini API Key:"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "password",
    placeholder: "D\xE1n Gemini API Key...",
    value: apiKey,
    onChange: e => setApiKey(e.target.value),
    className: `flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => saveSettings(apiKey, apiKey.trim() ? 'gemini' : 'builtin'),
    className: "px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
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
      className: `w-8 h-8 rounded-xl bg-gradient-to-tr ${msgPersona.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0`
    }, msgPersona.char), /*#__PURE__*/React.createElement("div", {
      className: `max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 space-y-2 shadow-sm ${isAI ? darkMode ? 'bg-slate-800/90 border border-slate-700 text-slate-100' : 'bg-slate-100 border border-slate-200 text-slate-800' : 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-none'}`
    }, isAI ? /*#__PURE__*/React.createElement("div", {
      className: "space-y-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start justify-between gap-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-base sm:text-lg font-bold leading-snug"
    }, msg.text), /*#__PURE__*/React.createElement("button", {
      onClick: () => speakText(msg.text, muted),
      className: "p-1.5 rounded-full hover:bg-indigo-500/10 text-indigo-400 shrink-0",
      title: "Nghe ph\xE1t \xE2m"
    }, /*#__PURE__*/React.createElement(Volume2, {
      className: "w-5 h-5"
    }))), msg.ipa && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-semibold text-amber-400 font-mono"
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
    className: `p-3 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`
  }, currentPersona.shortName, " \u0111ang tr\u1EA3 l\u1EDDi...")), /*#__PURE__*/React.createElement("div", {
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
    className: `flex-1 px-4 py-3 rounded-2xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500/50 ${darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400'}`
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: !inputText.trim() || isTyping,
    className: "p-3 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:opacity-90 disabled:opacity-40 text-white font-bold flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(Send, {
    className: "w-5 h-5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline text-sm"
  }, "G\u1EEDi"))))));
}

// ==========================================
// ADD CUSTOM VOCABULARY MODAL
// ==========================================
function AddWordModal({
  darkMode,
  onClose,
  onAddSingle,
  onAddBulk
}) {
  const [tab, setTab] = useState('single'); // 'single' | 'bulk'
  const [word, setWord] = useState('');
  const [pos, setPos] = useState('n');
  const [ipa, setIpa] = useState('');
  const [meaning, setMeaning] = useState('');
  const [sentence, setSentence] = useState('');
  const [translation, setTranslation] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [feedback, setFeedback] = useState('');
  const handleSingleSubmit = e => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;
    onAddSingle({
      word: word.trim(),
      pos: pos.trim() || 'v',
      ipa: ipa.trim(),
      meaning: meaning.trim(),
      sentence: sentence.trim(),
      translation: translation.trim()
    });
    setWord('');
    setIpa('');
    setMeaning('');
    setSentence('');
    setTranslation('');
    setFeedback('Đã thêm từ mới thành công!');
    setTimeout(() => setFeedback(''), 2500);
  };
  const handleBulkSubmit = e => {
    e.preventDefault();
    if (!bulkText.trim()) return;
    const count = onAddBulk(bulkText);
    if (count > 0) {
      setBulkText('');
      setFeedback(`Đã nhập thêm ${count} từ mới vào bộ "Từ Của Tôi"!`);
      setTimeout(() => setFeedback(''), 3000);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-full max-w-lg p-6 rounded-3xl border space-y-5 shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b pb-3 border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2 rounded-xl bg-emerald-500/15 text-emerald-400"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-extrabold text-lg"
  }, "Th\xEAm T\u1EEB M\u1EDBi C\u1EE7a B\u1EA1n"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "L\u01B0u t\u1EF1 \u0111\u1ED9ng tr\xEAn tr\xECnh duy\u1EC7t \u0111\u1EC3 \xF4n t\u1EADp c\xF9ng c\xE1c game"))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "p-2 text-slate-400 hover:text-white"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-5 h-5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setTab('single'),
    className: `flex-1 py-2 rounded-xl text-xs font-bold border ${tab === 'single' ? 'bg-indigo-600 border-indigo-500 text-white' : darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`
  }, "Th\xEAm t\u1EEBng t\u1EEB"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setTab('bulk'),
    className: `flex-1 py-2 rounded-xl text-xs font-bold border ${tab === 'bulk' ? 'bg-indigo-600 border-indigo-500 text-white' : darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`
  }, "D\xE1n danh s\xE1ch nhanh")), feedback && /*#__PURE__*/React.createElement("div", {
    className: "p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold"
  }, "\u2705 ", feedback), tab === 'single' ? /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSingleSubmit,
    className: "space-y-3 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-span-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "T\u1EEB ti\u1EBFng Anh *"), /*#__PURE__*/React.createElement("input", {
    required: true,
    value: word,
    onChange: e => setWord(e.target.value),
    placeholder: "VD: accomplish",
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "T\u1EEB lo\u1EA1i"), /*#__PURE__*/React.createElement("select", {
    value: pos,
    onChange: e => setPos(e.target.value),
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  }, /*#__PURE__*/React.createElement("option", {
    value: "n"
  }, "n (Danh t\u1EEB)"), /*#__PURE__*/React.createElement("option", {
    value: "v"
  }, "v (\u0110\u1ED9ng t\u1EEB)"), /*#__PURE__*/React.createElement("option", {
    value: "adj"
  }, "adj (T\xEDnh t\u1EEB)"), /*#__PURE__*/React.createElement("option", {
    value: "adv"
  }, "adv (Tr\u1EA1ng t\u1EEB)"), /*#__PURE__*/React.createElement("option", {
    value: "phr"
  }, "phr (C\u1EE5m t\u1EEB)")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "Ngh\u0129a ti\u1EBFng Vi\u1EC7t *"), /*#__PURE__*/React.createElement("input", {
    required: true,
    value: meaning,
    onChange: e => setMeaning(e.target.value),
    placeholder: "VD: ho\xE0n th\xE0nh",
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "Phi\xEAn \xE2m IPA"), /*#__PURE__*/React.createElement("input", {
    value: ipa,
    onChange: e => setIpa(e.target.value),
    placeholder: "VD: /\u0259\u02C8k\u0251\u02D0mpl\u026A\u0283/",
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "C\xE2u v\xED d\u1EE5 (t\xF9y ch\u1ECDn)"), /*#__PURE__*/React.createElement("input", {
    value: sentence,
    onChange: e => setSentence(e.target.value),
    placeholder: "VD: We accomplished the task on time.",
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-400"
  }, "D\u1ECBch v\xED d\u1EE5 (t\xF9y ch\u1ECDn)"), /*#__PURE__*/React.createElement("input", {
    value: translation,
    onChange: e => setTranslation(e.target.value),
    placeholder: "VD: Ch\xFAng t\xF4i ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5 \u0111\xFAng h\u1EA1n.",
    className: `w-full mt-1 px-3 py-2 rounded-xl border outline-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "w-full py-3 rounded-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-90"
  }, "+ L\u01B0u T\u1EEB M\u1EDBi")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleBulkSubmit,
    className: "space-y-3 text-xs"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-slate-400 leading-relaxed"
  }, "Nh\u1EADp m\u1ED7i t\u1EEB tr\xEAn m\u1ED9t d\xF2ng theo m\u1EABu ", /*#__PURE__*/React.createElement("code", {
    className: "text-amber-400"
  }, "t\u1EEB | phi\xEAn \xE2m | ngh\u0129a"), " ho\u1EB7c ", /*#__PURE__*/React.createElement("code", {
    className: "text-amber-400"
  }, "t\u1EEB : ngh\u0129a"), ":"), /*#__PURE__*/React.createElement("textarea", {
    rows: 6,
    value: bulkText,
    onChange: e => setBulkText(e.target.value),
    placeholder: "diligent | /ˈdɪlɪdʒənt/ | chăm chỉ\npersistent : kiên trì\nreliable | /rɪˈlaɪəbəl/ | đáng tin cậy",
    className: `w-full p-3 rounded-xl border outline-none text-sm font-mono ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-300'}`
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "w-full py-3 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm hover:opacity-90"
  }, "Nh\u1EADp Danh S\xE1ch T\u1EEB"))));
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [muted, setMuted] = useState(false);
  const [activeDeck, setActiveDeck] = useState('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [customWords, setCustomWords] = useState(() => {
    try {
      const saved = localStorage.getItem('eng_custom_vocab');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [xp, setXp] = useState(() => Number(localStorage.getItem('eng_vocab_xp')) || 0);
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
        match: 0,
        typing: 0
      };
    } catch {
      return {
        speedrun: 0,
        quiz: 0,
        match: 0,
        typing: 0
      };
    }
  });
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showAIChatModal, setShowAIChatModal] = useState(false);
  const [showAddWordModal, setShowAddWordModal] = useState(false);
  const [mode, setMode] = useState('hub');
  useEffect(() => {
    localStorage.setItem('eng_custom_vocab', JSON.stringify(customWords));
  }, [customWords]);
  useEffect(() => {
    localStorage.setItem('eng_vocab_xp', String(xp));
  }, [xp]);
  useEffect(() => {
    localStorage.setItem('eng_vocab_mastered', JSON.stringify([...masteredWords]));
  }, [masteredWords]);
  useEffect(() => {
    localStorage.setItem('eng_vocab_scores', JSON.stringify(highScores));
  }, [highScores]);
  const allVocab = useMemo(() => [...BASE_VOCAB, ...customWords], [customWords]);
  const deckWords = useMemo(() => {
    if (activeDeck === 'all') return allVocab;
    if (activeDeck === 'custom') return customWords;
    return allVocab.filter(w => w.deck === activeDeck);
  }, [activeDeck, allVocab, customWords]);
  const activePracticeWords = useMemo(() => {
    if (!onlyUnmastered) return deckWords;
    const unmastered = deckWords.filter(w => !masteredWords.has(w.id));
    return unmastered.length > 0 ? unmastered : deckWords;
  }, [deckWords, onlyUnmastered, masteredWords]);
  const playerLevel = Math.floor(xp / 100) + 1;
  const currentXpProgress = xp % 100;
  const title = getPlayerTitle(playerLevel);
  const gainXp = amount => {
    setXp(prev => {
      const next = prev + amount;
      if (Math.floor(next / 100) > Math.floor(prev / 100) && !muted) sfx.levelUp();
      return next;
    });
  };
  const toggleMastered = wordId => {
    setMasteredWords(prev => {
      const updated = new Set(prev);
      if (updated.has(wordId)) updated.delete(wordId);else {
        updated.add(wordId);
        gainXp(10);
      }
      return updated;
    });
  };
  const handleAddSingle = item => {
    const newEntry = {
      id: 'c_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      deck: 'custom',
      ...item
    };
    setCustomWords(prev => [newEntry, ...prev]);
    gainXp(5);
  };
  const handleAddBulk = raw => {
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const added = [];
    lines.forEach((line, i) => {
      let word = '',
        ipa = '',
        meaning = '';
      if (line.includes('|')) {
        const parts = line.split('|').map(s => s.trim());
        if (parts.length >= 3) {
          word = parts[0];
          ipa = parts[1];
          meaning = parts.slice(2).join(', ');
        } else if (parts.length === 2) {
          word = parts[0];
          meaning = parts[1];
        }
      } else if (line.includes(':')) {
        const idx = line.indexOf(':');
        word = line.slice(0, idx).trim();
        meaning = line.slice(idx + 1).trim();
      }
      if (word && meaning) {
        added.push({
          id: 'cb_' + Date.now() + '_' + i,
          deck: 'custom',
          pos: 'custom',
          word,
          ipa,
          meaning,
          sentence: '',
          translation: ''
        });
      }
    });
    if (added.length > 0) {
      setCustomWords(prev => [...added, ...prev]);
      gainXp(added.length * 5);
    }
    return added.length;
  };
  const deleteCustomWord = id => {
    setCustomWords(prev => prev.filter(w => w.id !== id));
    setMasteredWords(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };
  const resetProgress = () => {
    setMasteredWords(new Set());
    setXp(0);
    setHighScores({
      speedrun: 0,
      quiz: 0,
      match: 0,
      typing: 0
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
  }), /*#__PURE__*/React.createElement("header", {
    className: `sticky top-0 z-40 backdrop-blur-md border-b ${darkMode ? 'bg-slate-900/80 border-slate-800 shadow-lg shadow-black/20' : 'bg-white/80 border-slate-200 shadow-sm'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 cursor-pointer group",
    onClick: () => setMode('hub')
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-500 p-2.5 rounded-2xl shadow-lg text-white font-black text-lg flex items-center justify-center group-hover:scale-105 transition-transform"
  }, "EN"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent"
  }, "EngVocab Master"), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
  }, allVocab.length, " T\u1EEB V\u1EF1ng")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 font-medium"
  }, title))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 sm:gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (!muted) sfx.click();
      setShowAddWordModal(true);
    },
    className: "flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition",
    title: "T\u1EF1 th\xEAm t\u1EEB m\u1EDBi c\u1EE7a b\u1EA1n"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "w-3.5 h-3.5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "Th\xEAm t\u1EEB")), /*#__PURE__*/React.createElement("div", {
    onClick: () => setShowStatsModal(true),
    className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-700'}`
  }, /*#__PURE__*/React.createElement(Award, {
    className: "w-4 h-4 text-amber-500"
  }), /*#__PURE__*/React.createElement("span", null, "LV.", playerLevel), /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-2 bg-slate-700 rounded-full overflow-hidden ml-1 hidden md:block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-400 h-full transition-all",
    style: {
      width: `${currentXpProgress}%`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: `hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${darkMode ? 'bg-slate-800 border-slate-700 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`
  }, /*#__PURE__*/React.createElement(Zap, {
    className: "w-4 h-4 text-emerald-500"
  }), /*#__PURE__*/React.createElement("span", null, xp, " XP")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center border-l border-slate-700/50 pl-2 gap-1"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowStatsModal(true),
    className: `p-2 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "Th\u1ED1ng k\xEA"
  }, /*#__PURE__*/React.createElement(BarChart2, {
    className: "w-5 h-5 text-indigo-400"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMuted(!muted),
    className: `p-2 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: muted ? 'Bật âm thanh' : 'Tắt âm thanh'
  }, muted ? /*#__PURE__*/React.createElement(VolumeX, {
    className: "w-5 h-5 text-red-400"
  }) : /*#__PURE__*/React.createElement(Volume2, {
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setDarkMode(!darkMode),
    className: `p-2 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
    title: "\u0110\u1ED5i giao di\u1EC7n"
  }, darkMode ? /*#__PURE__*/React.createElement(Sun, {
    className: "w-5 h-5 text-amber-300"
  }) : /*#__PURE__*/React.createElement(Moon, {
    className: "w-5 h-5 text-indigo-600"
  })))))), /*#__PURE__*/React.createElement("main", {
    className: "max-w-5xl mx-auto px-4 py-8"
  }, mode === 'hub' && /*#__PURE__*/React.createElement(HubView, {
    activeDeck: activeDeck,
    setActiveDeck: setActiveDeck,
    allVocab: allVocab,
    deckWords: deckWords,
    customWords: customWords,
    onlyUnmastered: onlyUnmastered,
    setOnlyUnmastered: setOnlyUnmastered,
    setMode: m => {
      if (!muted) sfx.click();
      if (m === 'ai-chat') setShowAIChatModal(true);else setMode(m);
    },
    darkMode: darkMode,
    muted: muted,
    masteredWords: masteredWords,
    toggleMastered: toggleMastered,
    deleteCustomWord: deleteCustomWord,
    onOpenAIChat: () => setShowAIChatModal(true),
    onOpenAddWord: () => setShowAddWordModal(true)
  }), mode === 'flashcards' && /*#__PURE__*/React.createElement(FlashcardView, {
    words: activePracticeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    masteredWords: masteredWords,
    toggleMastered: toggleMastered
  }), mode === 'typing' && /*#__PURE__*/React.createElement(TypingPracticeView, {
    words: activePracticeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    updateHighScore: sc => updateHighScore('typing', sc)
  }), mode === 'quiz' && /*#__PURE__*/React.createElement(QuizQuestView, {
    words: activePracticeWords,
    allVocab: allVocab,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    updateHighScore: sc => updateHighScore('quiz', sc)
  }), mode === 'match' && /*#__PURE__*/React.createElement(WordMatchView, {
    words: activePracticeWords,
    onBack: () => setMode('hub'),
    darkMode: darkMode,
    muted: muted,
    onGainXp: gainXp,
    updateHighScore: sc => updateHighScore('match', sc)
  }), mode === 'speedrun' && /*#__PURE__*/React.createElement(SpeedRunView, {
    words: activePracticeWords,
    allVocab: allVocab,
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
    className: "relative p-3.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 text-white shadow-xl shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border-2 border-white/20"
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
    masteredCount: masteredWords.size,
    totalCount: allVocab.length,
    highScores: highScores,
    title: title,
    onReset: resetProgress
  }), showAIChatModal && /*#__PURE__*/React.createElement(AIChatModal, {
    darkMode: darkMode,
    onClose: () => setShowAIChatModal(false),
    muted: muted,
    onGainXp: gainXp,
    allVocab: allVocab
  }), showAddWordModal && /*#__PURE__*/React.createElement(AddWordModal, {
    darkMode: darkMode,
    onClose: () => setShowAddWordModal(false),
    onAddSingle: handleAddSingle,
    onAddBulk: handleAddBulk
  }));
}

// ==========================================
// 1. HUB / HOME VIEW
// ==========================================
function HubView({
  activeDeck,
  setActiveDeck,
  allVocab,
  deckWords,
  customWords,
  onlyUnmastered,
  setOnlyUnmastered,
  setMode,
  darkMode,
  muted,
  masteredWords,
  toggleMastered,
  deleteCustomWord,
  onOpenAIChat,
  onOpenAddWord
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [tableFilter, setTableFilter] = useState('all'); // 'all' | 'unmastered' | 'mastered'
  const [showTable, setShowTable] = useState(true);
  const modes = [{
    id: 'flashcards',
    title: 'Flashcard Master',
    desc: 'Lật thẻ xem từ loại, IPA, nghĩa Việt, câu ví dụ & nghe phát âm chuẩn.',
    icon: Layers,
    color: 'from-blue-500 to-indigo-600',
    badge: 'Ghi Nhớ'
  }, {
    id: 'typing',
    title: 'Luyện Gõ Chính Tả',
    desc: 'Nghe phát âm & xem nghĩa Việt để gõ lại chính xác từ tiếng Anh.',
    icon: Keyboard,
    color: 'from-cyan-500 to-blue-600',
    badge: 'Nhớ Mặt Chữ'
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
    desc: 'Nối từ tiếng Anh & IPA với nghĩa tiếng Việt trên bảng ô.',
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
    desc: 'Đóng vai 4 nhân vật luyện đặt câu & sửa lỗi ngữ pháp, từ dễ nhầm.',
    icon: Bot,
    color: 'from-rose-500 to-pink-600',
    badge: '4 Nhân Vật'
  }];
  const deckInfo = DECK_LIST.find(d => d.id === activeDeck) || DECK_LIST[0];
  const masteredInDeck = deckWords.filter(w => masteredWords.has(w.id)).length;
  const unmasteredInDeck = deckWords.length - masteredInDeck;
  const percentMastered = deckWords.length > 0 ? Math.round(masteredInDeck / deckWords.length * 100) : 0;
  const filteredTableWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return deckWords.filter(w => {
      if (tableFilter === 'mastered' && !masteredWords.has(w.id)) return false;
      if (tableFilter === 'unmastered' && masteredWords.has(w.id)) return false;
      if (!q) return true;
      return w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q);
    });
  }, [deckWords, searchQuery, tableFilter, masteredWords]);
  const noWordsInDeck = deckWords.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-8 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: `relative overflow-hidden rounded-3xl p-6 sm:p-8 border shadow-xl ${darkMode ? 'bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border-slate-800' : 'bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-amber-500/10 border-blue-100'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 max-w-2xl space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full bg-indigo-500/20 text-indigo-400 inline-flex items-center gap-1 border border-indigo-500/30"
  }, /*#__PURE__*/React.createElement(Sparkles, {
    className: "w-3.5 h-3.5"
  }), " M\u1EDF R\u1ED9ng V\u1ED1n T\u1EEB Ti\u1EBFng Anh"), /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 text-xs font-bold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20"
  }, allVocab.length, " T\u1EEB v\u1EF1ng \xB7 IPA \xB7 Ph\xE1t \xE2m en-US"), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenAddWord,
    className: "px-3 py-1 text-xs font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:scale-105 transition flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "w-3.5 h-3.5"
  }), " T\u1EF1 th\xEAm t\u1EEB m\u1EDBi"), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenAIChat,
    className: "px-3 py-1 text-xs font-bold rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:scale-105 transition flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Bot, {
    className: "w-3.5 h-3.5"
  }), " AI Luy\u1EC7n C\xE2u")), /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-4xl font-extrabold tracking-tight"
  }, deckInfo.label, " (", deckWords.length, " t\u1EEB)"), /*#__PURE__*/React.createElement("p", {
    className: `${darkMode ? 'text-slate-400' : 'text-slate-600'} text-sm sm:text-base leading-relaxed`
  }, "\u0110\xE3 thu\u1ED9c: ", /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-400 font-bold"
  }, masteredInDeck, "/", deckWords.length), " t\u1EEB (", percentMastered, "%). C\xF2n ", /*#__PURE__*/React.createElement("span", {
    className: "text-amber-400 font-bold"
  }, unmasteredInDeck), " t\u1EEB c\u1EA7n \xF4n t\u1EADp!"), /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-md h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 transition-all duration-500",
    style: {
      width: `${percentMastered}%`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "absolute right-6 bottom-2 opacity-10 sm:opacity-15 pointer-events-none select-none text-8xl sm:text-9xl font-black text-indigo-500"
  }, "ABC")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-4 flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(BookOpen, {
    className: "w-4 h-4 text-indigo-400"
  }), " Ch\u1ECDn Ch\u1EE7 \u0110\u1EC1 T\u1EEB V\u1EF1ng"), /*#__PURE__*/React.createElement("label", {
    className: "flex items-center gap-2 text-xs font-semibold cursor-pointer select-none"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: onlyUnmastered,
    onChange: e => setOnlyUnmastered(e.target.checked),
    className: "rounded accent-indigo-500"
  }), /*#__PURE__*/React.createElement("span", {
    className: onlyUnmastered ? 'text-amber-400' : 'text-slate-400'
  }, "Ch\u1EC9 luy\u1EC7n t\u1EEB ch\u01B0a thu\u1ED9c"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
  }, DECK_LIST.map(deck => {
    const isSelected = activeDeck === deck.id;
    const list = deck.id === 'all' ? allVocab : deck.id === 'custom' ? customWords : allVocab.filter(w => w.deck === deck.id);
    const mCount = list.filter(w => masteredWords.has(w.id)).length;
    const pct = list.length > 0 ? Math.round(mCount / list.length * 100) : 0;
    return /*#__PURE__*/React.createElement("button", {
      key: deck.id,
      onClick: () => {
        if (!muted) sfx.click();
        setActiveDeck(deck.id);
      },
      className: `relative p-4 rounded-2xl border transition-all text-left overflow-hidden ${isSelected ? 'border-indigo-500 shadow-lg shadow-indigo-500/20 bg-gradient-to-b from-indigo-500/15 to-transparent scale-[1.02]' : darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-1 mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: `text-sm font-black ${isSelected ? 'text-indigo-400' : darkMode ? 'text-slate-200' : 'text-slate-700'}`
    }, deck.label), isSelected ? /*#__PURE__*/React.createElement(CheckCircle2, {
      className: "w-4 h-4 text-indigo-400 shrink-0"
    }) : /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold text-slate-500"
    }, pct, "%")), /*#__PURE__*/React.createElement("p", {
      className: "text-[11px] text-slate-400 mb-2"
    }, list.length, " t\u1EEB \xB7 ", deck.desc), /*#__PURE__*/React.createElement("div", {
      className: "w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-indigo-500 h-full transition-all",
      style: {
        width: `${pct}%`
      }
    })));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold tracking-wider uppercase text-slate-400 mb-4 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Trophy, {
    className: "w-4 h-4 text-amber-500"
  }), " Ch\u1ECDn Ch\u1EBF \u0110\u1ED9 Luy\u1EC7n T\u1EADp"), noWordsInDeck ? /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-2xl border text-center space-y-3 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-400"
  }, "B\u1ED9 \"T\u1EEB C\u1EE7a T\xF4i\" ch\u01B0a c\xF3 t\u1EEB n\xE0o. H\xE3y th\xEAm t\u1EEB m\u1EDBi \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u luy\u1EC7n t\u1EADp!"), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenAddWord,
    className: "px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
  }, "+ Th\xEAm T\u1EEB M\u1EDBi Ngay")) : /*#__PURE__*/React.createElement("div", {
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
      className: "font-bold text-base group-hover:text-indigo-400 transition"
    }, m.title), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 shrink-0"
    }, m.badge)), /*#__PURE__*/React.createElement("p", {
      className: `text-xs sm:text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`
    }, m.desc), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 flex items-center text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform"
    }, isAIChat ? 'Trò chuyện ngay' : 'Bắt đầu ngay', " ", /*#__PURE__*/React.createElement(ArrowRight, {
      className: "w-3.5 h-3.5 ml-1"
    })))));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-3 flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold tracking-wider uppercase text-slate-400 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Search, {
    className: "w-4 h-4 text-indigo-400"
  }), " Tra C\u1EE9u & Danh S\xE1ch T\u1EEB (", filteredTableWords.length, ")"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowTable(s => !s),
    className: "text-xs font-bold text-indigo-400 hover:underline"
  }, showTable ? 'Thu gọn bảng ▲' : 'Mở bảng từ ▼')), showTable && /*#__PURE__*/React.createElement("div", {
    className: `rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `p-3 border-b flex flex-wrap items-center gap-2 ${darkMode ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-slate-50'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex-1 min-w-[200px]"
  }, /*#__PURE__*/React.createElement(Search, {
    className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: "T\xECm t\u1EEB ti\u1EBFng Anh ho\u1EB7c ngh\u0129a ti\u1EBFng Vi\u1EC7t...",
    className: `w-full pl-9 pr-3 py-2 rounded-xl border text-xs sm:text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-300'}`
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1 text-xs"
  }, [{
    id: 'all',
    label: 'Tất cả'
  }, {
    id: 'unmastered',
    label: 'Chưa thuộc'
  }, {
    id: 'mastered',
    label: 'Đã thuộc'
  }].map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => setTableFilter(f.id),
    className: `px-3 py-2 rounded-xl font-semibold border transition ${tableFilter === f.id ? 'bg-indigo-600 border-indigo-500 text-white' : darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-600'}`
  }, f.label)))), /*#__PURE__*/React.createElement("div", {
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
  }, "Ngh\u0129a & V\xED d\u1EE5"), /*#__PURE__*/React.createElement("th", {
    className: "px-4 py-3 text-center"
  }, "Thao t\xE1c"))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-slate-800/60"
  }, filteredTableWords.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 4,
    className: "px-4 py-8 text-center text-slate-400 text-xs"
  }, "Kh\xF4ng t\xECm th\u1EA5y t\u1EEB n\xE0o ph\xF9 h\u1EE3p.")) : filteredTableWords.map(w => {
    const isM = masteredWords.has(w.id);
    const isCustom = w.deck === 'custom';
    return /*#__PURE__*/React.createElement("tr", {
      key: w.id,
      className: darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'
    }, /*#__PURE__*/React.createElement("td", {
      className: "px-4 py-3 font-bold text-indigo-400"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 flex-wrap"
    }, /*#__PURE__*/React.createElement("span", null, w.word), w.pos && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-semibold"
    }, w.pos)), w.note && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-normal text-amber-400/90 mt-0.5"
    }, w.note)), /*#__PURE__*/React.createElement("td", {
      className: "px-4 py-3 text-amber-500 font-mono text-xs whitespace-nowrap"
    }, w.ipa || '—'), /*#__PURE__*/React.createElement("td", {
      className: "px-4 py-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-medium"
    }, w.meaning), w.sentence && /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-400 italic mt-0.5"
    }, w.sentence)), /*#__PURE__*/React.createElement("td", {
      className: "px-4 py-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-center gap-1.5"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => speakText(w.word, muted),
      className: "p-1.5 rounded-full hover:bg-indigo-500/15 text-indigo-400",
      title: "Nghe ph\xE1t \xE2m"
    }, /*#__PURE__*/React.createElement(Volume2, {
      className: "w-4 h-4"
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => toggleMastered(w.id),
      className: `p-1.5 rounded-full transition ${isM ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-500 hover:text-emerald-400'}`,
      title: isM ? 'Đã thuộc' : 'Đánh dấu đã thuộc'
    }, /*#__PURE__*/React.createElement(CheckCircle, {
      className: "w-4 h-4"
    })), isCustom && /*#__PURE__*/React.createElement("button", {
      onClick: () => deleteCustomWord(w.id),
      className: "p-1.5 rounded-full hover:bg-red-500/15 text-red-400",
      title: "X\xF3a t\u1EEB n\xE0y"
    }, /*#__PURE__*/React.createElement(Trash2, {
      className: "w-4 h-4"
    })))));
  })))))));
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
  if (!currentWord) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleShuffle,
    className: `px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-amber-400' : 'bg-slate-200 text-amber-700'}`
  }, /*#__PURE__*/React.createElement(Shuffle, {
    className: "w-3.5 h-3.5"
  }), /*#__PURE__*/React.createElement("span", null, "X\xE1o th\u1EBB")), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setIsShuffled(!isShuffled);
      setIndex(0);
      setFlipped(false);
    },
    className: `px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${isShuffled ? 'border-amber-500/40 text-amber-400 bg-amber-500/10' : 'border-slate-700 text-slate-400'}`
  }, isShuffled ? '🎲 Ngẫu nhiên' : '🔤 Thứ tự gốc'), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-semibold text-slate-400 ml-1"
  }, index + 1, " / ", deck.length))), /*#__PURE__*/React.createElement("div", {
    onClick: () => setFlipped(!flipped),
    className: `relative min-h-[370px] rounded-3xl border cursor-pointer transition-all duration-300 p-8 flex flex-col items-center justify-between shadow-2xl text-center select-none ${darkMode ? 'bg-gradient-to-b from-slate-900 to-slate-900/90 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`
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
    className: "p-2 rounded-full hover:bg-indigo-500/10 text-indigo-400",
    title: "Nghe ph\xE1t \xE2m"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-5 h-5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "my-auto py-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-center gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400"
  }, currentWord.word), currentWord.pos && /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold px-2 py-1 rounded-lg bg-slate-800 text-slate-300"
  }, currentWord.pos)), flipped ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 animate-fadeIn"
  }, currentWord.ipa && /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-amber-500 font-mono"
  }, currentWord.ipa), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-extrabold text-emerald-400"
  }, currentWord.meaning), currentWord.note && /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-semibold px-3 py-1.5 rounded-full inline-block bg-amber-500/10 text-amber-400 border border-amber-500/30"
  }, "\uD83D\uDCA1 ", currentWord.note), currentWord.sentence && /*#__PURE__*/React.createElement("div", {
    className: `mt-4 pt-4 border-t text-xs sm:text-sm italic ${darkMode ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-600'}`
  }, "\"", currentWord.sentence, "\"", currentWord.translation && /*#__PURE__*/React.createElement("div", {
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
    className: `flex-1 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-200 hover:bg-slate-300'}`
  }, "Tr\u01B0\u1EDBc"), /*#__PURE__*/React.createElement("button", {
    onClick: handleNext,
    className: "flex-1 py-3 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white text-sm shadow-lg"
  }, "Ti\u1EBFp Theo")));
}

// ==========================================
// 3. TYPING & SPELLING PRACTICE MODE (NEW!)
// ==========================================
function TypingPracticeView({
  words,
  onBack,
  darkMode,
  muted,
  onGainXp,
  updateHighScore
}) {
  const [sessionKey, setSessionKey] = useState(0);
  const count = Math.min(12, words.length);
  const sessionWords = useMemo(() => shuffleArray(words).slice(0, count), [words, sessionKey, count]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);
  const currentWord = sessionWords[index] || sessionWords[0];
  useEffect(() => {
    inputRef.current?.focus();
  }, [index, sessionKey]);
  const checkAnswer = e => {
    e.preventDefault();
    if (status !== 'idle' || !answer.trim()) return;
    const isRight = answer.trim().toLowerCase() === currentWord.word.toLowerCase();
    if (isRight) {
      if (!muted) sfx.correct();
      setStatus('correct');
      const nextScore = score + 15;
      setScore(nextScore);
      onGainXp(15);
      updateHighScore(nextScore);
    } else {
      if (!muted) sfx.wrong();
      setStatus('wrong');
    }
  };
  const nextWord = () => {
    if (!muted) sfx.click();
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
    if (index < sessionWords.length - 1) setIndex(i => i + 1);else setFinished(true);
  };
  const restart = () => {
    setSessionKey(k => k + 1);
    setIndex(0);
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
    setScore(0);
    setFinished(false);
  };
  if (finished) {
    return /*#__PURE__*/React.createElement("div", {
      className: `max-w-md mx-auto p-8 rounded-3xl border text-center space-y-6 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-16 h-16 bg-cyan-500/15 text-cyan-400 rounded-full flex items-center justify-center mx-auto"
    }, /*#__PURE__*/React.createElement(Keyboard, {
      className: "w-8 h-8"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "text-2xl font-black"
    }, "Ho\xE0n Th\xE0nh Luy\u1EC7n Ch\xEDnh T\u1EA3!"), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400 mt-1"
    }, "\u0110i\u1EC3m c\u1EE7a b\u1EA1n: ", /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-amber-400"
    }, score))), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-3"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: onBack,
      className: `flex-1 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
    }, "Quay l\u1EA1i"), /*#__PURE__*/React.createElement("button", {
      onClick: restart,
      className: "flex-1 py-3 rounded-xl font-bold text-sm bg-cyan-600 hover:bg-cyan-500 text-white"
    }, "V\xF2ng M\u1EDBi")));
  }
  const hintText = currentWord.word.split(' ').map(part => part[0] + '_'.repeat(Math.max(part.length - 1, 1))).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-xl mx-auto space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-3 py-1.5 rounded-lg text-sm font-semibold ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
  }, "\u2190 Quay l\u1EA1i"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-400"
  }, "T\u1EEB ", index + 1, " / ", sessionWords.length, " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "text-amber-400"
  }, score, " \u0111i\u1EC3m"))), /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center space-y-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs uppercase tracking-widest text-slate-400 font-bold"
  }, "Nghe & G\xF5 l\u1EA1i t\u1EEB ti\u1EBFng Anh"), /*#__PURE__*/React.createElement("div", {
    className: "text-3xl font-black text-emerald-400"
  }, currentWord.meaning), currentWord.ipa && /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-mono text-amber-400"
  }, currentWord.ipa), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-center gap-2 pt-1"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => speakText(currentWord.word, muted),
    className: "px-4 py-2 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 font-bold text-xs flex items-center gap-1.5 hover:bg-indigo-500/25"
  }, /*#__PURE__*/React.createElement(Volume2, {
    className: "w-4 h-4"
  }), " Nghe ph\xE1t \xE2m"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowHint(true),
    className: "px-4 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(Lightbulb, {
    className: "w-4 h-4"
  }), " G\u1EE3i \xFD")), showHint && /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-mono tracking-widest text-amber-400 pt-1"
  }, hintText, " (", currentWord.word.length, " k\xFD t\u1EF1)")), /*#__PURE__*/React.createElement("form", {
    onSubmit: checkAnswer,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "text",
    disabled: status !== 'idle',
    value: answer,
    onChange: e => setAnswer(e.target.value),
    placeholder: "G\xF5 t\u1EEB ti\u1EBFng Anh v\xE0o \u0111\xE2y...",
    className: `w-full px-5 py-4 rounded-2xl border text-center text-xl font-bold outline-none ${status === 'correct' ? 'bg-emerald-500/15 border-emerald-500 text-emerald-400' : status === 'wrong' ? 'bg-red-500/15 border-red-500 text-red-400' : darkMode ? 'bg-slate-900 border-slate-700 text-white focus:border-indigo-500' : 'bg-white border-slate-300'}`
  }), status === 'idle' ? /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: !answer.trim(),
    className: "w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 text-white disabled:opacity-40"
  }, "Ki\u1EC3m Tra (Enter)") : /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: `p-4 rounded-2xl border text-center text-sm ${status === 'correct' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-300'}`
  }, status === 'correct' ? '🎉 Chính xác! +15 XP' : /*#__PURE__*/React.createElement("span", null, "\u274C \u0110\xE1p \xE1n \u0111\xFAng l\xE0: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-white text-base"
  }, currentWord.word))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: nextWord,
    className: "w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
  }, "T\u1EEB Ti\u1EBFp Theo \u2192"))));
}

// ==========================================
// 4. QUIZ QUEST MODE
// ==========================================
function QuizQuestView({
  words,
  allVocab,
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
    const pool = words.length >= 4 ? words : allVocab;
    const wrong = pool.filter(w => w.id !== currentWord.id);
    return shuffleArray([...shuffleArray(wrong).slice(0, 3), currentWord]);
  }, [currentIndex, words, allVocab, currentWord, sessionKey]);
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
      className: `flex-1 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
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
    className: "p-2 rounded-full hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-400"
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
    }, /*#__PURE__*/React.createElement("span", null, opt.meaning, isAnswered && opt.id === currentWord.id && opt.ipa && /*#__PURE__*/React.createElement("span", {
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
// 5. WORD MATCH MODE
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
    className: `px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-emerald-400' : 'bg-slate-200 text-emerald-700'}`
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
  }, "B\u1EA5m th\u1EBB ti\u1EBFng Anh s\u1EBD t\u1EF1 \u0111\u1ED9ng ph\xE1t \xE2m. C\xE1c th\u1EBB \u0111\u01B0\u1EE3c x\xE1o ng\u1EABu nhi\xEAn.")), isCompleted ? /*#__PURE__*/React.createElement("div", {
    className: `p-8 rounded-3xl border text-center space-y-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
  }, /*#__PURE__*/React.createElement(Sparkles, {
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("h4", {
    className: "text-2xl font-black"
  }, "Xu\u1EA5t S\u1EAFc! Ho\xE0n Th\xE0nh Gh\xE9p T\u1EEB!"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "+", pairCount * 20, " XP \u0111\xE3 \u0111\u01B0\u1EE3c c\u1ED9ng."), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    className: `px-5 py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`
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
// 6. SPEED RUN 30S MODE
// ==========================================
function SpeedRunView({
  words,
  allVocab,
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
    const pool = words.length >= 4 ? words : allVocab;
    const wrong = pool.filter(w => w.id !== currentWord.id);
    return shuffleArray([...shuffleArray(wrong).slice(0, 3), currentWord]);
  }, [currentIndex, words, allVocab, currentWord, runKey]);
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
    className: "w-full py-4 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:opacity-90"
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
  }))), currentWord.ipa && /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold text-amber-500 font-mono"
  }, currentWord.ipa)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, options.map(opt => /*#__PURE__*/React.createElement("button", {
    key: opt.id,
    onClick: () => handleAnswer(opt),
    className: `p-4 rounded-2xl border text-center font-bold text-sm transition hover:scale-105 ${darkMode ? 'bg-slate-900 border-slate-800 hover:border-purple-500' : 'bg-white border-slate-200 hover:border-purple-500'}`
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
// 7. STATS MODAL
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
  }, "Luy\u1EC7n G\xF5 Ch\xEDnh T\u1EA3:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-400"
  }, highScores.typing || 0, " \u0111i\u1EC3m")), /*#__PURE__*/React.createElement("div", {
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
    onClick: onReset,
    className: "px-4 py-3 rounded-xl font-bold text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(RotateCcw, {
    className: "w-3.5 h-3.5"
  }), " \u0110\u1EB7t l\u1EA1i"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "flex-1 py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-sm text-white"
  }, "\u0110\xF3ng"))));
}