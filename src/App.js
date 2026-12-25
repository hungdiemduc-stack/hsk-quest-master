import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Shuffle, Sparkles, Trophy, Heart, Volume2, VolumeX, Moon, Sun, Check, X, Zap, Award, BookOpen, Layers, HelpCircle, Timer, ArrowRight, BarChart2, CheckCircle2, AlertCircle, CheckCircle, Send, Bot, Settings, Lightbulb, User, AlertTriangle, Users, RotateCcw, Plus, Search, Trash2, Keyboard } from 'lucide-react';

// ==========================================
// ENGLISH VOCABULARY DECKS (189 CORE WORDS + CUSTOM)
// ==========================================
const DECK_LIST = [{
  "id": "all",
  "label": "Tất cả bộ từ",
  "desc": "Toàn bộ 579 từ"
}, {
  "id": "toeic_action",
  "label": "TOEIC & Hành Động",
  "desc": "39 từ hành động & đồ vật"
}, {
  "id": "office",
  "label": "Văn phòng & thiết bị",
  "desc": "30 từ công sở & dụng cụ"
}, {
  "id": "schedule",
  "label": "Lịch họp & sắp xếp",
  "desc": "30 từ sắp xếp thời gian"
}, {
  "id": "hr",
  "label": "Tuyển dụng & nhân sự",
  "desc": "30 từ HR & phỏng vấn"
}, {
  "id": "salary",
  "label": "Lương thưởng & phúc lợi",
  "desc": "25 từ đãi ngộ & lương"
}, {
  "id": "finance",
  "label": "Tài chính & kế toán",
  "desc": "30 từ kế toán & ngân sách"
}, {
  "id": "banking",
  "label": "Ngân hàng & thanh toán",
  "desc": "25 từ giao dịch ngân hàng"
}, {
  "id": "negotiation",
  "label": "Mua bán & đàm phán",
  "desc": "30 từ thương lượng & hợp đồng"
}, {
  "id": "shipping",
  "label": "Vận chuyển & giao nhận",
  "desc": "30 từ logistics & kho vận"
}, {
  "id": "travel",
  "label": "Du lịch & công tác",
  "desc": "30 từ sân bay & di chuyển"
}, {
  "id": "hospitality",
  "label": "Nhà hàng & khách sạn",
  "desc": "25 từ ẩm thực & lưu trú"
}, {
  "id": "realestate",
  "label": "Bất động sản & cho thuê",
  "desc": "25 từ nhà đất & thuê mặt bằng"
}, {
  "id": "manufacturing",
  "label": "Sản xuất & nhà máy",
  "desc": "30 từ xưởng & dây chuyền"
}, {
  "id": "tech",
  "label": "Công nghệ & máy tính",
  "desc": "25 từ IT & phần mềm"
}, {
  "id": "marketing",
  "label": "Marketing & quảng cáo",
  "desc": "30 từ tiếp thị & thương hiệu"
}, {
  "id": "presentation",
  "label": "Họp & thuyết trình",
  "desc": "25 từ trình bày & thảo luận"
}, {
  "id": "comms",
  "label": "Điện thoại & email",
  "desc": "25 từ liên lạc công việc"
}, {
  "id": "safety",
  "label": "Sức khỏe & an toàn lao động",
  "desc": "20 từ bảo hộ & y tế"
}, {
  "id": "environment",
  "label": "Môi trường & quy định",
  "desc": "20 từ luật lệ & xanh sạch"
}, {
  "id": "shopping",
  "label": "Mua sắm & bảo hành",
  "desc": "20 từ bán lẻ & hậu mãi"
}, {
  "id": "connectors",
  "label": "Từ nối & trạng từ hay gặp",
  "desc": "35 từ nối câu & mạch văn"
}, {
  "id": "custom",
  "label": "Từ Của Tôi",
  "desc": "Từ bạn tự thêm"
}];
const BASE_VOCAB = [
// TOEIC & Hành động (39 từ)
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
// Văn phòng & thiết bị (30 từ)
{
  "id": "office_1",
  "deck": "office",
  "pos": "n",
  "word": "stationery",
  "ipa": "/ˈsteɪʃəneri/",
  "meaning": "văn phòng phẩm",
  "sentence": "Please order more stationery for the office.",
  "translation": "Vui lòng đặt thêm văn phòng phẩm cho văn phòng."
}, {
  "id": "office_2",
  "deck": "office",
  "pos": "n",
  "word": "photocopier",
  "ipa": "/ˈfoʊtəˌkɑːpiər/",
  "meaning": "máy photocopy",
  "sentence": "The photocopier on the second floor is out of order.",
  "translation": "Máy photocopy ở tầng hai đang bị hỏng."
}, {
  "id": "office_3",
  "deck": "office",
  "pos": "n",
  "word": "filing cabinet",
  "ipa": "/ˈfaɪlɪŋ ˈkæbɪnət/",
  "meaning": "tủ đựng hồ sơ",
  "sentence": "Store all signed contracts in the filing cabinet.",
  "translation": "Lưu tất cả hợp đồng đã ký vào tủ đựng hồ sơ."
}, {
  "id": "office_4",
  "deck": "office",
  "pos": "n",
  "word": "shredder",
  "ipa": "/ˈʃredər/",
  "meaning": "máy hủy tài liệu",
  "sentence": "Use the shredder to destroy confidential papers.",
  "translation": "Hãy dùng máy hủy tài liệu để tiêu hủy giấy tờ mật."
}, {
  "id": "office_5",
  "deck": "office",
  "pos": "n",
  "word": "stapler",
  "ipa": "/ˈsteɪplər/",
  "meaning": "cái dập ghim",
  "sentence": "Could you pass me the stapler on your desk?",
  "translation": "Bạn đưa giúp tôi cái dập ghim trên bàn bạn được không?"
}, {
  "id": "office_6",
  "deck": "office",
  "pos": "n",
  "word": "paperclip",
  "ipa": "/ˈpeɪpərklɪp/",
  "meaning": "kẹp giấy",
  "sentence": "Hold the two pages together with a paperclip.",
  "translation": "Kẹp hai trang giấy lại với nhau bằng kẹp giấy."
}, {
  "id": "office_7",
  "deck": "office",
  "pos": "n",
  "word": "folder",
  "ipa": "/ˈfoʊldər/",
  "meaning": "bìa hồ sơ, thư mục",
  "sentence": "Place the invoices inside the blue folder.",
  "translation": "Đặt các hóa đơn vào bên trong bìa hồ sơ màu xanh."
}, {
  "id": "office_8",
  "deck": "office",
  "pos": "n",
  "word": "binder",
  "ipa": "/ˈbaɪndər/",
  "meaning": "bìa còng",
  "sentence": "The training manual is kept in a thick binder.",
  "translation": "Tài liệu hướng dẫn được giữ trong một bìa còng dày."
}, {
  "id": "office_9",
  "deck": "office",
  "pos": "n",
  "word": "printer",
  "ipa": "/ˈprɪntər/",
  "meaning": "máy in",
  "sentence": "The color printer needs a new ink cartridge.",
  "translation": "Máy in màu cần một hộp mực mới."
}, {
  "id": "office_10",
  "deck": "office",
  "pos": "n",
  "word": "scanner",
  "ipa": "/ˈskænər/",
  "meaning": "máy quét",
  "sentence": "Scan the signed form using the office scanner.",
  "translation": "Quét biểu mẫu đã ký bằng máy quét văn phòng."
}, {
  "id": "office_11",
  "deck": "office",
  "pos": "n",
  "word": "cartridge",
  "ipa": "/ˈkɑːrtrɪdʒ/",
  "meaning": "hộp mực",
  "sentence": "We ran out of black toner cartridges.",
  "translation": "Chúng ta đã hết hộp mực đen rồi."
}, {
  "id": "office_12",
  "deck": "office",
  "pos": "n",
  "word": "whiteboard",
  "ipa": "/ˈwaɪtbɔːrd/",
  "meaning": "bảng trắng",
  "sentence": "Write the weekly targets on the whiteboard.",
  "translation": "Viết các mục tiêu tuần lên bảng trắng."
}, {
  "id": "office_13",
  "deck": "office",
  "pos": "n",
  "word": "marker",
  "ipa": "/ˈmɑːrkər/",
  "meaning": "bút lông viết bảng",
  "sentence": "This dry-erase marker is running out of ink.",
  "translation": "Chiếc bút lông này sắp hết mực rồi."
}, {
  "id": "office_14",
  "deck": "office",
  "pos": "n",
  "word": "highlighter",
  "ipa": "/ˈhaɪlaɪtər/",
  "meaning": "bút dạ quang",
  "sentence": "Use a yellow highlighter to mark key dates.",
  "translation": "Dùng bút dạ quang vàng để đánh dấu ngày quan trọng."
}, {
  "id": "office_15",
  "deck": "office",
  "pos": "n",
  "word": "envelope",
  "ipa": "/ˈenvəloʊp/",
  "meaning": "phong bì",
  "sentence": "Seal the letter inside a white envelope.",
  "translation": "Dán kín bức thư trong phong bì trắng."
}, {
  "id": "office_16",
  "deck": "office",
  "pos": "n",
  "word": "notepad",
  "ipa": "/ˈnoʊtpæd/",
  "meaning": "sổ tay ghi chú",
  "sentence": "Keep a notepad nearby during phone calls.",
  "translation": "Giữ sổ tay ghi chú bên cạnh khi nghe điện thoại."
}, {
  "id": "office_17",
  "deck": "office",
  "pos": "n",
  "word": "sticky note",
  "ipa": "/ˈstɪki noʊt/",
  "meaning": "giấy nhớ",
  "sentence": "She left a sticky note on my monitor.",
  "translation": "Cô ấy để lại một tờ giấy nhớ trên màn hình của tôi."
}, {
  "id": "office_18",
  "deck": "office",
  "pos": "n",
  "word": "calculator",
  "ipa": "/ˈkælkjuleɪtər/",
  "meaning": "máy tính bỏ túi",
  "sentence": "Check the total figures with a calculator.",
  "translation": "Kiểm tra tổng số liệu bằng máy tính bỏ túi."
}, {
  "id": "office_19",
  "deck": "office",
  "pos": "n",
  "word": "projector",
  "ipa": "/prəˈdʒektər/",
  "meaning": "máy chiếu",
  "sentence": "Connect your laptop to the meeting room projector.",
  "translation": "Kết nối laptop của bạn với máy chiếu phòng họp."
}, {
  "id": "office_20",
  "deck": "office",
  "pos": "n",
  "word": "bulletin board",
  "ipa": "/ˈbʊlətɪn bɔːrd/",
  "meaning": "bảng thông báo",
  "sentence": "New safety rules are posted on the bulletin board.",
  "translation": "Quy định an toàn mới được dán trên bảng thông báo."
}, {
  "id": "office_21",
  "deck": "office",
  "pos": "n",
  "word": "cubicle",
  "ipa": "/ˈkjuːbɪkəl/",
  "meaning": "khoang làm việc",
  "sentence": "Each employee has a quiet cubicle.",
  "translation": "Mỗi nhân viên có một khoang làm việc yên tĩnh."
}, {
  "id": "office_22",
  "deck": "office",
  "pos": "n",
  "word": "reception",
  "ipa": "/rɪˈsepʃən/",
  "meaning": "quầy lễ tân",
  "sentence": "Visitors must sign in at the reception desk.",
  "translation": "Khách đến phải ký tên ở quầy lễ tân."
}, {
  "id": "office_23",
  "deck": "office",
  "pos": "n",
  "word": "conference room",
  "ipa": "/ˈkɑːnfərəns ruːm/",
  "meaning": "phòng hội nghị",
  "sentence": "The conference room is booked until 3 PM.",
  "translation": "Phòng hội nghị đã được đặt đến 3 giờ chiều."
}, {
  "id": "office_24",
  "deck": "office",
  "pos": "n",
  "word": "desk lamp",
  "ipa": "/desk læmp/",
  "meaning": "đèn bàn",
  "sentence": "Turn on the desk lamp when working late.",
  "translation": "Bật đèn bàn lên khi làm việc muộn."
}, {
  "id": "office_25",
  "deck": "office",
  "pos": "n",
  "word": "swivel chair",
  "ipa": "/ˈswɪvəl tʃer/",
  "meaning": "ghế xoay",
  "sentence": "Adjust the height of your swivel chair.",
  "translation": "Điều chỉnh độ cao của ghế xoay của bạn."
}, {
  "id": "office_26",
  "deck": "office",
  "pos": "n",
  "word": "extension cord",
  "ipa": "/ɪkˈstenʃən kɔːrd/",
  "meaning": "dây nối điện",
  "sentence": "Plug the projector into the extension cord.",
  "translation": "Cắm máy chiếu vào dây nối điện."
}, {
  "id": "office_27",
  "deck": "office",
  "pos": "n",
  "word": "supply closet",
  "ipa": "/səˈplaɪ ˈklɑːzɪt/",
  "meaning": "tủ đựng đồ dùng",
  "sentence": "Extra paper is stored in the supply closet.",
  "translation": "Giấy dự phòng được cất trong tủ đồ dùng."
}, {
  "id": "office_28",
  "deck": "office",
  "pos": "n",
  "word": "clipboard",
  "ipa": "/ˈklɪpbɔːrd/",
  "meaning": "bảng kẹp tài liệu",
  "sentence": "The inspector carried a clipboard and pen.",
  "translation": "Thanh tra viên mang theo bảng kẹp tài liệu và bút."
}, {
  "id": "office_29",
  "deck": "office",
  "pos": "n",
  "word": "stamp",
  "ipa": "/stæmp/",
  "meaning": "con dấu, tem",
  "sentence": "Put the company stamp on the document.",
  "translation": "Đóng dấu công ty lên tài liệu."
}, {
  "id": "office_30",
  "deck": "office",
  "pos": "n",
  "word": "scissors",
  "ipa": "/ˈsɪzərz/",
  "meaning": "cái kéo",
  "sentence": "Do you have a pair of scissors in your drawer?",
  "translation": "Bạn có cây kéo nào trong ngăn kéo không?"
},
// Lịch họp & sắp xếp (30 từ)
{
  "id": "schedule_1",
  "deck": "schedule",
  "pos": "v",
  "word": "postpone",
  "ipa": "/poʊstˈpoʊn/",
  "meaning": "hoãn lại",
  "sentence": "We had to postpone the meeting until Friday.",
  "translation": "Chúng tôi phải hoãn cuộc họp đến thứ Sáu."
}, {
  "id": "schedule_2",
  "deck": "schedule",
  "pos": "v",
  "word": "reschedule",
  "ipa": "/ˌriːˈskedʒuːl/",
  "meaning": "dời lịch, xếp lại lịch",
  "sentence": "Can we reschedule our call for tomorrow morning?",
  "translation": "Chúng ta có thể dời lịch cuộc gọi sang sáng mai không?"
}, {
  "id": "schedule_3",
  "deck": "schedule",
  "pos": "n",
  "word": "agenda",
  "ipa": "/əˈdʒendə/",
  "meaning": "chương trình nghị sự",
  "sentence": "Please review the meeting agenda beforehand.",
  "translation": "Vui lòng xem trước chương trình nghị sự cuộc họp."
}, {
  "id": "schedule_4",
  "deck": "schedule",
  "pos": "phr",
  "word": "confirm attendance",
  "ipa": "/kənˈfɜːrm əˈtendəns/",
  "meaning": "xác nhận tham dự",
  "sentence": "Please confirm attendance by Wednesday afternoon.",
  "translation": "Vui lòng xác nhận tham dự trước chiều thứ Tư."
}, {
  "id": "schedule_5",
  "deck": "schedule",
  "pos": "n",
  "word": "appointment",
  "ipa": "/əˈpɔɪntmənt/",
  "meaning": "cuộc hẹn",
  "sentence": "I have a 10 AM appointment with the client.",
  "translation": "Tôi có cuộc hẹn lúc 10 giờ sáng với khách hàng."
}, {
  "id": "schedule_6",
  "deck": "schedule",
  "pos": "n",
  "word": "schedule",
  "ipa": "/ˈskedʒuːl/",
  "meaning": "lịch trình, thời khóa biểu",
  "sentence": "Everything is running ahead of schedule.",
  "translation": "Mọi thứ đang diễn ra sớm hơn lịch trình."
}, {
  "id": "schedule_7",
  "deck": "schedule",
  "pos": "n",
  "word": "calendar",
  "ipa": "/ˈkælɪndər/",
  "meaning": "lịch",
  "sentence": "Mark the conference date on your calendar.",
  "translation": "Đánh dấu ngày hội nghị trên lịch của bạn."
}, {
  "id": "schedule_8",
  "deck": "schedule",
  "pos": "n",
  "word": "deadline",
  "ipa": "/ˈdedlaɪn/",
  "meaning": "hạn chót",
  "sentence": "We must meet the project deadline this week.",
  "translation": "Chúng ta phải kịp hạn chót dự án tuần này."
}, {
  "id": "schedule_9",
  "deck": "schedule",
  "pos": "v",
  "word": "arrange",
  "ipa": "/əˈreɪndʒ/",
  "meaning": "sắp xếp, thu xếp",
  "sentence": "She arranged a luncheon for the guests.",
  "translation": "Cô ấy đã sắp xếp một bữa trưa cho khách."
}, {
  "id": "schedule_10",
  "deck": "schedule",
  "pos": "v",
  "word": "cancel",
  "ipa": "/ˈkænsəl/",
  "meaning": "hủy bỏ",
  "sentence": "The director canceled his afternoon flight.",
  "translation": "Giám đốc đã hủy chuyến bay buổi chiều."
}, {
  "id": "schedule_11",
  "deck": "schedule",
  "pos": "v",
  "word": "attend",
  "ipa": "/əˈtend/",
  "meaning": "tham dự",
  "sentence": "All department heads will attend the briefing.",
  "translation": "Tất cả trưởng phòng sẽ tham dự buổi họp ngắn."
}, {
  "id": "schedule_12",
  "deck": "schedule",
  "pos": "adj",
  "word": "available",
  "ipa": "/əˈveɪləbəl/",
  "meaning": "rảnh, có mặt",
  "sentence": "Are you available for a quick chat at 4 PM?",
  "translation": "Bạn có rảnh để trao đổi nhanh lúc 4 giờ chiều không?"
}, {
  "id": "schedule_13",
  "deck": "schedule",
  "pos": "adj",
  "word": "tentative",
  "ipa": "/ˈtentətɪv/",
  "meaning": "dự kiến, tạm thời",
  "sentence": "We set a tentative date for the product launch.",
  "translation": "Chúng tôi đã đặt ngày dự kiến cho buổi ra mắt."
}, {
  "id": "schedule_14",
  "deck": "schedule",
  "pos": "n",
  "word": "itinerary",
  "ipa": "/aɪˈtɪnəreri/",
  "meaning": "lịch trình chi tiết",
  "sentence": "Send the final itinerary to every speaker.",
  "translation": "Gửi lịch trình chi tiết cuối cùng cho từng diễn giả."
}, {
  "id": "schedule_15",
  "deck": "schedule",
  "pos": "n",
  "word": "reminder",
  "ipa": "/rɪˈmaɪndər/",
  "meaning": "lời nhắc nhở",
  "sentence": "The app sends a reminder 15 minutes early.",
  "translation": "Ứng dụng gửi lời nhắc sớm 15 phút."
}, {
  "id": "schedule_16",
  "deck": "schedule",
  "pos": "n",
  "word": "slot",
  "ipa": "/slɑːt/",
  "meaning": "khung giờ",
  "sentence": "There is an open time slot at 2:30 PM.",
  "translation": "Có một khung giờ trống lúc 2 giờ 30 chiều."
}, {
  "id": "schedule_17",
  "deck": "schedule",
  "pos": "n",
  "word": "conflict",
  "ipa": "/ˈkɑːnflɪkt/",
  "meaning": "sự trùng lịch, xung đột",
  "sentence": "I have a scheduling conflict on Thursday.",
  "translation": "Tôi bị trùng lịch vào thứ Năm."
}, {
  "id": "schedule_18",
  "deck": "schedule",
  "pos": "v",
  "word": "coordinate",
  "ipa": "/koʊˈɔːrdɪneɪt/",
  "meaning": "phối hợp, điều phối",
  "sentence": "Please coordinate with the IT team on setup.",
  "translation": "Vui lòng phối hợp với đội IT để lắp đặt."
}, {
  "id": "schedule_19",
  "deck": "schedule",
  "pos": "v",
  "word": "finalize",
  "ipa": "/ˈfaɪnəlaɪz/",
  "meaning": "chốt lại, hoàn tất",
  "sentence": "Let us finalize the guest list today.",
  "translation": "Hãy chốt danh sách khách mời trong hôm nay."
}, {
  "id": "schedule_20",
  "deck": "schedule",
  "pos": "v",
  "word": "prioritize",
  "ipa": "/praɪˈɔːrətaɪz/",
  "meaning": "ưu tiên",
  "sentence": "Always prioritize urgent client requests.",
  "translation": "Luôn ưu tiên các yêu cầu khẩn cấp của khách hàng."
}, {
  "id": "schedule_21",
  "deck": "schedule",
  "pos": "adj",
  "word": "punctual",
  "ipa": "/ˈpʌŋktʃuəl/",
  "meaning": "đúng giờ",
  "sentence": "Being punctual shows respect for others.",
  "translation": "Đúng giờ thể hiện sự tôn trọng người khác."
}, {
  "id": "schedule_22",
  "deck": "schedule",
  "pos": "adv",
  "word": "promptly",
  "ipa": "/ˈprɑːmptli/",
  "meaning": "ngay lập tức, đúng giờ",
  "sentence": "The seminar will begin promptly at 9 AM.",
  "translation": "Hội thảo sẽ bắt đầu đúng 9 giờ sáng."
}, {
  "id": "schedule_23",
  "deck": "schedule",
  "pos": "n",
  "word": "extension",
  "ipa": "/ɪkˈstenʃən/",
  "meaning": "sự gia hạn",
  "sentence": "We requested a two-day extension on the report.",
  "translation": "Chúng tôi đã xin gia hạn hai ngày cho báo cáo."
}, {
  "id": "schedule_24",
  "deck": "schedule",
  "pos": "n",
  "word": "duration",
  "ipa": "/duˈreɪʃən/",
  "meaning": "khoảng thời gian, thời lượng",
  "sentence": "The duration of the training is three hours.",
  "translation": "Thời lượng buổi đào tạo là ba tiếng."
}, {
  "id": "schedule_25",
  "deck": "schedule",
  "pos": "v",
  "word": "allocate",
  "ipa": "/ˈæləkeɪt/",
  "meaning": "phân bổ",
  "sentence": "Allocate twenty minutes for Q&A at the end.",
  "translation": "Phân bổ 20 phút cho phần hỏi đáp ở cuối."
}, {
  "id": "schedule_26",
  "deck": "schedule",
  "pos": "adj",
  "word": "consecutive",
  "ipa": "/kənˈsekjətɪv/",
  "meaning": "liên tiếp",
  "sentence": "We had three consecutive meetings this morning.",
  "translation": "Sáng nay chúng tôi có ba cuộc họp liên tiếp."
}, {
  "id": "schedule_27",
  "deck": "schedule",
  "pos": "n",
  "word": "venue",
  "ipa": "/ˈvenjuː/",
  "meaning": "địa điểm tổ chức",
  "sentence": "The hotel confirmed the venue for our seminar.",
  "translation": "Khách sạn đã xác nhận địa điểm cho hội thảo."
}, {
  "id": "schedule_28",
  "deck": "schedule",
  "pos": "n",
  "word": "participant",
  "ipa": "/pɑːrˈtɪsɪpənt/",
  "meaning": "người tham gia",
  "sentence": "Every participant received a name badge.",
  "translation": "Mỗi người tham gia đều nhận được thẻ tên."
}, {
  "id": "schedule_29",
  "deck": "schedule",
  "pos": "v",
  "word": "adjourn",
  "ipa": "/əˈdʒɜːrn/",
  "meaning": "tạm nghỉ, bế mạc",
  "sentence": "The chairperson adjourned the meeting at noon.",
  "translation": "Chủ tọa đã bế mạc cuộc họp vào buổi trưa."
}, {
  "id": "schedule_30",
  "deck": "schedule",
  "pos": "phr",
  "word": "ahead of time",
  "ipa": "/əˈhed əv taɪm/",
  "meaning": "trước thời hạn",
  "sentence": "Submit your slides ahead of time.",
  "translation": "Nộp slide thuyết trình trước thời hạn."
},
// Tuyển dụng & nhân sự (30 từ)
{
  "id": "hr_1",
  "deck": "hr",
  "pos": "n",
  "word": "applicant",
  "ipa": "/ˈæplɪkənt/",
  "meaning": "ứng viên",
  "sentence": "Over fifty applicants applied for the position.",
  "translation": "Hơn 50 ứng viên đã nộp đơn cho vị trí này."
}, {
  "id": "hr_2",
  "deck": "hr",
  "pos": "n",
  "word": "interview",
  "ipa": "/ˈɪntərvjuː/",
  "meaning": "cuộc phỏng vấn",
  "sentence": "Her job interview went extremely well.",
  "translation": "Cuộc phỏng vấn xin việc của cô ấy diễn ra rất tốt."
}, {
  "id": "hr_3",
  "deck": "hr",
  "pos": "n",
  "word": "probation",
  "ipa": "/proʊˈbeɪʃən/",
  "meaning": "thời gian thử việc",
  "sentence": "New hires complete a two-month probation.",
  "translation": "Nhân viên mới trải qua 2 tháng thử việc."
}, {
  "id": "hr_4",
  "deck": "hr",
  "pos": "v",
  "word": "resign",
  "ipa": "/rɪˈzaɪn/",
  "meaning": "từ chức, nghỉ việc",
  "sentence": "He decided to resign to pursue higher study.",
  "translation": "Anh ấy quyết định nghỉ việc để học lên cao."
}, {
  "id": "hr_5",
  "deck": "hr",
  "pos": "n",
  "word": "vacancy",
  "ipa": "/ˈveɪkənsi/",
  "meaning": "vị trí còn trống",
  "sentence": "There is a vacancy in the accounting team.",
  "translation": "Có một vị trí trống trong đội kế toán."
}, {
  "id": "hr_6",
  "deck": "hr",
  "pos": "v",
  "word": "recruit",
  "ipa": "/rɪˈkruːt/",
  "meaning": "tuyển dụng",
  "sentence": "We are recruiting experienced software engineers.",
  "translation": "Chúng tôi đang tuyển kỹ sư phần mềm có kinh nghiệm."
}, {
  "id": "hr_7",
  "deck": "hr",
  "pos": "n",
  "word": "candidate",
  "ipa": "/ˈkændɪdət/",
  "meaning": "ứng cử viên",
  "sentence": "Shortlist the top three candidates today.",
  "translation": "Lọc ra ba ứng cử viên hàng đầu trong hôm nay."
}, {
  "id": "hr_8",
  "deck": "hr",
  "pos": "n",
  "word": "resume",
  "ipa": "/ˈrezəmeɪ/",
  "meaning": "sơ yếu lý lịch (CV)",
  "sentence": "Update your resume before sending it out.",
  "translation": "Cập nhật sơ yếu lý lịch trước khi gửi đi."
}, {
  "id": "hr_9",
  "deck": "hr",
  "pos": "n",
  "word": "qualification",
  "ipa": "/ˌkwɑːlɪfɪˈkeɪʃən/",
  "meaning": "bằng cấp, năng lực",
  "sentence": "Check if the candidate meets all qualifications.",
  "translation": "Kiểm tra xem ứng viên có đủ bằng cấp yêu cầu không."
}, {
  "id": "hr_10",
  "deck": "hr",
  "pos": "v",
  "word": "hire",
  "ipa": "/ˈhaɪər/",
  "meaning": "thuê, tuyển",
  "sentence": "The firm plans to hire ten interns this summer.",
  "translation": "Công ty dự định tuyển 10 thực tập sinh hè này."
}, {
  "id": "hr_11",
  "deck": "hr",
  "pos": "v",
  "word": "promote",
  "ipa": "/prəˈmoʊt/",
  "meaning": "thăng chức",
  "sentence": "She was promoted to senior manager last month.",
  "translation": "Cô ấy được thăng chức lên quản lý cấp cao tháng trước."
}, {
  "id": "hr_12",
  "deck": "hr",
  "pos": "v",
  "word": "transfer",
  "ipa": "/trænsˈfɜːr/",
  "meaning": "thuyên chuyển công tác",
  "sentence": "He asked to transfer to the Da Nang branch.",
  "translation": "Anh ấy xin chuyển công tác sang chi nhánh Đà Nẵng."
}, {
  "id": "hr_13",
  "deck": "hr",
  "pos": "v",
  "word": "retire",
  "ipa": "/rɪˈtaɪər/",
  "meaning": "nghỉ hưu",
  "sentence": "Mr. Tan will retire after thirty years of service.",
  "translation": "Ông Tân sẽ nghỉ hưu sau 30 năm cống hiến."
}, {
  "id": "hr_14",
  "deck": "hr",
  "pos": "n",
  "word": "orientation",
  "ipa": "/ˌɔːriənˈteɪʃən/",
  "meaning": "buổi định hướng nhân viên mới",
  "sentence": "Attend orientation at 8:30 AM on Monday.",
  "translation": "Tham dự buổi định hướng lúc 8:30 sáng thứ Hai."
}, {
  "id": "hr_15",
  "deck": "hr",
  "pos": "n",
  "word": "supervisor",
  "ipa": "/ˈsuːpərvaɪzər/",
  "meaning": "người giám sát, quản lý trực tiếp",
  "sentence": "Report any absence to your supervisor.",
  "translation": "Báo cáo mọi sự vắng mặt cho quản lý trực tiếp."
}, {
  "id": "hr_16",
  "deck": "hr",
  "pos": "n",
  "word": "colleague",
  "ipa": "/ˈkɑːliːɡ/",
  "meaning": "đồng nghiệp",
  "sentence": "She gets along well with all her colleagues.",
  "translation": "Cô ấy hòa thuận với tất cả đồng nghiệp."
}, {
  "id": "hr_17",
  "deck": "hr",
  "pos": "n",
  "word": "personnel",
  "ipa": "/ˌpɜːrsəˈnel/",
  "meaning": "nhân sự, cán bộ",
  "sentence": "Authorized personnel only beyond this door.",
  "translation": "Chỉ nhân sự được ủy quyền mới được vào cửa này."
}, {
  "id": "hr_18",
  "deck": "hr",
  "pos": "n",
  "word": "reference",
  "ipa": "/ˈrefrəns/",
  "meaning": "người giới thiệu, thư giới thiệu",
  "sentence": "List two professional references on your form.",
  "translation": "Liệt kê hai người giới thiệu chuyên môn trên đơn."
}, {
  "id": "hr_19",
  "deck": "hr",
  "pos": "n",
  "word": "background",
  "ipa": "/ˈbækɡraʊnd/",
  "meaning": "lý lịch, nền tảng",
  "sentence": "The role requires a strong finance background.",
  "translation": "Vị trí đòi hỏi nền tảng tài chính vững chắc."
}, {
  "id": "hr_20",
  "deck": "hr",
  "pos": "n",
  "word": "internship",
  "ipa": "/ˈɪntɜːrnʃɪp/",
  "meaning": "kỳ thực tập",
  "sentence": "An internship gives students practical skills.",
  "translation": "Kỳ thực tập mang lại cho sinh viên kỹ năng thực tế."
}, {
  "id": "hr_21",
  "deck": "hr",
  "pos": "n",
  "word": "turnover",
  "ipa": "/ˈtɜːrnoʊvər/",
  "meaning": "tỷ lệ nghỉ việc",
  "sentence": "Good benefits help reduce staff turnover.",
  "translation": "Phúc lợi tốt giúp giảm tỷ lệ nhân viên nghỉ việc."
}, {
  "id": "hr_22",
  "deck": "hr",
  "pos": "n",
  "word": "evaluation",
  "ipa": "/ɪˌvæljuˈeɪʃən/",
  "meaning": "sự đánh giá",
  "sentence": "Annual performance evaluations start next week.",
  "translation": "Đánh giá hiệu suất hằng năm bắt đầu tuần tới."
}, {
  "id": "hr_23",
  "deck": "hr",
  "pos": "n",
  "word": "workload",
  "ipa": "/ˈwɜːrkloʊd/",
  "meaning": "khối lượng công việc",
  "sentence": "We hired an assistant to share the workload.",
  "translation": "Chúng tôi thuê trợ lý để san sẻ khối lượng công việc."
}, {
  "id": "hr_24",
  "deck": "hr",
  "pos": "v",
  "word": "delegate",
  "ipa": "/ˈdelɪɡeɪt/",
  "meaning": "ủy quyền, giao phó",
  "sentence": "Good managers know how to delegate tasks.",
  "translation": "Quản lý giỏi biết cách giao phó nhiệm vụ."
}, {
  "id": "hr_25",
  "deck": "hr",
  "pos": "v",
  "word": "dismiss",
  "ipa": "/dɪsˈmɪs/",
  "meaning": "sa thải, giải tán",
  "sentence": "The company had to dismiss two employees.",
  "translation": "Công ty buộc phải sa thải hai nhân viên."
}, {
  "id": "hr_26",
  "deck": "hr",
  "pos": "n",
  "word": "shortlist",
  "ipa": "/ˈʃɔːrtlɪst/",
  "meaning": "danh sách rút gọn",
  "sentence": "Six applicants made the final shortlist.",
  "translation": "Sáu ứng viên đã vào danh sách rút gọn cuối cùng."
}, {
  "id": "hr_27",
  "deck": "hr",
  "pos": "n",
  "word": "cover letter",
  "ipa": "/ˈkʌvər ˈletər/",
  "meaning": "thư xin việc",
  "sentence": "Attach a tailored cover letter with your CV.",
  "translation": "Đính kèm thư xin việc phù hợp cùng với CV."
}, {
  "id": "hr_28",
  "deck": "hr",
  "pos": "adj",
  "word": "eligible",
  "ipa": "/ˈelɪdʒəbəl/",
  "meaning": "đủ điều kiện",
  "sentence": "Part-time staff are also eligible for training.",
  "translation": "Nhân viên bán thời gian cũng đủ điều kiện đào tạo."
}, {
  "id": "hr_29",
  "deck": "hr",
  "pos": "n",
  "word": "mentor",
  "ipa": "/ˈmentɔːr/",
  "meaning": "người hướng dẫn",
  "sentence": "Every newcomer is paired with a mentor.",
  "translation": "Mỗi người mới đều được ghép với một người hướng dẫn."
}, {
  "id": "hr_30",
  "deck": "hr",
  "pos": "v",
  "word": "onboard",
  "ipa": "/ˈɑːnbɔːrd/",
  "meaning": "hội nhập nhân viên mới",
  "sentence": "HR helps onboard new team members smoothly.",
  "translation": "Phòng nhân sự giúp nhân viên mới hội nhập suôn sẻ."
},
// Lương thưởng & phúc lợi (25 từ)
{
  "id": "salary_1",
  "deck": "salary",
  "pos": "n",
  "word": "salary",
  "ipa": "/ˈsæləri/",
  "meaning": "tiền lương (theo tháng/năm)",
  "sentence": "The job offers a competitive monthly salary.",
  "translation": "Công việc mang lại mức lương tháng cạnh tranh."
}, {
  "id": "salary_2",
  "deck": "salary",
  "pos": "n",
  "word": "bonus",
  "ipa": "/ˈboʊnəs/",
  "meaning": "tiền thưởng",
  "sentence": "All employees received a year-end bonus.",
  "translation": "Tất cả nhân viên đều nhận được thưởng cuối năm."
}, {
  "id": "salary_3",
  "deck": "salary",
  "pos": "n",
  "word": "allowance",
  "ipa": "/əˈlaʊəns/",
  "meaning": "tiền phụ cấp",
  "sentence": "The package includes a travel allowance.",
  "translation": "Gói đãi ngộ bao gồm phụ cấp đi lại."
}, {
  "id": "salary_4",
  "deck": "salary",
  "pos": "n",
  "word": "reimbursement",
  "ipa": "/ˌriːɪmˈbɜːrsmənt/",
  "meaning": "tiền hoàn trả chi phí",
  "sentence": "Submit receipts for meal reimbursement.",
  "translation": "Nộp hóa đơn để được hoàn trả chi phí ăn uống."
}, {
  "id": "salary_5",
  "deck": "salary",
  "pos": "n",
  "word": "pension",
  "ipa": "/ˈpenʃən/",
  "meaning": "lương hưu",
  "sentence": "Workers contribute to a company pension plan.",
  "translation": "Nhân viên đóng góp vào quỹ lương hưu công ty."
}, {
  "id": "salary_6",
  "deck": "salary",
  "pos": "n",
  "word": "wage",
  "ipa": "/weɪdʒ/",
  "meaning": "tiền công (theo giờ/ngày)",
  "sentence": "The minimum hourly wage increased this year.",
  "translation": "Mức lương tối thiểu theo giờ đã tăng năm nay."
}, {
  "id": "salary_7",
  "deck": "salary",
  "pos": "n",
  "word": "overtime",
  "ipa": "/ˈoʊvərtaɪm/",
  "meaning": "làm thêm giờ",
  "sentence": "Overtime pay is calculated at 150 percent.",
  "translation": "Tiền làm thêm giờ được tính bằng 150%."
}, {
  "id": "salary_8",
  "deck": "salary",
  "pos": "n",
  "word": "commission",
  "ipa": "/kəˈmɪʃən/",
  "meaning": "tiền hoa hồng",
  "sentence": "Sales staff earn a 5% commission on deals.",
  "translation": "Nhân viên bán hàng hưởng 5% hoa hồng mỗi đơn."
}, {
  "id": "salary_9",
  "deck": "salary",
  "pos": "n",
  "word": "payroll",
  "ipa": "/ˈpeɪroʊl/",
  "meaning": "bảng lương",
  "sentence": "HR processes the monthly payroll on the 25th.",
  "translation": "Nhân sự xử lý bảng lương hằng tháng vào ngày 25."
}, {
  "id": "salary_10",
  "deck": "salary",
  "pos": "n",
  "word": "deduction",
  "ipa": "/dɪˈdʌkʃən/",
  "meaning": "khoản khấu trừ",
  "sentence": "Check your tax deductions on the payslip.",
  "translation": "Kiểm tra các khoản khấu trừ thuế trên phiếu lương."
}, {
  "id": "salary_11",
  "deck": "salary",
  "pos": "n",
  "word": "incentive",
  "ipa": "/ɪnˈsentɪv/",
  "meaning": "khích lệ, thưởng hiệu suất",
  "sentence": "Sales incentives motivate the whole team.",
  "translation": "Thưởng doanh số tạo động lực cho cả đội."
}, {
  "id": "salary_12",
  "deck": "salary",
  "pos": "n",
  "word": "compensation",
  "ipa": "/ˌkɑːmpənˈseɪʃən/",
  "meaning": "tiền bồi thường, đãi ngộ",
  "sentence": "They offer fair compensation and benefits.",
  "translation": "Họ đưa ra mức đãi ngộ và phúc lợi công bằng."
}, {
  "id": "salary_13",
  "deck": "salary",
  "pos": "n",
  "word": "increment",
  "ipa": "/ˈɪŋkrəmənt/",
  "meaning": "mức tăng lương",
  "sentence": "Staff receive an annual salary increment.",
  "translation": "Nhân viên được tăng lương định kỳ hằng năm."
}, {
  "id": "salary_14",
  "deck": "salary",
  "pos": "n",
  "word": "paid leave",
  "ipa": "/peɪd liːv/",
  "meaning": "nghỉ phép có lương",
  "sentence": "Full-time workers get 12 days of paid leave.",
  "translation": "Nhân viên toàn thời gian có 12 ngày nghỉ phép hưởng lương."
}, {
  "id": "salary_15",
  "deck": "salary",
  "pos": "n",
  "word": "sick leave",
  "ipa": "/sɪk liːv/",
  "meaning": "nghỉ ốm",
  "sentence": "He took two days of sick leave this week.",
  "translation": "Anh ấy đã xin nghỉ ốm hai ngày tuần này."
}, {
  "id": "salary_16",
  "deck": "salary",
  "pos": "n",
  "word": "maternity leave",
  "ipa": "/məˈtɜːrnəti liːv/",
  "meaning": "nghỉ thai sản",
  "sentence": "She is currently on six-month maternity leave.",
  "translation": "Cô ấy hiện đang nghỉ thai sản sáu tháng."
}, {
  "id": "salary_17",
  "deck": "salary",
  "pos": "n",
  "word": "health insurance",
  "ipa": "/helθ ɪnˈʃʊrəns/",
  "meaning": "bảo hiểm y tế",
  "sentence": "The company provides full health insurance.",
  "translation": "Công ty cung cấp bảo hiểm y tế đầy đủ."
}, {
  "id": "salary_18",
  "deck": "salary",
  "pos": "n",
  "word": "severance pay",
  "ipa": "/ˈsevərəns peɪ/",
  "meaning": "trợ cấp thôi việc",
  "sentence": "Laid-off workers received severance pay.",
  "translation": "Nhân viên bị cắt giảm nhận được trợ cấp thôi việc."
}, {
  "id": "salary_19",
  "deck": "salary",
  "pos": "n",
  "word": "payslip",
  "ipa": "/ˈpeɪslɪp/",
  "meaning": "phiếu lương",
  "sentence": "Download your monthly payslip from the portal.",
  "translation": "Tải phiếu lương hằng tháng từ cổng thông tin."
}, {
  "id": "salary_20",
  "deck": "salary",
  "pos": "n",
  "word": "benefit",
  "ipa": "/ˈbenɪfɪt/",
  "meaning": "phúc lợi, lợi ích",
  "sentence": "Flexible hours are a great employee benefit.",
  "translation": "Giờ làm linh hoạt là một phúc lợi tuyệt vời."
}, {
  "id": "salary_21",
  "deck": "salary",
  "pos": "n",
  "word": "stipend",
  "ipa": "/ˈstaɪpend/",
  "meaning": "trợ cấp thực tập/học bổng",
  "sentence": "Interns receive a monthly transport stipend.",
  "translation": "Thực tập sinh nhận trợ cấp đi lại hằng tháng."
}, {
  "id": "salary_22",
  "deck": "salary",
  "pos": "n",
  "word": "welfare",
  "ipa": "/ˈwelfer/",
  "meaning": "phúc lợi xã hội",
  "sentence": "The union focuses on worker welfare.",
  "translation": "Công đoàn tập trung vào phúc lợi người lao động."
}, {
  "id": "salary_23",
  "deck": "salary",
  "pos": "v",
  "word": "subsidize",
  "ipa": "/ˈsʌbsɪdaɪz/",
  "meaning": "trợ giá, hỗ trợ tài chính",
  "sentence": "The firm subsidizes lunches in the cafeteria.",
  "translation": "Công ty trợ giá bữa trưa tại căng tin."
}, {
  "id": "salary_24",
  "deck": "salary",
  "pos": "adj",
  "word": "lucrative",
  "ipa": "/ˈluːkrətɪv/",
  "meaning": "sinh lời cao, hậu hĩnh",
  "sentence": "It is a lucrative consulting contract.",
  "translation": "Đó là một hợp đồng tư vấn có thù lao hậu hĩnh."
}, {
  "id": "salary_25",
  "deck": "salary",
  "pos": "n",
  "word": "remuneration",
  "ipa": "/rɪˌmjuːnəˈreɪʃən/",
  "meaning": "tiền thù lao",
  "sentence": "Remuneration depends on experience level.",
  "translation": "Thù lao phụ thuộc vào trình độ kinh nghiệm."
},
// Tài chính & kế toán (30 từ)
{
  "id": "finance_1",
  "deck": "finance",
  "pos": "n",
  "word": "invoice",
  "ipa": "/ˈɪnvɔɪs/",
  "meaning": "hóa đơn bán hàng",
  "sentence": "Send the invoice to the client by Friday.",
  "translation": "Gửi hóa đơn cho khách hàng trước thứ Sáu."
}, {
  "id": "finance_2",
  "deck": "finance",
  "pos": "n",
  "word": "receipt",
  "ipa": "/rɪˈsiːt/",
  "meaning": "biên lai thanh toán",
  "sentence": "Keep every receipt for your expense report.",
  "translation": "Giữ lại mọi biên lai cho báo cáo chi phí."
}, {
  "id": "finance_3",
  "deck": "finance",
  "pos": "n",
  "word": "budget",
  "ipa": "/ˈbʌdʒɪt/",
  "meaning": "ngân sách",
  "sentence": "We must stay within this year’s budget.",
  "translation": "Chúng ta phải chi tiêu trong phạm vi ngân sách năm nay."
}, {
  "id": "finance_4",
  "deck": "finance",
  "pos": "n",
  "word": "expense",
  "ipa": "/ɪkˈspens/",
  "meaning": "chi phí",
  "sentence": "Travel expenses will be covered by the firm.",
  "translation": "Chi phí công tác sẽ do công ty chi trả."
}, {
  "id": "finance_5",
  "deck": "finance",
  "pos": "n/v",
  "word": "audit",
  "ipa": "/ˈɔːdɪt/",
  "meaning": "kiểm toán",
  "sentence": "An external firm conducts our annual audit.",
  "translation": "Một công ty bên ngoài thực hiện kiểm toán hằng năm."
}, {
  "id": "finance_6",
  "deck": "finance",
  "pos": "n",
  "word": "revenue",
  "ipa": "/ˈrevənuː/",
  "meaning": "doanh thu",
  "sentence": "Quarterly revenue rose by 15 percent.",
  "translation": "Doanh thu quý tăng 15 phần trăm."
}, {
  "id": "finance_7",
  "deck": "finance",
  "pos": "n",
  "word": "profit",
  "ipa": "/ˈprɑːfɪt/",
  "meaning": "lợi nhuận",
  "sentence": "Net profit exceeded our expectations.",
  "translation": "Lợi nhuận ròng vượt quá kỳ vọng của chúng tôi."
}, {
  "id": "finance_8",
  "deck": "finance",
  "pos": "n",
  "word": "loss",
  "ipa": "/lɔːs/",
  "meaning": "thua lỗ",
  "sentence": "The store reported a slight loss in January.",
  "translation": "Cửa hàng báo lỗ nhẹ trong tháng Một."
}, {
  "id": "finance_9",
  "deck": "finance",
  "pos": "n",
  "word": "asset",
  "ipa": "/ˈæset/",
  "meaning": "tài sản",
  "sentence": "Equipment and buildings are company assets.",
  "translation": "Thiết bị và tòa nhà là tài sản công ty."
}, {
  "id": "finance_10",
  "deck": "finance",
  "pos": "n",
  "word": "liability",
  "ipa": "/ˌlaɪəˈbɪləti/",
  "meaning": "nợ phải trả, trách nhiệm",
  "sentence": "List all short-term liabilities on the sheet.",
  "translation": "Liệt kê tất cả các khoản nợ ngắn hạn trên bảng."
}, {
  "id": "finance_11",
  "deck": "finance",
  "pos": "n",
  "word": "balance sheet",
  "ipa": "/ˈbæləns ʃiːt/",
  "meaning": "bảng cân đối kế toán",
  "sentence": "Review the balance sheet before the board meets.",
  "translation": "Xem lại bảng cân đối kế toán trước cuộc họp hội đồng."
}, {
  "id": "finance_12",
  "deck": "finance",
  "pos": "n",
  "word": "cash flow",
  "ipa": "/kæʃ floʊ/",
  "meaning": "dòng tiền",
  "sentence": "Steady cash flow keeps the business healthy.",
  "translation": "Dòng tiền ổn định giúp doanh nghiệp khỏe mạnh."
}, {
  "id": "finance_13",
  "deck": "finance",
  "pos": "n",
  "word": "tax",
  "ipa": "/tæks/",
  "meaning": "thuế",
  "sentence": "Prices on the menu already include sales tax.",
  "translation": "Giá trên thực đơn đã bao gồm thuế bán hàng."
}, {
  "id": "finance_14",
  "deck": "finance",
  "pos": "n",
  "word": "fiscal year",
  "ipa": "/ˈfɪskəl jɪr/",
  "meaning": "năm tài chính",
  "sentence": "Our fiscal year ends on March 31.",
  "translation": "Năm tài chính của chúng tôi kết thúc vào 31/3."
}, {
  "id": "finance_15",
  "deck": "finance",
  "pos": "n",
  "word": "ledger",
  "ipa": "/ˈledʒər/",
  "meaning": "sổ cái kế toán",
  "sentence": "Record every transaction in the general ledger.",
  "translation": "Ghi chép mọi giao dịch vào sổ cái chung."
}, {
  "id": "finance_16",
  "deck": "finance",
  "pos": "n",
  "word": "deficit",
  "ipa": "/ˈdefɪsɪt/",
  "meaning": "sự thâm hụt",
  "sentence": "Cost cuts helped reduce the budget deficit.",
  "translation": "Cắt giảm chi phí giúp giảm thâm hụt ngân sách."
}, {
  "id": "finance_17",
  "deck": "finance",
  "pos": "n",
  "word": "surplus",
  "ipa": "/ˈsɜːrplʌs/",
  "meaning": "sự thặng dư",
  "sentence": "We invested the budget surplus in training.",
  "translation": "Chúng tôi đầu tư phần ngân sách thặng dư vào đào tạo."
}, {
  "id": "finance_18",
  "deck": "finance",
  "pos": "n",
  "word": "overhead",
  "ipa": "/ˈoʊvərhed/",
  "meaning": "chi phí vận hành chung",
  "sentence": "Remote work lowered our office overhead.",
  "translation": "Làm việc từ xa làm giảm chi phí vận hành văn phòng."
}, {
  "id": "finance_19",
  "deck": "finance",
  "pos": "n",
  "word": "depreciation",
  "ipa": "/dɪˌpriːʃiˈeɪʃən/",
  "meaning": "khấu hao",
  "sentence": "Calculate annual depreciation on company vehicles.",
  "translation": "Tính khấu hao hằng năm cho xe công ty."
}, {
  "id": "finance_20",
  "deck": "finance",
  "pos": "n",
  "word": "equity",
  "ipa": "/ˈekwəti/",
  "meaning": "vốn chủ sở hữu",
  "sentence": "Founders hold 60 percent equity in the startup.",
  "translation": "Nhà sáng lập nắm 60% vốn chủ sở hữu trong startup."
}, {
  "id": "finance_21",
  "deck": "finance",
  "pos": "n",
  "word": "dividend",
  "ipa": "/ˈdɪvɪdend/",
  "meaning": "cổ tức",
  "sentence": "Shareholders received dividends in June.",
  "translation": "Cổ đông đã nhận cổ tức vào tháng Sáu."
}, {
  "id": "finance_22",
  "deck": "finance",
  "pos": "n",
  "word": "forecast",
  "ipa": "/ˈfɔːrkæst/",
  "meaning": "dự báo tài chính",
  "sentence": "The sales forecast for next quarter is bright.",
  "translation": "Dự báo doanh số cho quý tới rất khả quan."
}, {
  "id": "finance_23",
  "deck": "finance",
  "pos": "n",
  "word": "capital",
  "ipa": "/ˈkæpɪtəl/",
  "meaning": "vốn",
  "sentence": "They raised capital to open two new branches.",
  "translation": "Họ huy động vốn để mở hai chi nhánh mới."
}, {
  "id": "finance_24",
  "deck": "finance",
  "pos": "n",
  "word": "voucher",
  "ipa": "/ˈvaʊtʃər/",
  "meaning": "phiếu chi / chứng từ",
  "sentence": "Attach the payment voucher to the invoice.",
  "translation": "Đính kèm chứng từ thanh toán vào hóa đơn."
}, {
  "id": "finance_25",
  "deck": "finance",
  "pos": "n",
  "word": "statement",
  "ipa": "/ˈsteɪtmənt/",
  "meaning": "báo cáo / sao kê",
  "sentence": "Check the monthly financial statement.",
  "translation": "Kiểm tra báo cáo tài chính hằng tháng."
}, {
  "id": "finance_26",
  "deck": "finance",
  "pos": "v",
  "word": "calculate",
  "ipa": "/ˈkælkjuleɪt/",
  "meaning": "tính toán",
  "sentence": "Calculate total tax before issuing the bill.",
  "translation": "Tính tổng thuế trước khi xuất hóa đơn."
}, {
  "id": "finance_27",
  "deck": "finance",
  "pos": "v",
  "word": "allocate",
  "ipa": "/ˈæləkeɪt/",
  "meaning": "phân bổ ngân sách",
  "sentence": "We allocated more funds to R&D.",
  "translation": "Chúng tôi phân bổ thêm ngân sách cho R&D."
}, {
  "id": "finance_28",
  "deck": "finance",
  "pos": "n",
  "word": "expenditure",
  "ipa": "/ɪkˈspendɪtʃər/",
  "meaning": "khoản chi tiêu",
  "sentence": "Monitor monthly expenditure carefully.",
  "translation": "Theo dõi cẩn thận chi tiêu hằng tháng."
}, {
  "id": "finance_29",
  "deck": "finance",
  "pos": "adj",
  "word": "payable",
  "ipa": "/ˈpeɪəbəl/",
  "meaning": "đến hạn phải trả",
  "sentence": "Invoices are payable within thirty days.",
  "translation": "Hóa đơn phải thanh toán trong vòng 30 ngày."
}, {
  "id": "finance_30",
  "deck": "finance",
  "pos": "n",
  "word": "accountant",
  "ipa": "/əˈkaʊntənt/",
  "meaning": "nhân viên kế toán",
  "sentence": "Our accountant prepared the tax return.",
  "translation": "Kế toán của chúng tôi đã chuẩn bị tờ khai thuế."
},
// Ngân hàng & thanh toán (25 từ)
{
  "id": "banking_1",
  "deck": "banking",
  "pos": "n",
  "word": "transaction",
  "ipa": "/trænˈzækʃən/",
  "meaning": "giao dịch",
  "sentence": "Every online transaction is encrypted.",
  "translation": "Mọi giao dịch trực tuyến đều được mã hóa."
}, {
  "id": "banking_2",
  "deck": "banking",
  "pos": "v/n",
  "word": "deposit",
  "ipa": "/dɪˈpɑːzɪt/",
  "meaning": "gửi tiền, tiền đặt cọc",
  "sentence": "Deposit the check at the nearest branch.",
  "translation": "Gửi séc vào chi nhánh gần nhất."
}, {
  "id": "banking_3",
  "deck": "banking",
  "pos": "v",
  "word": "withdraw",
  "ipa": "/wɪðˈdrɔː/",
  "meaning": "rút tiền",
  "sentence": "You can withdraw cash from any ATM.",
  "translation": "Bạn có thể rút tiền mặt từ bất kỳ cây ATM nào."
}, {
  "id": "banking_4",
  "deck": "banking",
  "pos": "n",
  "word": "installment",
  "ipa": "/ɪnˈstɔːlmənt/",
  "meaning": "tiền trả góp",
  "sentence": "Pay for the laptop in six monthly installments.",
  "translation": "Trả góp chiếc laptop trong 6 kỳ hằng tháng."
}, {
  "id": "banking_5",
  "deck": "banking",
  "pos": "n",
  "word": "account",
  "ipa": "/əˈkaʊnt/",
  "meaning": "tài khoản ngân hàng",
  "sentence": "Open a savings account with zero fees.",
  "translation": "Mở tài khoản tiết kiệm không mất phí."
}, {
  "id": "banking_6",
  "deck": "banking",
  "pos": "n",
  "word": "balance",
  "ipa": "/ˈbæləns/",
  "meaning": "số dư tài khoản",
  "sentence": "Check your account balance on the mobile app.",
  "translation": "Kiểm tra số dư tài khoản trên ứng dụng di động."
}, {
  "id": "banking_7",
  "deck": "banking",
  "pos": "n",
  "word": "branch",
  "ipa": "/bræntʃ/",
  "meaning": "chi nhánh ngân hàng",
  "sentence": "Visit our downtown branch for assistance.",
  "translation": "Ghé chi nhánh trung tâm để được hỗ trợ."
}, {
  "id": "banking_8",
  "deck": "banking",
  "pos": "n",
  "word": "interest rate",
  "ipa": "/ˈɪntrəst reɪt/",
  "meaning": "lãi suất",
  "sentence": "The bank lowered the home loan interest rate.",
  "translation": "Ngân hàng đã giảm lãi suất vay mua nhà."
}, {
  "id": "banking_9",
  "deck": "banking",
  "pos": "n",
  "word": "loan",
  "ipa": "/loʊn/",
  "meaning": "khoản vay",
  "sentence": "They applied for a small business loan.",
  "translation": "Họ đã nộp đơn xin vay vốn kinh doanh nhỏ."
}, {
  "id": "banking_10",
  "deck": "banking",
  "pos": "n",
  "word": "mortgage",
  "ipa": "/ˈmɔːrɡɪdʒ/",
  "meaning": "khoản vay thế chấp",
  "sentence": "She pays her mortgage on the first of each month.",
  "translation": "Cô ấy trả tiền vay thế chấp vào ngày đầu mỗi tháng."
}, {
  "id": "banking_11",
  "deck": "banking",
  "pos": "n",
  "word": "credit card",
  "ipa": "/ˈkredɪt kɑːrd/",
  "meaning": "thẻ tín dụng",
  "sentence": "Credit card payments are accepted here.",
  "translation": "Ở đây chấp nhận thanh toán bằng thẻ tín dụng."
}, {
  "id": "banking_12",
  "deck": "banking",
  "pos": "n",
  "word": "debit card",
  "ipa": "/ˈdebɪt kɑːrd/",
  "meaning": "thẻ ghi nợ",
  "sentence": "Use your debit card to pay directly from checking.",
  "translation": "Dùng thẻ ghi nợ để trả trực tiếp từ tài khoản."
}, {
  "id": "banking_13",
  "deck": "banking",
  "pos": "n",
  "word": "wire transfer",
  "ipa": "/waɪr ˈtrænsfɜːr/",
  "meaning": "chuyển khoản ngân hàng",
  "sentence": "International clients pay via wire transfer.",
  "translation": "Khách hàng quốc tế thanh toán qua chuyển khoản."
}, {
  "id": "banking_14",
  "deck": "banking",
  "pos": "n",
  "word": "exchange rate",
  "ipa": "/ɪksˈtʃeɪndʒ reɪt/",
  "meaning": "tỷ giá hối đoái",
  "sentence": "Check today’s exchange rate before converting.",
  "translation": "Kiểm tra tỷ giá hôm nay trước khi đổi tiền."
}, {
  "id": "banking_15",
  "deck": "banking",
  "pos": "n",
  "word": "currency",
  "ipa": "/ˈkɜːrənsi/",
  "meaning": "tiền tệ",
  "sentence": "Bring some local currency for small shops.",
  "translation": "Mang theo ít tiền tệ địa phương cho các cửa hàng nhỏ."
}, {
  "id": "banking_16",
  "deck": "banking",
  "pos": "n",
  "word": "teller",
  "ipa": "/ˈtelər/",
  "meaning": "giao dịch viên ngân hàng",
  "sentence": "The bank teller counted the cash quickly.",
  "translation": "Giao dịch viên ngân hàng đếm tiền mặt rất nhanh."
}, {
  "id": "banking_17",
  "deck": "banking",
  "pos": "n",
  "word": "statement",
  "ipa": "/ˈsteɪtmənt/",
  "meaning": "bản sao kê",
  "sentence": "Download your monthly bank statement.",
  "translation": "Tải bản sao kê ngân hàng hằng tháng của bạn."
}, {
  "id": "banking_18",
  "deck": "banking",
  "pos": "n",
  "word": "fee",
  "ipa": "/fiː/",
  "meaning": "phí dịch vụ",
  "sentence": "There is no fee for domestic transfers.",
  "translation": "Không mất phí cho chuyển khoản nội địa."
}, {
  "id": "banking_19",
  "deck": "banking",
  "pos": "n",
  "word": "overdue",
  "ipa": "/ˌoʊvərˈduː/",
  "meaning": "quá hạn thanh toán",
  "sentence": "Avoid late fees on overdue bills.",
  "translation": "Tránh phí phạt trễ hạn cho các hóa đơn quá hạn."
}, {
  "id": "banking_20",
  "deck": "banking",
  "pos": "v",
  "word": "endorse",
  "ipa": "/ɪnˈdɔːrs/",
  "meaning": "ký hậu (vào mặt sau séc)",
  "sentence": "Endorse the back of the check before cashing it.",
  "translation": "Ký mặt sau tờ séc trước khi lĩnh tiền."
}, {
  "id": "banking_21",
  "deck": "banking",
  "pos": "n",
  "word": "PIN",
  "ipa": "/pɪn/",
  "meaning": "mã PIN bảo mật",
  "sentence": "Never share your PIN with anyone.",
  "translation": "Không bao giờ chia sẻ mã PIN với bất kỳ ai."
}, {
  "id": "banking_22",
  "deck": "banking",
  "pos": "n",
  "word": "savings",
  "ipa": "/ˈseɪvɪŋz/",
  "meaning": "tiền tiết kiệm",
  "sentence": "Set aside 20% of income into savings.",
  "translation": "Dành 20% thu nhập vào tài khoản tiết kiệm."
}, {
  "id": "banking_23",
  "deck": "banking",
  "pos": "n",
  "word": "collateral",
  "ipa": "/kəˈlætərəl/",
  "meaning": "tài sản thế chấp",
  "sentence": "The property serves as collateral for the loan.",
  "translation": "Bất động sản làm tài sản thế chấp cho khoản vay."
}, {
  "id": "banking_24",
  "deck": "banking",
  "pos": "n",
  "word": "refund",
  "ipa": "/ˈriːfʌnd/",
  "meaning": "khoản hoàn tiền",
  "sentence": "The refund will appear on your card in 3 days.",
  "translation": "Khoản hoàn tiền sẽ hiện trên thẻ sau 3 ngày."
}, {
  "id": "banking_25",
  "deck": "banking",
  "pos": "v",
  "word": "authorize",
  "ipa": "/ˈɔːθəraɪz/",
  "meaning": "cấp phép, xác thực",
  "sentence": "Authorize the payment using Face ID.",
  "translation": "Xác thực thanh toán bằng Face ID."
},
// Mua bán & đàm phán (30 từ)
{
  "id": "negotiation_1",
  "deck": "negotiation",
  "pos": "n",
  "word": "discount",
  "ipa": "/ˈdɪskaʊnt/",
  "meaning": "chiết khấu, giảm giá",
  "sentence": "We offer a 15% discount on bulk orders.",
  "translation": "Chúng tôi giảm giá 15% cho đơn hàng số lượng lớn."
}, {
  "id": "negotiation_2",
  "deck": "negotiation",
  "pos": "n",
  "word": "quotation",
  "ipa": "/kwoʊˈteɪʃən/",
  "meaning": "bảng báo giá",
  "sentence": "Ask three vendors for a price quotation.",
  "translation": "Yêu cầu ba nhà cung cấp gửi bảng báo giá."
}, {
  "id": "negotiation_3",
  "deck": "negotiation",
  "pos": "v",
  "word": "negotiate",
  "ipa": "/nɪˈɡoʊʃieɪt/",
  "meaning": "đàm phán, thương lượng",
  "sentence": "Both teams met to negotiate contract terms.",
  "translation": "Hai đội đã gặp nhau để đàm phán điều khoản hợp đồng."
}, {
  "id": "negotiation_4",
  "deck": "negotiation",
  "pos": "n",
  "word": "supplier",
  "ipa": "/səˈplaɪər/",
  "meaning": "nhà cung cấp",
  "sentence": "Our main supplier delivers materials on time.",
  "translation": "Nhà cung cấp chính của chúng tôi giao vật tư đúng hạn."
}, {
  "id": "negotiation_5",
  "deck": "negotiation",
  "pos": "n",
  "word": "vendor",
  "ipa": "/ˈvendər/",
  "meaning": "nhà cung cấp / người bán",
  "sentence": "Select a reliable vendor for office catering.",
  "translation": "Chọn nhà cung cấp uy tín cho tiệc văn phòng."
}, {
  "id": "negotiation_6",
  "deck": "negotiation",
  "pos": "n",
  "word": "proposal",
  "ipa": "/prəˈpoʊzəl/",
  "meaning": "bản đề xuất",
  "sentence": "They accepted our revised business proposal.",
  "translation": "Họ đã chấp nhận bản đề xuất kinh doanh sửa đổi."
}, {
  "id": "negotiation_7",
  "deck": "negotiation",
  "pos": "n",
  "word": "contract",
  "ipa": "/ˈkɑːntrækt/",
  "meaning": "hợp đồng",
  "sentence": "Sign both copies of the service contract.",
  "translation": "Ký cả hai bản của hợp đồng dịch vụ."
}, {
  "id": "negotiation_8",
  "deck": "negotiation",
  "pos": "n",
  "word": "clause",
  "ipa": "/klɔːz/",
  "meaning": "điều khoản (trong hợp đồng)",
  "sentence": "Read the cancellation clause carefully.",
  "translation": "Đọc kỹ điều khoản hủy hợp đồng."
}, {
  "id": "negotiation_9",
  "deck": "negotiation",
  "pos": "n",
  "word": "terms",
  "ipa": "/tɜːrmz/",
  "meaning": "điều kiện, điều khoản",
  "sentence": "Payment terms are net 30 days.",
  "translation": "Điều khoản thanh toán là trong vòng 30 ngày."
}, {
  "id": "negotiation_10",
  "deck": "negotiation",
  "pos": "n",
  "word": "bulk",
  "ipa": "/bʌlk/",
  "meaning": "số lượng lớn",
  "sentence": "Buying paper in bulk saves 20 percent.",
  "translation": "Mua giấy số lượng lớn tiết kiệm 20%."
}, {
  "id": "negotiation_11",
  "deck": "negotiation",
  "pos": "n",
  "word": "wholesale",
  "ipa": "/ˈhoʊlseɪl/",
  "meaning": "bán buôn, bán sỉ",
  "sentence": "They sell electronics at wholesale prices.",
  "translation": "Họ bán đồ điện tử với giá sỉ."
}, {
  "id": "negotiation_12",
  "deck": "negotiation",
  "pos": "n",
  "word": "retail",
  "ipa": "/ˈriːteɪl/",
  "meaning": "bán lẻ",
  "sentence": "Retail prices are higher than wholesale.",
  "translation": "Giá bán lẻ cao hơn giá bán sỉ."
}, {
  "id": "negotiation_13",
  "deck": "negotiation",
  "pos": "n",
  "word": "deposit",
  "ipa": "/dɪˈpɑːzɪt/",
  "meaning": "tiền đặt cọc",
  "sentence": "Pay a 30% deposit to confirm the order.",
  "translation": "Thanh toán đặt cọc 30% để xác nhận đơn."
}, {
  "id": "negotiation_14",
  "deck": "negotiation",
  "pos": "n",
  "word": "bid",
  "ipa": "/bɪd/",
  "meaning": "giá đấu thầu, sự trả giá",
  "sentence": "Our company submitted the lowest bid.",
  "translation": "Công ty chúng tôi đã nộp giá thầu thấp nhất."
}, {
  "id": "negotiation_15",
  "deck": "negotiation",
  "pos": "n",
  "word": "counteroffer",
  "ipa": "/ˈkaʊntərˌɔːfər/",
  "meaning": "đề nghị đáp trả",
  "sentence": "The buyer made a reasonable counteroffer.",
  "translation": "Người mua đưa ra một đề nghị đáp trả hợp lý."
}, {
  "id": "negotiation_16",
  "deck": "negotiation",
  "pos": "n",
  "word": "compromise",
  "ipa": "/ˈkɑːmprəmaɪz/",
  "meaning": "sự thỏa hiệp",
  "sentence": "Both parties reached a fair compromise.",
  "translation": "Cả hai bên đã đạt được sự thỏa hiệp công bằng."
}, {
  "id": "negotiation_17",
  "deck": "negotiation",
  "pos": "n",
  "word": "deadline",
  "ipa": "/ˈdedlaɪn/",
  "meaning": "hạn chót",
  "sentence": "Confirm the delivery deadline in writing.",
  "translation": "Xác nhận hạn chót giao hàng bằng văn bản."
}, {
  "id": "negotiation_18",
  "deck": "negotiation",
  "pos": "n",
  "word": "commission",
  "ipa": "/kəˈmɪʃən/",
  "meaning": "phí môi giới / hoa hồng",
  "sentence": "Agents earn a small commission per sale.",
  "translation": "Đại lý nhận hoa hồng nhỏ cho mỗi đơn bán."
}, {
  "id": "negotiation_19",
  "deck": "negotiation",
  "pos": "n",
  "word": "exclusivity",
  "ipa": "/ˌekskluːˈsɪvəti/",
  "meaning": "tính độc quyền",
  "sentence": "The distributor requested regional exclusivity.",
  "translation": "Nhà phân phối yêu cầu độc quyền theo khu vực."
}, {
  "id": "negotiation_20",
  "deck": "negotiation",
  "pos": "n",
  "word": "renewal",
  "ipa": "/rɪˈnuːəl/",
  "meaning": "sự gia hạn hợp đồng",
  "sentence": "Discuss the contract renewal next month.",
  "translation": "Thảo luận việc gia hạn hợp đồng vào tháng tới."
}, {
  "id": "negotiation_21",
  "deck": "negotiation",
  "pos": "v",
  "word": "finalize",
  "ipa": "/ˈfaɪnəlaɪz/",
  "meaning": "chốt lại",
  "sentence": "We will finalize the deal on Friday.",
  "translation": "Chúng ta sẽ chốt thương vụ vào thứ Sáu."
}, {
  "id": "negotiation_22",
  "deck": "negotiation",
  "pos": "v",
  "word": "purchase",
  "ipa": "/ˈpɜːrtʃəs/",
  "meaning": "mua sắm",
  "sentence": "The school purchased fifty new computers.",
  "translation": "Trường học đã mua 50 máy tính mới."
}, {
  "id": "negotiation_23",
  "deck": "negotiation",
  "pos": "n",
  "word": "merchandise",
  "ipa": "/ˈmɜːrtʃəndaɪz/",
  "meaning": "hàng hóa",
  "sentence": "Inspect all merchandise upon arrival.",
  "translation": "Kiểm tra toàn bộ hàng hóa khi hàng tới."
}, {
  "id": "negotiation_24",
  "deck": "negotiation",
  "pos": "n",
  "word": "inventory",
  "ipa": "/ˈɪnvəntɔːri/",
  "meaning": "hàng tồn kho",
  "sentence": "Check inventory before promising delivery.",
  "translation": "Kiểm tra tồn kho trước khi hứa giao hàng."
}, {
  "id": "negotiation_25",
  "deck": "negotiation",
  "pos": "adj",
  "word": "mutual",
  "ipa": "/ˈmjuːtʃuəl/",
  "meaning": "lẫn nhau, đôi bên",
  "sentence": "The agreement brings mutual benefits.",
  "translation": "Thỏa thuận mang lại lợi ích cho cả đôi bên."
}, {
  "id": "negotiation_26",
  "deck": "negotiation",
  "pos": "adj",
  "word": "binding",
  "ipa": "/ˈbaɪndɪŋ/",
  "meaning": "có tính ràng buộc pháp lý",
  "sentence": "Once signed, the contract is legally binding.",
  "translation": "Khi đã ký, hợp đồng có giá trị ràng buộc pháp lý."
}, {
  "id": "negotiation_27",
  "deck": "negotiation",
  "pos": "n",
  "word": "breach",
  "ipa": "/briːtʃ/",
  "meaning": "sự vi phạm hợp đồng",
  "sentence": "Late delivery may be a breach of contract.",
  "translation": "Giao hàng trễ có thể là vi phạm hợp đồng."
}, {
  "id": "negotiation_28",
  "deck": "negotiation",
  "pos": "v",
  "word": "guarantee",
  "ipa": "/ˌɡærənˈtiː/",
  "meaning": "bảo đảm, cam kết",
  "sentence": "We guarantee replacement for damaged goods.",
  "translation": "Chúng tôi cam kết đổi mới hàng bị hư hỏng."
}, {
  "id": "negotiation_29",
  "deck": "negotiation",
  "pos": "n",
  "word": "margin",
  "ipa": "/ˈmɑːrdʒɪn/",
  "meaning": "biên lợi nhuận",
  "sentence": "Lower shipping costs improve profit margins.",
  "translation": "Chi phí vận chuyển thấp giúp cải thiện biên lợi nhuận."
}, {
  "id": "negotiation_30",
  "deck": "negotiation",
  "pos": "v",
  "word": "persuade",
  "ipa": "/pərˈsweɪd/",
  "meaning": "thuyết phục",
  "sentence": "He persuaded the client to upgrade the plan.",
  "translation": "Anh ấy thuyết phục khách hàng nâng cấp gói."
},
// Vận chuyển & giao nhận (30 từ)
{
  "id": "shipping_1",
  "deck": "shipping",
  "pos": "n",
  "word": "shipment",
  "ipa": "/ˈʃɪpmənt/",
  "meaning": "lô hàng, chuyến hàng",
  "sentence": "The morning shipment arrived safely.",
  "translation": "Lô hàng buổi sáng đã đến nơi an toàn."
}, {
  "id": "shipping_2",
  "deck": "shipping",
  "pos": "n",
  "word": "delivery",
  "ipa": "/dɪˈlɪvəri/",
  "meaning": "sự giao hàng",
  "sentence": "Same-day delivery is available in the city.",
  "translation": "Có giao hàng trong ngày tại nội thành."
}, {
  "id": "shipping_3",
  "deck": "shipping",
  "pos": "n",
  "word": "cargo",
  "ipa": "/ˈkɑːrɡoʊ/",
  "meaning": "hàng hóa (trên tàu, máy bay)",
  "sentence": "The cargo ship docked at Hai Phong port.",
  "translation": "Tàu chở hàng đã cập cảng Hải Phòng."
}, {
  "id": "shipping_4",
  "deck": "shipping",
  "pos": "n",
  "word": "tracking",
  "ipa": "/ˈtrækɪŋ/",
  "meaning": "theo dõi hành trình đơn",
  "sentence": "Use the tracking number to locate your parcel.",
  "translation": "Dùng mã vận đơn để kiểm tra vị trí bưu kiện."
}, {
  "id": "shipping_5",
  "deck": "shipping",
  "pos": "n",
  "word": "freight",
  "ipa": "/freɪt/",
  "meaning": "hàng hóa vận chuyển, cước phí",
  "sentence": "Air freight is faster than ocean freight.",
  "translation": "Vận chuyển hàng không nhanh hơn đường biển."
}, {
  "id": "shipping_6",
  "deck": "shipping",
  "pos": "n",
  "word": "courier",
  "ipa": "/ˈkʊriər/",
  "meaning": "nhân viên/dịch vụ chuyển phát",
  "sentence": "A courier will pick up the package at 2 PM.",
  "translation": "Nhân viên giao nhận sẽ lấy kiện hàng lúc 2 giờ chiều."
}, {
  "id": "shipping_7",
  "deck": "shipping",
  "pos": "n",
  "word": "warehouse",
  "ipa": "/ˈwerhaʊs/",
  "meaning": "nhà kho",
  "sentence": "Goods are stored in a climate-controlled warehouse.",
  "translation": "Hàng hóa được lưu trong kho kiểm soát nhiệt độ."
}, {
  "id": "shipping_8",
  "deck": "shipping",
  "pos": "n",
  "word": "parcel",
  "ipa": "/ˈpɑːrsəl/",
  "meaning": "bưu kiện",
  "sentence": "Sign here to receive your parcel.",
  "translation": "Ký vào đây để nhận bưu kiện của bạn."
}, {
  "id": "shipping_9",
  "deck": "shipping",
  "pos": "n",
  "word": "crate",
  "ipa": "/kreɪt/",
  "meaning": "thùng gỗ đóng hàng",
  "sentence": "Pack fragile items inside wooden crates.",
  "translation": "Đóng gói đồ dễ vỡ trong các thùng gỗ."
}, {
  "id": "shipping_10",
  "deck": "shipping",
  "pos": "n",
  "word": "pallet",
  "ipa": "/ˈpælɪt/",
  "meaning": "tấm kê hàng",
  "sentence": "Stack the cartons neatly on the pallet.",
  "translation": "Xếp gọn các thùng carton lên tấm kê hàng."
}, {
  "id": "shipping_11",
  "deck": "shipping",
  "pos": "n",
  "word": "forklift",
  "ipa": "/ˈfɔːrklɪft/",
  "meaning": "xe nâng hàng",
  "sentence": "The driver used a forklift to lift the pallet.",
  "translation": "Tài xế dùng xe nâng để nhấc tấm kê hàng."
}, {
  "id": "shipping_12",
  "deck": "shipping",
  "pos": "v",
  "word": "dispatch",
  "ipa": "/dɪˈspætʃ/",
  "meaning": "gửi đi, xuất kho",
  "sentence": "Orders placed before noon are dispatched today.",
  "translation": "Đơn đặt trước trưa được xuất kho ngay hôm nay."
}, {
  "id": "shipping_13",
  "deck": "shipping",
  "pos": "v",
  "word": "unload",
  "ipa": "/ˌʌnˈloʊd/",
  "meaning": "dỡ hàng xuống",
  "sentence": "Workers are unloading boxes from the truck.",
  "translation": "Công nhân đang dỡ các thùng hàng khỏi xe tải."
}, {
  "id": "shipping_14",
  "deck": "shipping",
  "pos": "v",
  "word": "load",
  "ipa": "/loʊd/",
  "meaning": "chất hàng lên",
  "sentence": "Load the heaviest boxes onto the van first.",
  "translation": "Chất những thùng nặng nhất lên xe tải trước."
}, {
  "id": "shipping_15",
  "deck": "shipping",
  "pos": "n",
  "word": "customs",
  "ipa": "/ˈkʌstəmz/",
  "meaning": "hải quan",
  "sentence": "The shipment cleared customs this morning.",
  "translation": "Lô hàng đã thông quan sáng nay."
}, {
  "id": "shipping_16",
  "deck": "shipping",
  "pos": "n",
  "word": "tariff",
  "ipa": "/ˈtærɪf/",
  "meaning": "thuế quan",
  "sentence": "Import tariffs affect total landed cost.",
  "translation": "Thuế nhập khẩu ảnh hưởng đến tổng chi phí."
}, {
  "id": "shipping_17",
  "deck": "shipping",
  "pos": "n",
  "word": "consignment",
  "ipa": "/kənˈsaɪnmənt/",
  "meaning": "lô hàng ký gửi",
  "sentence": "Verify the consignment list at the gate.",
  "translation": "Kiểm tra danh sách lô hàng ký gửi tại cổng."
}, {
  "id": "shipping_18",
  "deck": "shipping",
  "pos": "n",
  "word": "carrier",
  "ipa": "/ˈkæriər/",
  "meaning": "đơn vị vận chuyển",
  "sentence": "Choose an express carrier for urgent items.",
  "translation": "Chọn đơn vị vận chuyển nhanh cho hàng gấp."
}, {
  "id": "shipping_19",
  "deck": "shipping",
  "pos": "n",
  "word": "destination",
  "ipa": "/ˌdestɪˈneɪʃən/",
  "meaning": "điểm đến",
  "sentence": "The package reached its final destination.",
  "translation": "Kiện hàng đã tới điểm đến cuối cùng."
}, {
  "id": "shipping_20",
  "deck": "shipping",
  "pos": "n",
  "word": "transit",
  "ipa": "/ˈtrænzɪt/",
  "meaning": "quá cảnh, đang vận chuyển",
  "sentence": "Your order is currently in transit.",
  "translation": "Đơn hàng của bạn hiện đang trên đường vận chuyển."
}, {
  "id": "shipping_21",
  "deck": "shipping",
  "pos": "adj",
  "word": "fragile",
  "ipa": "/ˈfrædʒəl/",
  "meaning": "dễ vỡ",
  "sentence": "Label the box as fragile on all sides.",
  "translation": "Dán nhãn hàng dễ vỡ ở tất cả các mặt thùng."
}, {
  "id": "shipping_22",
  "deck": "shipping",
  "pos": "n",
  "word": "packaging",
  "ipa": "/ˈpækɪdʒɪŋ/",
  "meaning": "bao bì đóng gói",
  "sentence": "Eco-friendly packaging protects the product.",
  "translation": "Bao bì thân thiện môi trường giúp bảo vệ sản phẩm."
}, {
  "id": "shipping_23",
  "deck": "shipping",
  "pos": "n",
  "word": "manifest",
  "ipa": "/ˈmænɪfest/",
  "meaning": "bản kê khai hàng hóa",
  "sentence": "Check every item against the cargo manifest.",
  "translation": "Đối chiếu từng món với bản kê khai hàng hóa."
}, {
  "id": "shipping_24",
  "deck": "shipping",
  "pos": "n",
  "word": "postage",
  "ipa": "/ˈpoʊstɪdʒ/",
  "meaning": "cước bưu điện",
  "sentence": "Postage depends on the parcel’s weight.",
  "translation": "Cước phí phụ thuộc vào trọng lượng bưu kiện."
}, {
  "id": "shipping_25",
  "deck": "shipping",
  "pos": "v",
  "word": "route",
  "ipa": "/ruːt/",
  "meaning": "định tuyến đường đi",
  "sentence": "Route the delivery van away from roadwork.",
  "translation": "Điều hướng xe giao hàng tránh đoạn đường đang sửa."
}, {
  "id": "shipping_26",
  "deck": "shipping",
  "pos": "n",
  "word": "container",
  "ipa": "/kənˈteɪnər/",
  "meaning": "thùng container",
  "sentence": "Twenty containers were loaded onto the ship.",
  "translation": "Hai mươi thùng container đã được xếp lên tàu."
}, {
  "id": "shipping_27",
  "deck": "shipping",
  "pos": "n",
  "word": "harbor",
  "ipa": "/ˈhɑːrbər/",
  "meaning": "bến cảng",
  "sentence": "The vessel anchored outside the harbor.",
  "translation": "Con tàu neo đậu bên ngoài bến cảng."
}, {
  "id": "shipping_28",
  "deck": "shipping",
  "pos": "n",
  "word": "surcharge",
  "ipa": "/ˈsɜːrtʃɑːrdʒ/",
  "meaning": "phụ phí",
  "sentence": "Fuel surcharges apply to remote areas.",
  "translation": "Phụ phí nhiên liệu áp dụng cho vùng xa."
}, {
  "id": "shipping_29",
  "deck": "shipping",
  "pos": "n",
  "word": "signature",
  "ipa": "/ˈsɪɡnətʃər/",
  "meaning": "chữ ký nhận hàng",
  "sentence": "A recipient signature is required on delivery.",
  "translation": "Cần chữ ký người nhận khi giao hàng."
}, {
  "id": "shipping_30",
  "deck": "shipping",
  "pos": "n",
  "word": "logistics",
  "ipa": "/ləˈdʒɪstɪks/",
  "meaning": "hậu cần, logistics",
  "sentence": "She manages international logistics operations.",
  "translation": "Cô ấy quản lý hoạt động logistics quốc tế."
},
// Du lịch & công tác (30 từ)
{
  "id": "travel_1",
  "deck": "travel",
  "pos": "n",
  "word": "itinerary",
  "ipa": "/aɪˈtɪnəreri/",
  "meaning": "lịch trình chuyến đi",
  "sentence": "Print a copy of your travel itinerary.",
  "translation": "In một bản sao lịch trình chuyến đi của bạn."
}, {
  "id": "travel_2",
  "deck": "travel",
  "pos": "n",
  "word": "reservation",
  "ipa": "/ˌrezərˈveɪʃən/",
  "meaning": "sự đặt chỗ trước",
  "sentence": "I have a hotel reservation under Nguyen.",
  "translation": "Tôi có đặt phòng khách sạn dưới tên Nguyễn."
}, {
  "id": "travel_3",
  "deck": "travel",
  "pos": "n",
  "word": "boarding pass",
  "ipa": "/ˈbɔːrdɪŋ pæs/",
  "meaning": "thẻ lên máy bay",
  "sentence": "Have your boarding pass ready at the gate.",
  "translation": "Chuẩn bị sẵn thẻ lên máy bay tại cửa ra."
}, {
  "id": "travel_4",
  "deck": "travel",
  "pos": "n",
  "word": "accommodation",
  "ipa": "/əˌkɑːməˈdeɪʃən/",
  "meaning": "chỗ ở, nơi lưu trú",
  "sentence": "Book accommodation close to the venue.",
  "translation": "Đặt chỗ ở gần địa điểm tổ chức."
}, {
  "id": "travel_5",
  "deck": "travel",
  "pos": "n",
  "word": "passport",
  "ipa": "/ˈpæspɔːrt/",
  "meaning": "hộ chiếu",
  "sentence": "Make sure your passport is valid for six months.",
  "translation": "Đảm bảo hộ chiếu còn hạn ít nhất 6 tháng."
}, {
  "id": "travel_6",
  "deck": "travel",
  "pos": "n",
  "word": "visa",
  "ipa": "/ˈviːzə/",
  "meaning": "thị thực (visa)",
  "sentence": "Apply for a business visa two weeks early.",
  "translation": "Nộp đơn xin thị thực công tác sớm hai tuần."
}, {
  "id": "travel_7",
  "deck": "travel",
  "pos": "n",
  "word": "luggage",
  "ipa": "/ˈlʌɡɪdʒ/",
  "meaning": "hành lý",
  "sentence": "Check in your heavy luggage at counter 4.",
  "translation": "Làm thủ tục gửi hành lý nặng tại quầy số 4."
}, {
  "id": "travel_8",
  "deck": "travel",
  "pos": "n",
  "word": "carry-on",
  "ipa": "/ˈkæri ɑːn/",
  "meaning": "hành lý xách tay",
  "sentence": "Place your carry-on bag in the overhead bin.",
  "translation": "Đặt túi xách tay lên ngăn hành lý phía trên."
}, {
  "id": "travel_9",
  "deck": "travel",
  "pos": "n",
  "word": "departure",
  "ipa": "/dɪˈpɑːrtʃər/",
  "meaning": "sự khởi hành",
  "sentence": "Departure time is 6:45 AM from Terminal 1.",
  "translation": "Giờ khởi hành là 6:45 sáng từ Nhà ga 1."
}, {
  "id": "travel_10",
  "deck": "travel",
  "pos": "n",
  "word": "arrival",
  "ipa": "/əˈraɪvəl/",
  "meaning": "sự đến nơi",
  "sentence": "Our arrival in Tokyo is scheduled for noon.",
  "translation": "Giờ đến Tokyo dự kiến vào buổi trưa."
}, {
  "id": "travel_11",
  "deck": "travel",
  "pos": "n",
  "word": "layover",
  "ipa": "/ˈleɪoʊvər/",
  "meaning": "thời gian quá cảnh",
  "sentence": "We have a two-hour layover in Singapore.",
  "translation": "Chúng tôi quá cảnh 2 tiếng ở Singapore."
}, {
  "id": "travel_12",
  "deck": "travel",
  "pos": "n",
  "word": "customs",
  "ipa": "/ˈkʌstəmz/",
  "meaning": "hải quan",
  "sentence": "Declare any restricted items at customs.",
  "translation": "Khai báo các mặt hàng hạn chế tại hải quan."
}, {
  "id": "travel_13",
  "deck": "travel",
  "pos": "n",
  "word": "shuttle",
  "ipa": "/ˈʃʌtəl/",
  "meaning": "xe đưa đón",
  "sentence": "The airport shuttle runs every twenty minutes.",
  "translation": "Xe đưa đón sân bay chạy mỗi 20 phút."
}, {
  "id": "travel_14",
  "deck": "travel",
  "pos": "n",
  "word": "round-trip",
  "ipa": "/ˌraʊnd ˈtrɪp/",
  "meaning": "vé khứ hồi",
  "sentence": "A round-trip ticket is cheaper than two singles.",
  "translation": "Vé khứ hồi rẻ hơn mua hai vé một chiều."
}, {
  "id": "travel_15",
  "deck": "travel",
  "pos": "n",
  "word": "one-way",
  "ipa": "/ˌwʌn ˈweɪ/",
  "meaning": "vé một chiều",
  "sentence": "He booked a one-way ticket to Da Lat.",
  "translation": "Anh ấy đặt vé một chiều đi Đà Lạt."
}, {
  "id": "travel_16",
  "deck": "travel",
  "pos": "n",
  "word": "destination",
  "ipa": "/ˌdestɪˈneɪʃən/",
  "meaning": "điểm đến",
  "sentence": "Hoi An is a beloved tourist destination.",
  "translation": "Hội An là điểm đến du lịch được yêu thích."
}, {
  "id": "travel_17",
  "deck": "travel",
  "pos": "v",
  "word": "delay",
  "ipa": "/dɪˈleɪ/",
  "meaning": "trì hoãn, làm trễ",
  "sentence": "Bad weather delayed the flight by an hour.",
  "translation": "Thời tiết xấu làm chuyến bay trễ một tiếng."
}, {
  "id": "travel_18",
  "deck": "travel",
  "pos": "n",
  "word": "gate",
  "ipa": "/ɡeɪt/",
  "meaning": "cổng lên máy bay",
  "sentence": "Proceed to boarding gate 12 immediately.",
  "translation": "Di chuyển ngay tới cửa lên máy bay số 12."
}, {
  "id": "travel_19",
  "deck": "travel",
  "pos": "n",
  "word": "aisle",
  "ipa": "/aɪl/",
  "meaning": "lối đi giữa các hàng ghế",
  "sentence": "Do you prefer a window or an aisle seat?",
  "translation": "Bạn thích ghế cửa sổ hay ghế lối đi?"
}, {
  "id": "travel_20",
  "deck": "travel",
  "pos": "n",
  "word": "jet lag",
  "ipa": "/ˈdʒet læɡ/",
  "meaning": "mệt mỏi do lệch múi giờ",
  "sentence": "Drink water to recover quickly from jet lag.",
  "translation": "Uống nhiều nước để nhanh hết lệch múi giờ."
}, {
  "id": "travel_21",
  "deck": "travel",
  "pos": "n",
  "word": "currency",
  "ipa": "/ˈkɜːrənsi/",
  "meaning": "tiền tệ",
  "sentence": "Exchange currency before leaving the airport.",
  "translation": "Đổi tiền tệ trước khi rời sân bay."
}, {
  "id": "travel_22",
  "deck": "travel",
  "pos": "n",
  "word": "rental car",
  "ipa": "/ˈrentəl kɑːr/",
  "meaning": "xe thuê tự lái",
  "sentence": "Pick up the rental car outside Terminal B.",
  "translation": "Nhận xe thuê bên ngoài Nhà ga B."
}, {
  "id": "travel_23",
  "deck": "travel",
  "pos": "n",
  "word": "excursion",
  "ipa": "/ɪkˈskɜːrʒən/",
  "meaning": "chuyến tham quan ngắn",
  "sentence": "We joined a half-day boat excursion.",
  "translation": "Chúng tôi tham gia chuyến đi thuyền nửa ngày."
}, {
  "id": "travel_24",
  "deck": "travel",
  "pos": "n",
  "word": "tour guide",
  "ipa": "/tʊr ɡaɪd/",
  "meaning": "hướng dẫn viên du lịch",
  "sentence": "Our tour guide spoke fluent English.",
  "translation": "Hướng dẫn viên của chúng tôi nói tiếng Anh lưu loát."
}, {
  "id": "travel_25",
  "deck": "travel",
  "pos": "n",
  "word": "souvenir",
  "ipa": "/ˌsuːvəˈnɪr/",
  "meaning": "quà lưu niệm",
  "sentence": "She bought local crafts as souvenirs.",
  "translation": "Cô ấy mua đồ thủ công địa phương làm quà lưu niệm."
}, {
  "id": "travel_26",
  "deck": "travel",
  "pos": "n",
  "word": "scenery",
  "ipa": "/ˈsiːnəri/",
  "meaning": "phong cảnh",
  "sentence": "Enjoy the mountain scenery from the train.",
  "translation": "Ngắm nhìn phong cảnh núi non từ trên tàu."
}, {
  "id": "travel_27",
  "deck": "travel",
  "pos": "v",
  "word": "book",
  "ipa": "/bʊk/",
  "meaning": "đặt vé, đặt phòng",
  "sentence": "Book early to get the best hotel rates.",
  "translation": "Đặt sớm để có giá khách sạn tốt nhất."
}, {
  "id": "travel_28",
  "deck": "travel",
  "pos": "n",
  "word": "embassy",
  "ipa": "/ˈembəsi/",
  "meaning": "đại sứ quán",
  "sentence": "Contact the embassy if you lose your passport.",
  "translation": "Liên hệ đại sứ quán nếu bạn làm mất hộ chiếu."
}, {
  "id": "travel_29",
  "deck": "travel",
  "pos": "n",
  "word": "business trip",
  "ipa": "/ˈbɪznəs trɪp/",
  "meaning": "chuyến công tác",
  "sentence": "She is away on a business trip to Seoul.",
  "translation": "Cô ấy đang đi công tác ở Seoul."
}, {
  "id": "travel_30",
  "deck": "travel",
  "pos": "n",
  "word": "mileage",
  "ipa": "/ˈmaɪlɪdʒ/",
  "meaning": "số dặm bay tích lũy",
  "sentence": "Earn frequent-flyer mileage on every trip.",
  "translation": "Tích lũy dặm bay khách hàng thân thiết mỗi chuyến."
},
// Nhà hàng & khách sạn (25 từ)
{
  "id": "hospitality_1",
  "deck": "hospitality",
  "pos": "n",
  "word": "menu",
  "ipa": "/ˈmenjuː/",
  "meaning": "thực đơn",
  "sentence": "May we see the dessert menu, please?",
  "translation": "Cho chúng tôi xem thực đơn tráng miệng nhé?"
}, {
  "id": "hospitality_2",
  "deck": "hospitality",
  "pos": "n",
  "word": "reservation",
  "ipa": "/ˌrezərˈveɪʃən/",
  "meaning": "đặt bàn / đặt phòng",
  "sentence": "I made a dinner reservation for 7 PM.",
  "translation": "Tôi đã đặt bàn ăn tối lúc 7 giờ."
}, {
  "id": "hospitality_3",
  "deck": "hospitality",
  "pos": "adj",
  "word": "complimentary",
  "ipa": "/ˌkɑːmplɪˈmentri/",
  "meaning": "miễn phí (tặng kèm)",
  "sentence": "Guests enjoy complimentary breakfast daily.",
  "translation": "Khách được phục vụ bữa sáng miễn phí hằng ngày."
}, {
  "id": "hospitality_4",
  "deck": "hospitality",
  "pos": "n/v",
  "word": "tip",
  "ipa": "/tɪp/",
  "meaning": "tiền boa / boa thêm",
  "sentence": "We left a generous tip for the friendly waiter.",
  "translation": "Chúng tôi để lại tiền boa hậu hĩnh cho phục vụ."
}, {
  "id": "hospitality_5",
  "deck": "hospitality",
  "pos": "n",
  "word": "appetizer",
  "ipa": "/ˈæpɪtaɪzər/",
  "meaning": "món khai vị",
  "sentence": "Let us order spring rolls as an appetizer.",
  "translation": "Hãy gọi chả giò làm món khai vị nhé."
}, {
  "id": "hospitality_6",
  "deck": "hospitality",
  "pos": "n",
  "word": "main course",
  "ipa": "/meɪn kɔːrs/",
  "meaning": "món chính",
  "sentence": "Grilled salmon is my favorite main course.",
  "translation": "Cá hồi nướng là món chính yêu thích của tôi."
}, {
  "id": "hospitality_7",
  "deck": "hospitality",
  "pos": "n",
  "word": "dessert",
  "ipa": "/dɪˈzɜːrt/",
  "meaning": "món tráng miệng",
  "sentence": "Would you like coffee or cake for dessert?",
  "translation": "Bạn muốn dùng cà phê hay bánh cho món tráng miệng?"
}, {
  "id": "hospitality_8",
  "deck": "hospitality",
  "pos": "n",
  "word": "beverage",
  "ipa": "/ˈbevərɪdʒ/",
  "meaning": "đồ uống",
  "sentence": "Cold beverages are served at the poolside bar.",
  "translation": "Đồ uống lạnh được phục vụ tại quầy bar hồ bơi."
}, {
  "id": "hospitality_9",
  "deck": "hospitality",
  "pos": "n",
  "word": "waiter",
  "ipa": "/ˈweɪtər/",
  "meaning": "nhân viên phục vụ bàn",
  "sentence": "The waiter brought fresh water right away.",
  "translation": "Nhân viên phục vụ mang nước lọc ra ngay."
}, {
  "id": "hospitality_10",
  "deck": "hospitality",
  "pos": "n",
  "word": "chef",
  "ipa": "/ʃef/",
  "meaning": "đầu bếp trưởng",
  "sentence": "The head chef creates a new special daily.",
  "translation": "Bếp trưởng sáng tạo món đặc biệt mới mỗi ngày."
}, {
  "id": "hospitality_11",
  "deck": "hospitality",
  "pos": "n",
  "word": "bill",
  "ipa": "/bɪl/",
  "meaning": "hóa đơn tính tiền",
  "sentence": "Excuse me, could we have the bill, please?",
  "translation": "Xin lỗi, cho chúng tôi xin hóa đơn tính tiền ạ?"
}, {
  "id": "hospitality_12",
  "deck": "hospitality",
  "pos": "n",
  "word": "concierge",
  "ipa": "/ˌkɑːnsiˈerʒ/",
  "meaning": "nhân viên hỗ trợ khách sạn",
  "sentence": "Ask the concierge to book theatre tickets.",
  "translation": "Nhờ nhân viên hỗ trợ đặt vé xem kịch."
}, {
  "id": "hospitality_13",
  "deck": "hospitality",
  "pos": "n",
  "word": "lobby",
  "ipa": "/ˈlɑːbi/",
  "meaning": "sảnh khách sạn",
  "sentence": "Meet me in the hotel lobby at 8 AM.",
  "translation": "Gặp tôi ở sảnh khách sạn lúc 8 giờ sáng."
}, {
  "id": "hospitality_14",
  "deck": "hospitality",
  "pos": "n",
  "word": "housekeeping",
  "ipa": "/ˈhaʊskiːpɪŋ/",
  "meaning": "bộ phận buồng phòng",
  "sentence": "Call housekeeping for extra fresh towels.",
  "translation": "Gọi buồng phòng để xin thêm khăn sạch."
}, {
  "id": "hospitality_15",
  "deck": "hospitality",
  "pos": "n",
  "word": "suite",
  "ipa": "/swiːt/",
  "meaning": "phòng hạng sang",
  "sentence": "The VIP guests stayed in the ocean-view suite.",
  "translation": "Khách VIP ở trong phòng hạng sang hướng biển."
}, {
  "id": "hospitality_16",
  "deck": "hospitality",
  "pos": "n",
  "word": "vacancy",
  "ipa": "/ˈveɪkənsi/",
  "meaning": "phòng trống",
  "sentence": "Do you have any vacancies for tonight?",
  "translation": "Tối nay khách sạn còn phòng trống nào không?"
}, {
  "id": "hospitality_17",
  "deck": "hospitality",
  "pos": "phr",
  "word": "check-in",
  "ipa": "/ˈtʃek ɪn/",
  "meaning": "nhận phòng",
  "sentence": "Check-in time begins at 2:00 PM.",
  "translation": "Giờ nhận phòng bắt đầu từ 2 giờ chiều."
}, {
  "id": "hospitality_18",
  "deck": "hospitality",
  "pos": "phr",
  "word": "check-out",
  "ipa": "/ˈtʃek aʊt/",
  "meaning": "trả phòng",
  "sentence": "Late check-out is available until 1 PM.",
  "translation": "Trả phòng muộn được hỗ trợ tới 1 giờ chiều."
}, {
  "id": "hospitality_19",
  "deck": "hospitality",
  "pos": "n",
  "word": "buffet",
  "ipa": "/bəˈfeɪ/",
  "meaning": "tiệc tự chọn (buffet)",
  "sentence": "The morning buffet offers Asian and Western food.",
  "translation": "Buffet sáng phục vụ món Á và món Âu."
}, {
  "id": "hospitality_20",
  "deck": "hospitality",
  "pos": "adj",
  "word": "vegetarian",
  "ipa": "/ˌvedʒəˈteriən/",
  "meaning": "chay (dành cho người ăn chay)",
  "sentence": "Do you have vegetarian options on the menu?",
  "translation": "Thực đơn có món chay không ạ?"
}, {
  "id": "hospitality_21",
  "deck": "hospitality",
  "pos": "n",
  "word": "allergy",
  "ipa": "/ˈælərdʒi/",
  "meaning": "dị ứng thực phẩm",
  "sentence": "Tell the server if you have a nut allergy.",
  "translation": "Báo cho phục vụ nếu bạn bị dị ứng các loại hạt."
}, {
  "id": "hospitality_22",
  "deck": "hospitality",
  "pos": "n",
  "word": "room service",
  "ipa": "/ruːm ˈsɜːrvɪs/",
  "meaning": "dịch vụ phục vụ tại phòng",
  "sentence": "We ordered room service late at night.",
  "translation": "Chúng tôi gọi đồ ăn tận phòng vào đêm muộn."
}, {
  "id": "hospitality_23",
  "deck": "hospitality",
  "pos": "n",
  "word": "hospitality",
  "ipa": "/ˌhɑːspɪˈtæləti/",
  "meaning": "lòng hiếu khách, ngành dịch vụ",
  "sentence": "The staff are famous for warm hospitality.",
  "translation": "Nhân viên nổi tiếng vì sự hiếu khách nồng hậu."
}, {
  "id": "hospitality_24",
  "deck": "hospitality",
  "pos": "n",
  "word": "utensils",
  "ipa": "/juːˈtensəlz/",
  "meaning": "dụng cụ ăn uống",
  "sentence": "Place clean forks and spoons with the utensils.",
  "translation": "Đặt nĩa và thìa sạch cùng bộ dụng cụ ăn."
}, {
  "id": "hospitality_25",
  "deck": "hospitality",
  "pos": "n",
  "word": "napkin",
  "ipa": "/ˈnæpkɪn/",
  "meaning": "khăn ăn",
  "sentence": "Put a folded napkin beside each plate.",
  "translation": "Đặt một chiếc khăn ăn gấp gọn cạnh mỗi đĩa."
},
// Bất động sản & cho thuê (25 từ)
{
  "id": "realestate_1",
  "deck": "realestate",
  "pos": "n/v",
  "word": "lease",
  "ipa": "/liːs/",
  "meaning": "hợp đồng thuê / cho thuê",
  "sentence": "We signed a two-year office lease.",
  "translation": "Chúng tôi đã ký hợp đồng thuê văn phòng 2 năm."
}, {
  "id": "realestate_2",
  "deck": "realestate",
  "pos": "n",
  "word": "tenant",
  "ipa": "/ˈtenənt/",
  "meaning": "người thuê nhà",
  "sentence": "Tenants must pay rent by the fifth of the month.",
  "translation": "Người thuê nhà phải trả tiền thuê trước ngày 5 hằng tháng."
}, {
  "id": "realestate_3",
  "deck": "realestate",
  "pos": "n",
  "word": "landlord",
  "ipa": "/ˈlændlɔːrd/",
  "meaning": "chủ nhà, chủ đất",
  "sentence": "The landlord agreed to repaint the living room.",
  "translation": "Chủ nhà đồng ý sơn lại phòng khách."
}, {
  "id": "realestate_4",
  "deck": "realestate",
  "pos": "n",
  "word": "property",
  "ipa": "/ˈprɑːpərti/",
  "meaning": "bất động sản, tài sản",
  "sentence": "Commercial property prices rose this year.",
  "translation": "Giá bất động sản thương mại đã tăng năm nay."
}, {
  "id": "realestate_5",
  "deck": "realestate",
  "pos": "v",
  "word": "renovate",
  "ipa": "/ˈrenəveɪt/",
  "meaning": "cải tạo, tu sửa",
  "sentence": "They plan to renovate the old storefront.",
  "translation": "Họ dự định cải tạo mặt tiền cửa hàng cũ."
}, {
  "id": "realestate_6",
  "deck": "realestate",
  "pos": "n",
  "word": "rent",
  "ipa": "/rent/",
  "meaning": "tiền thuê nhà",
  "sentence": "Monthly rent includes water and parking.",
  "translation": "Tiền thuê hằng tháng đã gồm tiền nước và gửi xe."
}, {
  "id": "realestate_7",
  "deck": "realestate",
  "pos": "n",
  "word": "security deposit",
  "ipa": "/sɪˈkjʊrəti dɪˈpɑːzɪt/",
  "meaning": "tiền đặt cọc thuê nhà",
  "sentence": "The security deposit equals one month’s rent.",
  "translation": "Tiền đặt cọc bằng một tháng tiền thuê."
}, {
  "id": "realestate_8",
  "deck": "realestate",
  "pos": "n",
  "word": "utilities",
  "ipa": "/juːˈtɪlətiz/",
  "meaning": "tiền điện nước, tiện ích",
  "sentence": "Tenants pay for electricity and other utilities.",
  "translation": "Người thuê tự trả tiền điện và các tiện ích khác."
}, {
  "id": "realestate_9",
  "deck": "realestate",
  "pos": "n",
  "word": "mortgage",
  "ipa": "/ˈmɔːrɡɪdʒ/",
  "meaning": "khoản vay mua nhà",
  "sentence": "They took out a 20-year mortgage.",
  "translation": "Họ vay thế chấp mua nhà kỳ hạn 20 năm."
}, {
  "id": "realestate_10",
  "deck": "realestate",
  "pos": "n",
  "word": "real estate agent",
  "ipa": "/rɪəl ɪˈsteɪt ˈeɪdʒənt/",
  "meaning": "môi giới bất động sản",
  "sentence": "The real estate agent showed us three apartments.",
  "translation": "Nhân viên môi giới dẫn chúng tôi xem 3 căn hộ."
}, {
  "id": "realestate_11",
  "deck": "realestate",
  "pos": "n",
  "word": "apartment",
  "ipa": "/əˈpɑːrtmənt/",
  "meaning": "căn hộ chung cư",
  "sentence": "We rented a sunny two-bedroom apartment.",
  "translation": "Chúng tôi thuê một căn hộ 2 phòng ngủ đầy nắng."
}, {
  "id": "realestate_12",
  "deck": "realestate",
  "pos": "adj",
  "word": "furnished",
  "ipa": "/ˈfɜːrnɪʃt/",
  "meaning": "đã có sẵn nội thất",
  "sentence": "Is the studio apartment fully furnished?",
  "translation": "Căn hộ studio đã có đầy đủ nội thất chưa?"
}, {
  "id": "realestate_13",
  "deck": "realestate",
  "pos": "n",
  "word": "maintenance",
  "ipa": "/ˈmeɪntənəns/",
  "meaning": "bảo trì",
  "sentence": "Call maintenance to fix the leaking pipe.",
  "translation": "Gọi bộ phận bảo trì đến sửa ống nước bị rò."
}, {
  "id": "realestate_14",
  "deck": "realestate",
  "pos": "n",
  "word": "inspection",
  "ipa": "/ɪnˈspekʃən/",
  "meaning": "kiểm tra hiện trạng",
  "sentence": "Schedule a home inspection before buying.",
  "translation": "Đặt lịch kiểm tra hiện trạng nhà trước khi mua."
}, {
  "id": "realestate_15",
  "deck": "realestate",
  "pos": "n",
  "word": "premises",
  "ipa": "/ˈpremɪsɪz/",
  "meaning": "khuôn viên, mặt bằng",
  "sentence": "Smoking is prohibited on the premises.",
  "translation": "Cấm hút thuốc trong khuôn viên tòa nhà."
}, {
  "id": "realestate_16",
  "deck": "realestate",
  "pos": "n",
  "word": "sublease",
  "ipa": "/ˈsʌbliːs/",
  "meaning": "cho thuê lại",
  "sentence": "Ask the landlord before you sublease a room.",
  "translation": "Hỏi chủ nhà trước khi bạn cho thuê lại phòng."
}, {
  "id": "realestate_17",
  "deck": "realestate",
  "pos": "n",
  "word": "square footage",
  "ipa": "/skwer ˈfʊtɪdʒ/",
  "meaning": "diện tích (theo foot vuông)",
  "sentence": "Check the total square footage of the office.",
  "translation": "Kiểm tra tổng diện tích của văn phòng."
}, {
  "id": "realestate_18",
  "deck": "realestate",
  "pos": "n",
  "word": "neighborhood",
  "ipa": "/ˈneɪbərhʊd/",
  "meaning": "khu dân cư, hàng xóm",
  "sentence": "The house is in a quiet neighborhood.",
  "translation": "Ngôi nhà nằm trong một khu dân cư yên tĩnh."
}, {
  "id": "realestate_19",
  "deck": "realestate",
  "pos": "n",
  "word": "zoning",
  "ipa": "/ˈzoʊnɪŋ/",
  "meaning": "quy hoạch phân khu",
  "sentence": "Check city zoning laws before opening a shop.",
  "translation": "Kiểm tra luật quy hoạch thành phố trước khi mở tiệm."
}, {
  "id": "realestate_20",
  "deck": "realestate",
  "pos": "n",
  "word": "appraisal",
  "ipa": "/əˈpreɪzəl/",
  "meaning": "định giá tài sản",
  "sentence": "The bank ordered an appraisal of the building.",
  "translation": "Ngân hàng yêu cầu định giá tòa nhà."
}, {
  "id": "realestate_21",
  "deck": "realestate",
  "pos": "n",
  "word": "eviction",
  "ipa": "/ɪˈvɪkʃən/",
  "meaning": "sự trục xuất người thuê",
  "sentence": "Unpaid rent can lead to eviction.",
  "translation": "Không trả tiền thuê có thể dẫn đến bị đuổi khỏi nhà."
}, {
  "id": "realestate_22",
  "deck": "realestate",
  "pos": "n",
  "word": "deed",
  "ipa": "/diːd/",
  "meaning": "chứng thư sở hữu (sổ đỏ)",
  "sentence": "Keep the property deed in a bank safe.",
  "translation": "Giữ giấy tờ sở hữu nhà đất trong két ngân hàng."
}, {
  "id": "realestate_23",
  "deck": "realestate",
  "pos": "adj",
  "word": "vacant",
  "ipa": "/ˈveɪkənt/",
  "meaning": "đang bỏ trống",
  "sentence": "Two retail units on the ground floor are vacant.",
  "translation": "Hai mặt bằng bán lẻ ở tầng trệt đang trống."
}, {
  "id": "realestate_24",
  "deck": "realestate",
  "pos": "n",
  "word": "facility",
  "ipa": "/fəˈsɪləti/",
  "meaning": "cơ sở vật chất, tiện nghi",
  "sentence": "The building offers modern gym facilities.",
  "translation": "Tòa nhà cung cấp tiện nghi phòng gym hiện đại."
}, {
  "id": "realestate_25",
  "deck": "realestate",
  "pos": "n",
  "word": "relocate",
  "ipa": "/ˌriːˈloʊkeɪt/",
  "meaning": "chuyển địa điểm",
  "sentence": "Our headquarters will relocate next spring.",
  "translation": "Trụ sở chính của chúng tôi sẽ chuyển địa điểm vào mùa xuân tới."
},
// Sản xuất & nhà máy (30 từ)
{
  "id": "manufacturing_1",
  "deck": "manufacturing",
  "pos": "n",
  "word": "assembly line",
  "ipa": "/əˈsembli laɪn/",
  "meaning": "dây chuyền lắp ráp",
  "sentence": "Robots speed up work on the assembly line.",
  "translation": "Robot đẩy nhanh công việc trên dây chuyền lắp ráp."
}, {
  "id": "manufacturing_2",
  "deck": "manufacturing",
  "pos": "n",
  "word": "machinery",
  "ipa": "/məˈʃiːnəri/",
  "meaning": "máy móc thiết bị",
  "sentence": "Inspect heavy machinery before every shift.",
  "translation": "Kiểm tra máy móc nặng trước mỗi ca làm."
}, {
  "id": "manufacturing_3",
  "deck": "manufacturing",
  "pos": "n",
  "word": "inspection",
  "ipa": "/ɪnˈspekʃən/",
  "meaning": "sự kiểm tra, thanh tra",
  "sentence": "Every batch passes a strict quality inspection.",
  "translation": "Mỗi lô hàng đều qua khâu kiểm tra chất lượng nghiêm ngặt."
}, {
  "id": "manufacturing_4",
  "deck": "manufacturing",
  "pos": "n",
  "word": "defect",
  "ipa": "/ˈdiːfekt/",
  "meaning": "lỗi sản phẩm, khuyết tật",
  "sentence": "Return any unit showing a manufacturing defect.",
  "translation": "Trả lại bất kỳ sản phẩm nào có lỗi sản xuất."
}, {
  "id": "manufacturing_5",
  "deck": "manufacturing",
  "pos": "n",
  "word": "factory",
  "ipa": "/ˈfæktəri/",
  "meaning": "nhà máy",
  "sentence": "The factory operates twenty-four hours a day.",
  "translation": "Nhà máy vận hành 24 giờ mỗi ngày."
}, {
  "id": "manufacturing_6",
  "deck": "manufacturing",
  "pos": "n",
  "word": "output",
  "ipa": "/ˈaʊtpʊt/",
  "meaning": "sản lượng đầu ra",
  "sentence": "Daily output rose by 12 percent this month.",
  "translation": "Sản lượng hằng ngày tăng 12% trong tháng này."
}, {
  "id": "manufacturing_7",
  "deck": "manufacturing",
  "pos": "n",
  "word": "raw material",
  "ipa": "/rɔː məˈtɪriəl/",
  "meaning": "nguyên liệu thô",
  "sentence": "Store raw materials in a dry area.",
  "translation": "Bảo quản nguyên liệu thô ở khu vực khô ráo."
}, {
  "id": "manufacturing_8",
  "deck": "manufacturing",
  "pos": "n",
  "word": "quality control",
  "ipa": "/ˈkwɑːləti kənˈtroʊl/",
  "meaning": "kiểm soát chất lượng",
  "sentence": "Quality control rejects damaged parts.",
  "translation": "Bộ phận kiểm soát chất lượng loại bỏ linh kiện hỏng."
}, {
  "id": "manufacturing_9",
  "deck": "manufacturing",
  "pos": "v",
  "word": "manufacture",
  "ipa": "/ˌmænjuˈfæktʃər/",
  "meaning": "sản xuất, chế tạo",
  "sentence": "This plant manufactures electric motors.",
  "translation": "Nhà máy này sản xuất động cơ điện."
}, {
  "id": "manufacturing_10",
  "deck": "manufacturing",
  "pos": "v",
  "word": "assemble",
  "ipa": "/əˈsembəl/",
  "meaning": "lắp ráp",
  "sentence": "Technicians assemble the parts with precision.",
  "translation": "Kỹ thuật viên lắp ráp các bộ phận một cách chính xác."
}, {
  "id": "manufacturing_11",
  "deck": "manufacturing",
  "pos": "v",
  "word": "operate",
  "ipa": "/ˈɑːpəreɪt/",
  "meaning": "vận hành",
  "sentence": "Only trained staff may operate this press.",
  "translation": "Chỉ nhân viên đã đào tạo mới được vận hành máy ép này."
}, {
  "id": "manufacturing_12",
  "deck": "manufacturing",
  "pos": "n",
  "word": "shift",
  "ipa": "/ʃɪft/",
  "meaning": "ca làm việc",
  "sentence": "The night shift begins at 10:00 PM.",
  "translation": "Ca đêm bắt đầu lúc 10 giờ tối."
}, {
  "id": "manufacturing_13",
  "deck": "manufacturing",
  "pos": "n",
  "word": "component",
  "ipa": "/kəmˈpoʊnənt/",
  "meaning": "linh kiện, thành phần",
  "sentence": "Each electronic component is tested individually.",
  "translation": "Mỗi linh kiện điện tử được kiểm tra riêng lẻ."
}, {
  "id": "manufacturing_14",
  "deck": "manufacturing",
  "pos": "n",
  "word": "prototype",
  "ipa": "/ˈproʊtətaɪp/",
  "meaning": "mẫu thử nghiệm",
  "sentence": "Engineers built a working prototype in two weeks.",
  "translation": "Các kỹ sư đã tạo mẫu thử nghiệm hoạt động trong 2 tuần."
}, {
  "id": "manufacturing_15",
  "deck": "manufacturing",
  "pos": "v",
  "word": "automate",
  "ipa": "/ˈɔːtəmeɪt/",
  "meaning": "tự động hóa",
  "sentence": "We automated the packaging process.",
  "translation": "Chúng tôi đã tự động hóa quy trình đóng gói."
}, {
  "id": "manufacturing_16",
  "deck": "manufacturing",
  "pos": "n",
  "word": "plant",
  "ipa": "/plænt/",
  "meaning": "nhà máy, xí nghiệp",
  "sentence": "The new manufacturing plant opens in July.",
  "translation": "Nhà máy sản xuất mới khai trương vào tháng 7."
}, {
  "id": "manufacturing_17",
  "deck": "manufacturing",
  "pos": "n",
  "word": "supervisor",
  "ipa": "/ˈsuːpərvaɪzər/",
  "meaning": "đốc công, giám sát xưởng",
  "sentence": "Report machine noise to the floor supervisor.",
  "translation": "Báo tiếng ồn máy móc cho giám sát xưởng."
}, {
  "id": "manufacturing_18",
  "deck": "manufacturing",
  "pos": "v",
  "word": "calibrate",
  "ipa": "/ˈkælɪbreɪt/",
  "meaning": "hiệu chuẩn (máy đo)",
  "sentence": "Calibrate the sensors every Monday morning.",
  "translation": "Hiệu chuẩn các cảm biến vào mỗi sáng thứ Hai."
}, {
  "id": "manufacturing_19",
  "deck": "manufacturing",
  "pos": "n",
  "word": "conveyor belt",
  "ipa": "/kənˈveɪər belt/",
  "meaning": "băng chuyền",
  "sentence": "Bottles move smoothly along the conveyor belt.",
  "translation": "Chai lọ di chuyển trơn tru dọc theo băng chuyền."
}, {
  "id": "manufacturing_20",
  "deck": "manufacturing",
  "pos": "n",
  "word": "batch",
  "ipa": "/bætʃ/",
  "meaning": "mẻ hàng, lô sản xuất",
  "sentence": "Check the expiry date on this batch.",
  "translation": "Kiểm tra hạn sử dụng trên lô hàng này."
}, {
  "id": "manufacturing_21",
  "deck": "manufacturing",
  "pos": "adj",
  "word": "durable",
  "ipa": "/ˈdʊrəbəl/",
  "meaning": "bền bỉ",
  "sentence": "Steel frames make the tool more durable.",
  "translation": "Khung thép giúp dụng cụ bền bỉ hơn."
}, {
  "id": "manufacturing_22",
  "deck": "manufacturing",
  "pos": "v",
  "word": "overhaul",
  "ipa": "/ˈoʊvərhɔːl/",
  "meaning": "đại tu, bảo dưỡng lớn",
  "sentence": "We overhaul the main generator once a year.",
  "translation": "Chúng tôi đại tu máy phát điện chính mỗi năm một lần."
}, {
  "id": "manufacturing_23",
  "deck": "manufacturing",
  "pos": "n",
  "word": "downtime",
  "ipa": "/ˈdaʊntaɪm/",
  "meaning": "thời gian ngừng máy",
  "sentence": "Preventive care reduces costly downtime.",
  "translation": "Bảo dưỡng phòng ngừa giúp giảm thời gian ngừng máy."
}, {
  "id": "manufacturing_24",
  "deck": "manufacturing",
  "pos": "n",
  "word": "spare part",
  "ipa": "/sper pɑːrt/",
  "meaning": "phụ tùng thay thế",
  "sentence": "Keep essential spare parts in stock.",
  "translation": "Luôn dự trữ các phụ tùng thay thế thiết yếu."
}, {
  "id": "manufacturing_25",
  "deck": "manufacturing",
  "pos": "n",
  "word": "workshop",
  "ipa": "/ˈwɜːrkʃɑːp/",
  "meaning": "xưởng sản xuất",
  "sentence": "Safety goggles are mandatory in the workshop.",
  "translation": "Kính bảo hộ là bắt buộc trong xưởng."
}, {
  "id": "manufacturing_26",
  "deck": "manufacturing",
  "pos": "n",
  "word": "specification",
  "ipa": "/ˌspesɪfɪˈkeɪʃən/",
  "meaning": "thông số kỹ thuật",
  "sentence": "Verify every part meets technical specifications.",
  "translation": "Xác minh từng chi tiết đạt đúng thông số kỹ thuật."
}, {
  "id": "manufacturing_27",
  "deck": "manufacturing",
  "pos": "n",
  "word": "capacity",
  "ipa": "/kəˈpæsəti/",
  "meaning": "công suất, sức chứa",
  "sentence": "The plant is running at full capacity.",
  "translation": "Nhà máy đang chạy hết công suất."
}, {
  "id": "manufacturing_28",
  "deck": "manufacturing",
  "pos": "n",
  "word": "efficiency",
  "ipa": "/ɪˈfɪʃənsi/",
  "meaning": "hiệu suất",
  "sentence": "New software boosted production efficiency.",
  "translation": "Phần mềm mới đã tăng hiệu suất sản xuất."
}, {
  "id": "manufacturing_29",
  "deck": "manufacturing",
  "pos": "v",
  "word": "discard",
  "ipa": "/dɪˈskɑːrd/",
  "meaning": "loại bỏ, vứt bỏ",
  "sentence": "Discard any cracked plastic containers.",
  "translation": "Loại bỏ mọi hộp nhựa bị nứt."
}, {
  "id": "manufacturing_30",
  "deck": "manufacturing",
  "pos": "n",
  "word": "blueprint",
  "ipa": "/ˈbluːprɪnt/",
  "meaning": "bản vẽ thiết kế",
  "sentence": "Engineers reviewed the machine blueprint.",
  "translation": "Các kỹ sư đã xem xét bản vẽ thiết kế máy."
},
// Công nghệ & máy tính (25 từ)
{
  "id": "tech_1",
  "deck": "tech",
  "pos": "n",
  "word": "software",
  "ipa": "/ˈsɔːftwer/",
  "meaning": "phần mềm",
  "sentence": "Update the accounting software regularly.",
  "translation": "Cập nhật phần mềm kế toán thường xuyên."
}, {
  "id": "tech_2",
  "deck": "tech",
  "pos": "v/n",
  "word": "upgrade",
  "ipa": "/ˈʌpɡreɪd/",
  "meaning": "nâng cấp",
  "sentence": "It is time to upgrade our server hardware.",
  "translation": "Đã đến lúc nâng cấp phần cứng máy chủ."
}, {
  "id": "tech_3",
  "deck": "tech",
  "pos": "v",
  "word": "install",
  "ipa": "/ɪnˈstɔːl/",
  "meaning": "cài đặt",
  "sentence": "Install the latest security patch tonight.",
  "translation": "Cài đặt bản vá bảo mật mới nhất tối nay."
}, {
  "id": "tech_4",
  "deck": "tech",
  "pos": "n",
  "word": "network",
  "ipa": "/ˈnetwɜːrk/",
  "meaning": "mạng lưới, hệ thống mạng",
  "sentence": "The office Wi-Fi network is fast and stable.",
  "translation": "Mạng Wi-Fi văn phòng nhanh và ổn định."
}, {
  "id": "tech_5",
  "deck": "tech",
  "pos": "n/v",
  "word": "backup",
  "ipa": "/ˈbækʌp/",
  "meaning": "sao lưu dữ liệu",
  "sentence": "Run a cloud backup every evening.",
  "translation": "Chạy sao lưu đám mây vào mỗi buổi tối."
}, {
  "id": "tech_6",
  "deck": "tech",
  "pos": "n",
  "word": "hardware",
  "ipa": "/ˈhɑːrdwer/",
  "meaning": "phần cứng",
  "sentence": "IT replaces outdated hardware every four years.",
  "translation": "Bộ phận IT thay phần cứng lỗi thời mỗi 4 năm."
}, {
  "id": "tech_7",
  "deck": "tech",
  "pos": "n",
  "word": "database",
  "ipa": "/ˈdeɪtəbeɪs/",
  "meaning": "cơ sở dữ liệu",
  "sentence": "All customer records are saved in the database.",
  "translation": "Mọi hồ sơ khách hàng được lưu trong cơ sở dữ liệu."
}, {
  "id": "tech_8",
  "deck": "tech",
  "pos": "n",
  "word": "password",
  "ipa": "/ˈpæswɜːrd/",
  "meaning": "mật khẩu",
  "sentence": "Use a strong password with letters and numbers.",
  "translation": "Dùng mật khẩu mạnh gồm cả chữ và số."
}, {
  "id": "tech_9",
  "deck": "tech",
  "pos": "n",
  "word": "server",
  "ipa": "/ˈsɜːrvər/",
  "meaning": "máy chủ",
  "sentence": "The web server will undergo maintenance at 2 AM.",
  "translation": "Máy chủ web sẽ bảo trì lúc 2 giờ sáng."
}, {
  "id": "tech_10",
  "deck": "tech",
  "pos": "n",
  "word": "cloud",
  "ipa": "/klaʊd/",
  "meaning": "điện toán đám mây",
  "sentence": "Share project files easily via the cloud.",
  "translation": "Chia sẻ tệp dự án dễ dàng qua đám mây."
}, {
  "id": "tech_11",
  "deck": "tech",
  "pos": "v",
  "word": "download",
  "ipa": "/ˈdaʊnloʊd/",
  "meaning": "tải xuống",
  "sentence": "Download the PDF manual from our site.",
  "translation": "Tải xuống tài liệu PDF từ trang web của chúng tôi."
}, {
  "id": "tech_12",
  "deck": "tech",
  "pos": "v",
  "word": "upload",
  "ipa": "/ˈʌploʊd/",
  "meaning": "tải lên",
  "sentence": "Upload the presentation slides before noon.",
  "translation": "Tải lên slide thuyết trình trước buổi trưa."
}, {
  "id": "tech_13",
  "deck": "tech",
  "pos": "n",
  "word": "glitch",
  "ipa": "/ɡlɪtʃ/",
  "meaning": "lỗi kỹ thuật nhỏ",
  "sentence": "A minor software glitch delayed checkout.",
  "translation": "Một lỗi phần mềm nhỏ làm chậm khâu thanh toán."
}, {
  "id": "tech_14",
  "deck": "tech",
  "pos": "n",
  "word": "cybersecurity",
  "ipa": "/ˌsaɪbərsɪˈkjʊrəti/",
  "meaning": "an ninh mạng",
  "sentence": "Cybersecurity training protects company data.",
  "translation": "Đào tạo an ninh mạng giúp bảo vệ dữ liệu công ty."
}, {
  "id": "tech_15",
  "deck": "tech",
  "pos": "n",
  "word": "firewall",
  "ipa": "/ˈfaɪərwɔːl/",
  "meaning": "tường lửa",
  "sentence": "The firewall blocks suspicious traffic.",
  "translation": "Tường lửa chặn lưu lượng đáng ngờ."
}, {
  "id": "tech_16",
  "deck": "tech",
  "pos": "n",
  "word": "browser",
  "ipa": "/ˈbraʊzər/",
  "meaning": "trình duyệt web",
  "sentence": "Refresh your browser to see the latest page.",
  "translation": "Làm mới trình duyệt để xem trang mới nhất."
}, {
  "id": "tech_17",
  "deck": "tech",
  "pos": "n",
  "word": "device",
  "ipa": "/dɪˈvaɪs/",
  "meaning": "thiết bị",
  "sentence": "This app syncs across every mobile device.",
  "translation": "Ứng dụng này đồng bộ trên mọi thiết bị di động."
}, {
  "id": "tech_18",
  "deck": "tech",
  "pos": "adj",
  "word": "wireless",
  "ipa": "/ˈwaɪərləs/",
  "meaning": "không dây",
  "sentence": "Connect the wireless keyboard via Bluetooth.",
  "translation": "Kết nối bàn phím không dây qua Bluetooth."
}, {
  "id": "tech_19",
  "deck": "tech",
  "pos": "n",
  "word": "bandwidth",
  "ipa": "/ˈbændwɪdθ/",
  "meaning": "băng thông",
  "sentence": "Video calls require reliable bandwidth.",
  "translation": "Cuộc gọi video cần băng thông ổn định."
}, {
  "id": "tech_20",
  "deck": "tech",
  "pos": "v",
  "word": "troubleshoot",
  "ipa": "/ˈtrʌbəlʃuːt/",
  "meaning": "khắc phục sự cố",
  "sentence": "The help desk helped troubleshoot the error.",
  "translation": "Bộ phận hỗ trợ đã giúp khắc phục lỗi."
}, {
  "id": "tech_21",
  "deck": "tech",
  "pos": "n",
  "word": "interface",
  "ipa": "/ˈɪntərfeɪs/",
  "meaning": "giao diện",
  "sentence": "The new user interface is clean and intuitive.",
  "translation": "Giao diện người dùng mới gọn gàng và trực quan."
}, {
  "id": "tech_22",
  "deck": "tech",
  "pos": "v",
  "word": "encrypt",
  "ipa": "/ɪnˈkrɪpt/",
  "meaning": "mã hóa",
  "sentence": "Encrypt sensitive files before emailing them.",
  "translation": "Mã hóa các tệp nhạy cảm trước khi gửi email."
}, {
  "id": "tech_23",
  "deck": "tech",
  "pos": "v",
  "word": "sync",
  "ipa": "/sɪŋk/",
  "meaning": "đồng bộ hóa",
  "sentence": "Sync your calendar across phone and laptop.",
  "translation": "Đồng bộ lịch của bạn giữa điện thoại và laptop."
}, {
  "id": "tech_24",
  "deck": "tech",
  "pos": "n",
  "word": "bug",
  "ipa": "/bʌɡ/",
  "meaning": "lỗi lập trình",
  "sentence": "Developers fixed the login bug yesterday.",
  "translation": "Lập trình viên đã sửa lỗi đăng nhập hôm qua."
}, {
  "id": "tech_25",
  "deck": "tech",
  "pos": "n",
  "word": "algorithm",
  "ipa": "/ˈælɡərɪðəm/",
  "meaning": "thuật toán",
  "sentence": "The search algorithm ranks relevant words first.",
  "translation": "Thuật toán tìm kiếm xếp các từ liên quan lên đầu."
},
// Marketing & quảng cáo (30 từ)
{
  "id": "marketing_1",
  "deck": "marketing",
  "pos": "n",
  "word": "campaign",
  "ipa": "/kæmˈpeɪn/",
  "meaning": "chiến dịch quảng cáo",
  "sentence": "Our summer ad campaign boosted online traffic.",
  "translation": "Chiến dịch quảng cáo mùa hè đã tăng lượt truy cập."
}, {
  "id": "marketing_2",
  "deck": "marketing",
  "pos": "v/n",
  "word": "launch",
  "ipa": "/lɔːntʃ/",
  "meaning": "ra mắt sản phẩm",
  "sentence": "They will launch the new app next Monday.",
  "translation": "Họ sẽ ra mắt ứng dụng mới vào thứ Hai tới."
}, {
  "id": "marketing_3",
  "deck": "marketing",
  "pos": "n",
  "word": "promotion",
  "ipa": "/prəˈmoʊʃən/",
  "meaning": "khuyến mãi, quảng bá",
  "sentence": "Buy one get one free is our weekend promotion.",
  "translation": "Mua một tặng một là khuyến mãi cuối tuần của chúng tôi."
}, {
  "id": "marketing_4",
  "deck": "marketing",
  "pos": "n",
  "word": "survey",
  "ipa": "/ˈsɜːrveɪ/",
  "meaning": "cuộc khảo sát",
  "sentence": "Complete this short survey to help us improve.",
  "translation": "Hoàn thành khảo sát ngắn này để giúp chúng tôi cải thiện."
}, {
  "id": "marketing_5",
  "deck": "marketing",
  "pos": "n",
  "word": "brand",
  "ipa": "/brænd/",
  "meaning": "thương hiệu",
  "sentence": "Consistent quality builds a trusted brand.",
  "translation": "Chất lượng ổn định xây dựng nên thương hiệu uy tín."
}, {
  "id": "marketing_6",
  "deck": "marketing",
  "pos": "n",
  "word": "target audience",
  "ipa": "/ˈtɑːrɡɪt ˈɔːdiəns/",
  "meaning": "khách hàng mục tiêu",
  "sentence": "Define your target audience before writing ads.",
  "translation": "Xác định khách hàng mục tiêu trước khi viết quảng cáo."
}, {
  "id": "marketing_7",
  "deck": "marketing",
  "pos": "n",
  "word": "slogan",
  "ipa": "/ˈsloʊɡən/",
  "meaning": "khẩu hiệu",
  "sentence": "A catchy slogan helps customers remember you.",
  "translation": "Một khẩu hiệu dễ nhớ giúp khách hàng nhớ đến bạn."
}, {
  "id": "marketing_8",
  "deck": "marketing",
  "pos": "n",
  "word": "advertisement",
  "ipa": "/ˌædvərˈtaɪzmənt/",
  "meaning": "mẩu quảng cáo",
  "sentence": "Place an advertisement in the local paper.",
  "translation": "Đăng một mẩu quảng cáo trên báo địa phương."
}, {
  "id": "marketing_9",
  "deck": "marketing",
  "pos": "n",
  "word": "sponsor",
  "ipa": "/ˈspɑːnsər/",
  "meaning": "nhà tài trợ",
  "sentence": "Three tech companies sponsored the event.",
  "translation": "Ba công ty công nghệ đã tài trợ sự kiện."
}, {
  "id": "marketing_10",
  "deck": "marketing",
  "pos": "n",
  "word": "demographics",
  "ipa": "/ˌdeməˈɡræfɪks/",
  "meaning": "nhân khẩu học",
  "sentence": "Analyze customer demographics for better reach.",
  "translation": "Phân tích nhân khẩu học khách hàng để tiếp cận tốt hơn."
}, {
  "id": "marketing_11",
  "deck": "marketing",
  "pos": "n",
  "word": "consumer",
  "ipa": "/kənˈsuːmər/",
  "meaning": "người tiêu dùng",
  "sentence": "Modern consumers read reviews before buying.",
  "translation": "Người tiêu dùng hiện đại đọc đánh giá trước khi mua."
}, {
  "id": "marketing_12",
  "deck": "marketing",
  "pos": "n",
  "word": "competitor",
  "ipa": "/kəmˈpetɪtər/",
  "meaning": "đối thủ cạnh tranh",
  "sentence": "Study what competitors offer at this price.",
  "translation": "Nghiên cứu xem đối thủ cung cấp gì ở mức giá này."
}, {
  "id": "marketing_13",
  "deck": "marketing",
  "pos": "n",
  "word": "market share",
  "ipa": "/ˈmɑːrkɪt ʃer/",
  "meaning": "thị phần",
  "sentence": "Our market share grew by four percent.",
  "translation": "Thị phần của chúng tôi đã tăng bốn phần trăm."
}, {
  "id": "marketing_14",
  "deck": "marketing",
  "pos": "n",
  "word": "loyalty",
  "ipa": "/ˈlɔɪəlti/",
  "meaning": "lòng trung thành (khách hàng)",
  "sentence": "Reward points increase customer loyalty.",
  "translation": "Điểm thưởng giúp tăng sự trung thành của khách hàng."
}, {
  "id": "marketing_15",
  "deck": "marketing",
  "pos": "n",
  "word": "billboard",
  "ipa": "/ˈbɪlbɔːrd/",
  "meaning": "biển quảng cáo lớn",
  "sentence": "Put up a bright billboard near the highway.",
  "translation": "Đặt biển quảng cáo sáng rực gần đường cao tốc."
}, {
  "id": "marketing_16",
  "deck": "marketing",
  "pos": "n",
  "word": "flyer",
  "ipa": "/ˈflaɪər/",
  "meaning": "tờ rơi",
  "sentence": "Hand out flyers in front of the new cafe.",
  "translation": "Phát tờ rơi trước quán cà phê mới."
}, {
  "id": "marketing_17",
  "deck": "marketing",
  "pos": "n",
  "word": "endorsement",
  "ipa": "/ɪnˈdɔːrsmənt/",
  "meaning": "sự chứng thực / đại diện thương hiệu",
  "sentence": "Celebrity endorsement lifted brand awareness.",
  "translation": "Người nổi tiếng đại diện giúp tăng nhận diện thương hiệu."
}, {
  "id": "marketing_18",
  "deck": "marketing",
  "pos": "n",
  "word": "awareness",
  "ipa": "/əˈwernəs/",
  "meaning": "nhận thức, độ nhận diện",
  "sentence": "Social posts build brand awareness quickly.",
  "translation": "Bài đăng mạng xã hội xây dựng nhận diện thương hiệu nhanh."
}, {
  "id": "marketing_19",
  "deck": "marketing",
  "pos": "n",
  "word": "retailer",
  "ipa": "/ˈriːteɪlər/",
  "meaning": "nhà bán lẻ",
  "sentence": "Major retailers carry our skincare line.",
  "translation": "Các nhà bán lẻ lớn đều bán dòng dưỡng da của chúng tôi."
}, {
  "id": "marketing_20",
  "deck": "marketing",
  "pos": "n",
  "word": "trend",
  "ipa": "/trend/",
  "meaning": "xu hướng",
  "sentence": "Short videos are a huge marketing trend.",
  "translation": "Video ngắn là một xu hướng tiếp thị lớn."
}, {
  "id": "marketing_21",
  "deck": "marketing",
  "pos": "n",
  "word": "press release",
  "ipa": "/pres rɪˈliːs/",
  "meaning": "thông cáo báo chí",
  "sentence": "Send a press release to technology journalists.",
  "translation": "Gửi thông cáo báo chí cho các nhà báo công nghệ."
}, {
  "id": "marketing_22",
  "deck": "marketing",
  "pos": "v",
  "word": "attract",
  "ipa": "/əˈtrækt/",
  "meaning": "thu hút",
  "sentence": "Free samples attract new shoppers to the booth.",
  "translation": "Mẫu dùng thử miễn phí thu hút khách tới gian hàng."
}, {
  "id": "marketing_23",
  "deck": "marketing",
  "pos": "n",
  "word": "conversion",
  "ipa": "/kənˈvɜːrʒən/",
  "meaning": "tỷ lệ chuyển đổi",
  "sentence": "Clear buttons improve website conversion.",
  "translation": "Nút bấm rõ ràng giúp cải thiện tỷ lệ chuyển đổi."
}, {
  "id": "marketing_24",
  "deck": "marketing",
  "pos": "n",
  "word": "merchandising",
  "ipa": "/ˈmɜːrtʃəndaɪzɪŋ/",
  "meaning": "trưng bày bán hàng",
  "sentence": "Neat merchandising makes products stand out.",
  "translation": "Trưng bày gọn gàng giúp sản phẩm nổi bật."
}, {
  "id": "marketing_25",
  "deck": "marketing",
  "pos": "n",
  "word": "publicity",
  "ipa": "/pʌbˈlɪsəti/",
  "meaning": "sự chú ý của công chúng",
  "sentence": "The charity run brought positive publicity.",
  "translation": "Giải chạy từ thiện mang lại hình ảnh tích cực."
}, {
  "id": "marketing_26",
  "deck": "marketing",
  "pos": "n",
  "word": "pitch",
  "ipa": "/pɪtʃ/",
  "meaning": "bài chào hàng / thuyết phục",
  "sentence": "Prepare a two-minute elevator pitch.",
  "translation": "Chuẩn bị một bài giới thiệu ngắn trong 2 phút."
}, {
  "id": "marketing_27",
  "deck": "marketing",
  "pos": "n",
  "word": "niche",
  "ipa": "/niːʃ/",
  "meaning": "thị trường ngách",
  "sentence": "Focus on a profitable niche market.",
  "translation": "Tập trung vào một thị trường ngách sinh lời."
}, {
  "id": "marketing_28",
  "deck": "marketing",
  "pos": "n",
  "word": "reputation",
  "ipa": "/ˌrepjuˈteɪʃən/",
  "meaning": "danh tiếng, uy tín",
  "sentence": "Fast support protects our company reputation.",
  "translation": "Hỗ trợ nhanh giúp bảo vệ uy tín công ty."
}, {
  "id": "marketing_29",
  "deck": "marketing",
  "pos": "n",
  "word": "newsletter",
  "ipa": "/ˈnuːzletər/",
  "meaning": "bản tin email",
  "sentence": "Subscribe to our weekly newsletter for tips.",
  "translation": "Đăng ký bản tin tuần để nhận mẹo hay."
}, {
  "id": "marketing_30",
  "deck": "marketing",
  "pos": "v",
  "word": "expand",
  "ipa": "/ɪkˈspænd/",
  "meaning": "mở rộng thị trường",
  "sentence": "We aim to expand into Southeast Asia.",
  "translation": "Chúng tôi đặt mục tiêu mở rộng sang Đông Nam Á."
},
// Họp & thuyết trình (25 từ)
{
  "id": "presentation_1",
  "deck": "presentation",
  "pos": "n",
  "word": "presentation",
  "ipa": "/ˌpreznˈteɪʃən/",
  "meaning": "bài thuyết trình",
  "sentence": "Her presentation was clear and engaging.",
  "translation": "Bài thuyết trình của cô ấy rõ ràng và lôi cuốn."
}, {
  "id": "presentation_2",
  "deck": "presentation",
  "pos": "n",
  "word": "proposal",
  "ipa": "/prəˈpoʊzəl/",
  "meaning": "đề xuất",
  "sentence": "Present your budget proposal to the board.",
  "translation": "Trình bày đề xuất ngân sách trước ban giám đốc."
}, {
  "id": "presentation_3",
  "deck": "presentation",
  "pos": "n",
  "word": "feedback",
  "ipa": "/ˈfiːdbæk/",
  "meaning": "phản hồi, góp ý",
  "sentence": "Ask the audience for constructive feedback.",
  "translation": "Xin khán giả những góp ý mang tính xây dựng."
}, {
  "id": "presentation_4",
  "deck": "presentation",
  "pos": "n",
  "word": "consensus",
  "ipa": "/kənˈsensəs/",
  "meaning": "sự đồng thuận",
  "sentence": "The committee reached a consensus on the plan.",
  "translation": "Ủy ban đã đạt được sự đồng thuận về kế hoạch."
}, {
  "id": "presentation_5",
  "deck": "presentation",
  "pos": "n",
  "word": "slide",
  "ipa": "/slaɪd/",
  "meaning": "trang trình chiếu",
  "sentence": "Keep each slide clean with bullet points.",
  "translation": "Giữ mỗi trang chiếu gọn gàng với các gạch đầu dòng."
}, {
  "id": "presentation_6",
  "deck": "presentation",
  "pos": "n",
  "word": "handout",
  "ipa": "/ˈhændaʊt/",
  "meaning": "tài liệu phát tay",
  "sentence": "Distribute the handouts before you start.",
  "translation": "Phát tài liệu cầm tay trước khi bạn bắt đầu."
}, {
  "id": "presentation_7",
  "deck": "presentation",
  "pos": "v",
  "word": "illustrate",
  "ipa": "/ˈɪləstreɪt/",
  "meaning": "minh họa",
  "sentence": "This chart illustrates sales growth over time.",
  "translation": "Biểu đồ này minh họa tăng trưởng doanh số theo thời gian."
}, {
  "id": "presentation_8",
  "deck": "presentation",
  "pos": "v",
  "word": "summarize",
  "ipa": "/ˈsʌməraɪz/",
  "meaning": "tóm tắt",
  "sentence": "Summarize the main points at the end.",
  "translation": "Tóm tắt các ý chính vào phần cuối."
}, {
  "id": "presentation_9",
  "deck": "presentation",
  "pos": "v",
  "word": "clarify",
  "ipa": "/ˈklærəfaɪ/",
  "meaning": "làm rõ",
  "sentence": "Let me clarify that figure on page four.",
  "translation": "Để tôi làm rõ số liệu ở trang bốn."
}, {
  "id": "presentation_10",
  "deck": "presentation",
  "pos": "v",
  "word": "emphasize",
  "ipa": "/ˈemfəsaɪz/",
  "meaning": "nhấn mạnh",
  "sentence": "Emphasize the key benefits for customers.",
  "translation": "Nhấn mạnh những lợi ích chính cho khách hàng."
}, {
  "id": "presentation_11",
  "deck": "presentation",
  "pos": "n",
  "word": "keynote",
  "ipa": "/ˈkiːnoʊt/",
  "meaning": "bài phát biểu chính",
  "sentence": "The CEO gave the opening keynote speech.",
  "translation": "Giám đốc điều hành có bài phát biểu khai mạc chính."
}, {
  "id": "presentation_12",
  "deck": "presentation",
  "pos": "n",
  "word": "audience",
  "ipa": "/ˈɔːdiəns/",
  "meaning": "khán giả, người nghe",
  "sentence": "Make eye contact with your audience.",
  "translation": "Giao tiếp bằng ánh mắt với khán giả của bạn."
}, {
  "id": "presentation_13",
  "deck": "presentation",
  "pos": "n",
  "word": "visual aid",
  "ipa": "/ˈvɪʒuəl eɪd/",
  "meaning": "phương tiện trực quan",
  "sentence": "Graphs and photos are effective visual aids.",
  "translation": "Đồ thị và ảnh là phương tiện trực quan hiệu quả."
}, {
  "id": "presentation_14",
  "deck": "presentation",
  "pos": "n",
  "word": "chart",
  "ipa": "/tʃɑːrt/",
  "meaning": "biểu đồ",
  "sentence": "The pie chart shows spending by department.",
  "translation": "Biểu đồ tròn thể hiện chi tiêu theo phòng ban."
}, {
  "id": "presentation_15",
  "deck": "presentation",
  "pos": "n",
  "word": "microphone",
  "ipa": "/ˈmaɪkrəfoʊn/",
  "meaning": "micrô",
  "sentence": "Test the microphone before the guests arrive.",
  "translation": "Kiểm tra micrô trước khi khách tới."
}, {
  "id": "presentation_16",
  "deck": "presentation",
  "pos": "n",
  "word": "podium",
  "ipa": "/ˈpoʊdiəm/",
  "meaning": "bục phát biểu",
  "sentence": "Stand behind the podium during the Q&A.",
  "translation": "Đứng sau bục phát biểu trong phần hỏi đáp."
}, {
  "id": "presentation_17",
  "deck": "presentation",
  "pos": "n",
  "word": "minutes",
  "ipa": "/ˈmɪnɪts/",
  "meaning": "biên bản cuộc họp",
  "sentence": "Take detailed minutes during the meeting.",
  "translation": "Ghi biên bản chi tiết trong suốt cuộc họp."
}, {
  "id": "presentation_18",
  "deck": "presentation",
  "pos": "v",
  "word": "interrupt",
  "ipa": "/ˌɪntəˈrʌpt/",
  "meaning": "ngắt lời",
  "sentence": "Please do not interrupt while others speak.",
  "translation": "Vui lòng không ngắt lời khi người khác đang nói."
}, {
  "id": "presentation_19",
  "deck": "presentation",
  "pos": "v",
  "word": "address",
  "ipa": "/əˈdres/",
  "meaning": "đề cập, giải quyết vấn đề",
  "sentence": "Let us address your concern right away.",
  "translation": "Hãy giải quyết băn khoăn của bạn ngay lập tức."
}, {
  "id": "presentation_20",
  "deck": "presentation",
  "pos": "adj",
  "word": "concise",
  "ipa": "/kənˈsaɪs/",
  "meaning": "ngắn gọn, súc tích",
  "sentence": "Keep your opening remarks concise.",
  "translation": "Giữ lời mở đầu thật ngắn gọn, súc tích."
}, {
  "id": "presentation_21",
  "deck": "presentation",
  "pos": "adj",
  "word": "persuasive",
  "ipa": "/pərˈsweɪsɪv/",
  "meaning": "có tính thuyết phục",
  "sentence": "Data makes your argument more persuasive.",
  "translation": "Số liệu giúp lập luận của bạn thuyết phục hơn."
}, {
  "id": "presentation_22",
  "deck": "presentation",
  "pos": "n",
  "word": "brainstorm",
  "ipa": "/ˈbreɪnstɔːrm/",
  "meaning": "động não, thảo luận ý tưởng",
  "sentence": "Let us brainstorm ideas for the campaign.",
  "translation": "Hãy cùng động não tìm ý tưởng cho chiến dịch."
}, {
  "id": "presentation_23",
  "deck": "presentation",
  "pos": "n",
  "word": "overview",
  "ipa": "/ˈoʊvərvjuː/",
  "meaning": "tổng quan",
  "sentence": "Start with a quick overview of the project.",
  "translation": "Bắt đầu với phần tổng quan nhanh về dự án."
}, {
  "id": "presentation_24",
  "deck": "presentation",
  "pos": "n",
  "word": "takeaway",
  "ipa": "/ˈteɪkəweɪ/",
  "meaning": "điểm rút ra chính",
  "sentence": "Share three main takeaways from the talk.",
  "translation": "Chia sẻ ba điểm rút ra chính từ buổi nói chuyện."
}, {
  "id": "presentation_25",
  "deck": "presentation",
  "pos": "phr",
  "word": "wrap up",
  "ipa": "/ræp ʌp/",
  "meaning": "tổng kết, kết thúc",
  "sentence": "Let us wrap up the session on time.",
  "translation": "Hãy kết thúc buổi họp đúng giờ."
},
// Điện thoại & email (25 từ)
{
  "id": "comms_1",
  "deck": "comms",
  "pos": "v",
  "word": "attach",
  "ipa": "/əˈtætʃ/",
  "meaning": "đính kèm (tệp)",
  "sentence": "Please attach the updated PDF to your email.",
  "translation": "Vui lòng đính kèm tệp PDF đã cập nhật vào email."
}, {
  "id": "comms_2",
  "deck": "comms",
  "pos": "v",
  "word": "forward",
  "ipa": "/ˈfɔːrwərd/",
  "meaning": "chuyển tiếp (email/cuộc gọi)",
  "sentence": "Forward the message to the sales team.",
  "translation": "Chuyển tiếp tin nhắn tới đội bán hàng."
}, {
  "id": "comms_3",
  "deck": "comms",
  "pos": "v/n",
  "word": "reply",
  "ipa": "/rɪˈplaɪ/",
  "meaning": "trả lời, hồi âm",
  "sentence": "Reply to client emails within 24 hours.",
  "translation": "Trả lời email khách hàng trong vòng 24 giờ."
}, {
  "id": "comms_4",
  "deck": "comms",
  "pos": "phr",
  "word": "hold on",
  "ipa": "/hoʊld ɑːn/",
  "meaning": "giữ máy, chờ chút",
  "sentence": "Hold on, I will transfer you to reception.",
  "translation": "Chờ chút nhé, tôi sẽ chuyển máy tới lễ tân."
}, {
  "id": "comms_5",
  "deck": "comms",
  "pos": "n",
  "word": "voicemail",
  "ipa": "/ˈvoɪsmeɪl/",
  "meaning": "hộp thư thoại",
  "sentence": "Leave a voicemail if nobody answers.",
  "translation": "Để lại tin nhắn thoại nếu không ai nhấc máy."
}, {
  "id": "comms_6",
  "deck": "comms",
  "pos": "n",
  "word": "recipient",
  "ipa": "/rɪˈsɪpiənt/",
  "meaning": "người nhận",
  "sentence": "Double-check the recipient’s email address.",
  "translation": "Kiểm tra kỹ địa chỉ email người nhận."
}, {
  "id": "comms_7",
  "deck": "comms",
  "pos": "n",
  "word": "subject line",
  "ipa": "/ˈsʌbdʒɪkt laɪn/",
  "meaning": "dòng tiêu đề email",
  "sentence": "Write a clear subject line for every email.",
  "translation": "Viết dòng tiêu đề rõ ràng cho mỗi email."
}, {
  "id": "comms_8",
  "deck": "comms",
  "pos": "n",
  "word": "extension",
  "ipa": "/ɪkˈstenʃən/",
  "meaning": "số máy nhánh",
  "sentence": "Dial 105 for the accounting extension.",
  "translation": "Bấm số 105 để gặp máy nhánh kế toán."
}, {
  "id": "comms_9",
  "deck": "comms",
  "pos": "phr",
  "word": "hang up",
  "ipa": "/hæŋ ʌp/",
  "meaning": "cúp máy",
  "sentence": "Do not hang up until the call is finished.",
  "translation": "Đừng cúp máy cho đến khi cuộc gọi kết thúc."
}, {
  "id": "comms_10",
  "deck": "comms",
  "pos": "v",
  "word": "dial",
  "ipa": "/ˈdaɪəl/",
  "meaning": "quay số, bấm số",
  "sentence": "Dial 9 first for an outside line.",
  "translation": "Bấm số 9 trước để gọi ra ngoài."
}, {
  "id": "comms_11",
  "deck": "comms",
  "pos": "n",
  "word": "spam",
  "ipa": "/spæm/",
  "meaning": "thư rác",
  "sentence": "Check your spam folder if you miss the code.",
  "translation": "Kiểm tra thư mục thư rác nếu không thấy mã."
}, {
  "id": "comms_12",
  "deck": "comms",
  "pos": "n",
  "word": "inbox",
  "ipa": "/ˈɪnbɑːks/",
  "meaning": "hộp thư đến",
  "sentence": "Keep your email inbox clean and organized.",
  "translation": "Giữ hộp thư đến gọn gàng và ngăn nắp."
}, {
  "id": "comms_13",
  "deck": "comms",
  "pos": "n",
  "word": "signature",
  "ipa": "/ˈsɪɡnətʃər/",
  "meaning": "chữ ký email",
  "sentence": "Include your phone number in your email signature.",
  "translation": "Thêm số điện thoại vào chữ ký email của bạn."
}, {
  "id": "comms_14",
  "deck": "comms",
  "pos": "v",
  "word": "acknowledge",
  "ipa": "/əkˈnɑːlɪdʒ/",
  "meaning": "xác nhận đã nhận được",
  "sentence": "Acknowledge receipt of the signed contract.",
  "translation": "Xác nhận đã nhận được hợp đồng có chữ ký."
}, {
  "id": "comms_15",
  "deck": "comms",
  "pos": "phr",
  "word": "get back to",
  "ipa": "/ɡet bæk tuː/",
  "meaning": "liên hệ lại với ai",
  "sentence": "I will get back to you later this afternoon.",
  "translation": "Tôi sẽ liên hệ lại với bạn vào chiều nay."
}, {
  "id": "comms_16",
  "deck": "comms",
  "pos": "phr",
  "word": "follow up",
  "ipa": "/ˈfɑːloʊ ʌp/",
  "meaning": "theo dõi tiếp, nhắc lại",
  "sentence": "Send a polite follow-up email on Friday.",
  "translation": "Gửi email nhắc lại lịch sự vào thứ Sáu."
}, {
  "id": "comms_17",
  "deck": "comms",
  "pos": "adj",
  "word": "urgent",
  "ipa": "/ˈɜːrdʒənt/",
  "meaning": "khẩn cấp",
  "sentence": "Mark the message as urgent if needed.",
  "translation": "Đánh dấu tin nhắn là khẩn cấp nếu cần."
}, {
  "id": "comms_18",
  "deck": "comms",
  "pos": "n",
  "word": "out of office",
  "ipa": "/aʊt əv ˈɔːfɪs/",
  "meaning": "vắng mặt / tự động báo nghỉ",
  "sentence": "Turn on your out-of-office auto-reply.",
  "translation": "Bật trả lời tự động báo vắng mặt."
}, {
  "id": "comms_19",
  "deck": "comms",
  "pos": "n",
  "word": "CC",
  "ipa": "/ˌsiː ˈsiː/",
  "meaning": "gửi đồng thời (Carbon Copy)",
  "sentence": "CC your manager on client updates.",
  "translation": "Gửi đồng thời cho quản lý khi cập nhật cho khách."
}, {
  "id": "comms_20",
  "deck": "comms",
  "pos": "n",
  "word": "conference call",
  "ipa": "/ˈkɑːnfərəns kɔːl/",
  "meaning": "cuộc gọi hội nghị nhiều người",
  "sentence": "Join the conference call at 3 PM sharp.",
  "translation": "Tham gia cuộc gọi hội nghị đúng 3 giờ chiều."
}, {
  "id": "comms_21",
  "deck": "comms",
  "pos": "n",
  "word": "signal",
  "ipa": "/ˈsɪɡnəl/",
  "meaning": "tín hiệu sóng",
  "sentence": "The phone signal is weak in the basement.",
  "translation": "Sóng điện thoại yếu ở dưới tầng hầm."
}, {
  "id": "comms_22",
  "deck": "comms",
  "pos": "v",
  "word": "mute",
  "ipa": "/mjuːt/",
  "meaning": "tắt tiếng (mic)",
  "sentence": "Mute your mic when you are not speaking.",
  "translation": "Tắt tiếng mic khi bạn không phát biểu."
}, {
  "id": "comms_23",
  "deck": "comms",
  "pos": "n",
  "word": "inquiry",
  "ipa": "/ɪnˈkwaɪri/",
  "meaning": "câu hỏi, yêu cầu tìm hiểu",
  "sentence": "Respond politely to every customer inquiry.",
  "translation": "Phản hồi lịch sự mọi câu hỏi của khách hàng."
}, {
  "id": "comms_24",
  "deck": "comms",
  "pos": "n",
  "word": "correspondence",
  "ipa": "/ˌkɔːrəˈspɑːndəns/",
  "meaning": "thư từ trao đổi",
  "sentence": "Archive all business correspondence by year.",
  "translation": "Lưu trữ toàn bộ thư từ công việc theo năm."
}, {
  "id": "comms_25",
  "deck": "comms",
  "pos": "phr",
  "word": "reach out",
  "ipa": "/riːtʃ aʊt/",
  "meaning": "chủ động liên hệ",
  "sentence": "Feel free to reach out if you have questions.",
  "translation": "Cứ thoải mái liên hệ nếu bạn có câu hỏi."
},
// Sức khỏe & an toàn lao động (20 từ)
{
  "id": "safety_1",
  "deck": "safety",
  "pos": "n",
  "word": "safety regulation",
  "ipa": "/ˈseɪfti ˌreɡjuˈleɪʃən/",
  "meaning": "quy định an toàn",
  "sentence": "Follow every safety regulation in the lab.",
  "translation": "Tuân thủ mọi quy định an toàn trong phòng thí nghiệm."
}, {
  "id": "safety_2",
  "deck": "safety",
  "pos": "n",
  "word": "injury",
  "ipa": "/ˈɪndʒəri/",
  "meaning": "chấn thương",
  "sentence": "Proper training prevents workplace injuries.",
  "translation": "Đào tạo đúng cách giúp phòng ngừa chấn thương lao động."
}, {
  "id": "safety_3",
  "deck": "safety",
  "pos": "n",
  "word": "insurance",
  "ipa": "/ɪnˈʃʊrəns/",
  "meaning": "bảo hiểm",
  "sentence": "Accident insurance covers all factory workers.",
  "translation": "Bảo hiểm tai nạn chi trả cho toàn bộ công nhân."
}, {
  "id": "safety_4",
  "deck": "safety",
  "pos": "adj",
  "word": "protective",
  "ipa": "/prəˈtektɪv/",
  "meaning": "mang tính bảo vệ, bảo hộ",
  "sentence": "Wear protective gloves when handling chemicals.",
  "translation": "Đeo găng tay bảo hộ khi tiếp xúc hóa chất."
}, {
  "id": "safety_5",
  "deck": "safety",
  "pos": "n",
  "word": "helmet",
  "ipa": "/ˈhelmɪt/",
  "meaning": "mũ bảo hộ",
  "sentence": "Hard helmets are required on construction sites.",
  "translation": "Mũ bảo hộ cứng là bắt buộc tại công trường."
}, {
  "id": "safety_6",
  "deck": "safety",
  "pos": "n",
  "word": "goggles",
  "ipa": "/ˈɡɑːɡəlz/",
  "meaning": "kính bảo hộ",
  "sentence": "Put on safety goggles before cutting metal.",
  "translation": "Đeo kính bảo hộ trước khi cắt kim loại."
}, {
  "id": "safety_7",
  "deck": "safety",
  "pos": "n",
  "word": "first aid",
  "ipa": "/fɜːrst eɪd/",
  "meaning": "sơ cứu",
  "sentence": "A first aid kit is kept near the exit.",
  "translation": "Bộ sơ cứu được đặt gần lối thoát hiểm."
}, {
  "id": "safety_8",
  "deck": "safety",
  "pos": "n",
  "word": "emergency",
  "ipa": "/ɪˈmɜːrdʒənsi/",
  "meaning": "tình huống khẩn cấp",
  "sentence": "Know the emergency exit on your floor.",
  "translation": "Nắm rõ lối thoát hiểm khẩn cấp ở tầng của bạn."
}, {
  "id": "safety_9",
  "deck": "safety",
  "pos": "n",
  "word": "fire drill",
  "ipa": "/ˈfaɪər drɪl/",
  "meaning": "diễn tập phòng cháy",
  "sentence": "The building conducts a fire drill twice a year.",
  "translation": "Tòa nhà tổ chức diễn tập cháy nổ hai lần mỗi năm."
}, {
  "id": "safety_10",
  "deck": "safety",
  "pos": "n",
  "word": "hazard",
  "ipa": "/ˈhæzərd/",
  "meaning": "mối nguy hiểm",
  "sentence": "Clean up wet floors to remove slip hazards.",
  "translation": "Lau khô sàn ướt để loại bỏ nguy cơ trượt ngã."
}, {
  "id": "safety_11",
  "deck": "safety",
  "pos": "n",
  "word": "extinguisher",
  "ipa": "/ɪkˈstɪŋɡwɪʃər/",
  "meaning": "bình chữa cháy",
  "sentence": "Learn how to use a fire extinguisher.",
  "translation": "Học cách sử dụng bình chữa cháy."
}, {
  "id": "safety_12",
  "deck": "safety",
  "pos": "n",
  "word": "precaution",
  "ipa": "/prɪˈkɔːʃən/",
  "meaning": "biện pháp phòng ngừa",
  "sentence": "Take safety precautions before lifting heavy loads.",
  "translation": "Thực hiện biện pháp phòng ngừa trước khi nâng vật nặng."
}, {
  "id": "safety_13",
  "deck": "safety",
  "pos": "n",
  "word": "ergonomics",
  "ipa": "/ˌɜːrɡəˈnɑːmɪks/",
  "meaning": "công thái học (tư thế làm việc)",
  "sentence": "Good desk ergonomics prevent back pain.",
  "translation": "Tư thế bàn làm việc chuẩn giúp tránh đau lưng."
}, {
  "id": "safety_14",
  "deck": "safety",
  "pos": "v",
  "word": "evacuate",
  "ipa": "/ɪˈvækjueɪt/",
  "meaning": "sơ tán",
  "sentence": "Evacuate calmly when the alarm rings.",
  "translation": "Sơ tán bình tĩnh khi chuông báo động kêu."
}, {
  "id": "safety_15",
  "deck": "safety",
  "pos": "n",
  "word": "hygiene",
  "ipa": "/ˈhaɪdʒiːn/",
  "meaning": "vệ sinh",
  "sentence": "Food workers must maintain strict hygiene.",
  "translation": "Nhân viên thực phẩm phải giữ vệ sinh nghiêm ngặt."
}, {
  "id": "safety_16",
  "deck": "safety",
  "pos": "n",
  "word": "mask",
  "ipa": "/mæsk/",
  "meaning": "khẩu trang, mặt nạ",
  "sentence": "Wear a dust mask in the woodworking area.",
  "translation": "Đeo khẩu trang chống bụi ở khu vực làm mộc."
}, {
  "id": "safety_17",
  "deck": "safety",
  "pos": "n",
  "word": "warning sign",
  "ipa": "/ˈwɔːrnɪŋ saɪn/",
  "meaning": "biển cảnh báo",
  "sentence": "Read all warning signs near high voltage.",
  "translation": "Đọc kỹ mọi biển cảnh báo gần khu vực điện cao thế."
}, {
  "id": "safety_18",
  "deck": "safety",
  "pos": "v",
  "word": "prevent",
  "ipa": "/prɪˈvent/",
  "meaning": "ngăn ngừa, phòng tránh",
  "sentence": "Regular checks prevent electrical accidents.",
  "translation": "Kiểm tra định kỳ giúp ngăn ngừa tai nạn điện."
}, {
  "id": "safety_19",
  "deck": "safety",
  "pos": "n",
  "word": "checkup",
  "ipa": "/ˈtʃekʌp/",
  "meaning": "khám sức khỏe định kỳ",
  "sentence": "Employees get a free annual health checkup.",
  "translation": "Nhân viên được khám sức khỏe miễn phí hằng năm."
}, {
  "id": "safety_20",
  "deck": "safety",
  "pos": "adj",
  "word": "hazardous",
  "ipa": "/ˈhæzərdəs/",
  "meaning": "độc hại, nguy hiểm",
  "sentence": "Store hazardous materials in locked cabinets.",
  "translation": "Lưu trữ vật liệu nguy hiểm trong tủ có khóa."
},
// Môi trường & quy định (20 từ)
{
  "id": "environment_1",
  "deck": "environment",
  "pos": "n",
  "word": "regulation",
  "ipa": "/ˌreɡjuˈleɪʃən/",
  "meaning": "quy định, điều lệ",
  "sentence": "New environmental regulations took effect in May.",
  "translation": "Các quy định môi trường mới có hiệu lực từ tháng 5."
}, {
  "id": "environment_2",
  "deck": "environment",
  "pos": "n",
  "word": "compliance",
  "ipa": "/kəmˈplaɪəns/",
  "meaning": "sự tuân thủ",
  "sentence": "Strict compliance avoids heavy legal fines.",
  "translation": "Tuân thủ nghiêm ngặt giúp tránh các khoản phạt nặng."
}, {
  "id": "environment_3",
  "deck": "environment",
  "pos": "n",
  "word": "permit",
  "ipa": "/ˈpɜːrmɪt/",
  "meaning": "giấy phép",
  "sentence": "Obtain a building permit before renovating.",
  "translation": "Xin giấy phép xây dựng trước khi cải tạo."
}, {
  "id": "environment_4",
  "deck": "environment",
  "pos": "n",
  "word": "violation",
  "ipa": "/ˌvaɪəˈleɪʃən/",
  "meaning": "sự vi phạm",
  "sentence": "Parking here is a traffic violation.",
  "translation": "Đỗ xe ở đây là vi phạm giao thông."
}, {
  "id": "environment_5",
  "deck": "environment",
  "pos": "v",
  "word": "recycle",
  "ipa": "/ˌriːˈsaɪkəl/",
  "meaning": "tái chế",
  "sentence": "Separate plastic and paper so we can recycle.",
  "translation": "Phân loại nhựa và giấy để có thể tái chế."
}, {
  "id": "environment_6",
  "deck": "environment",
  "pos": "n",
  "word": "waste",
  "ipa": "/weɪst/",
  "meaning": "rác thải, sự lãng phí",
  "sentence": "Reduce paper waste by printing double-sided.",
  "translation": "Giảm lãng phí giấy bằng cách in hai mặt."
}, {
  "id": "environment_7",
  "deck": "environment",
  "pos": "n",
  "word": "emission",
  "ipa": "/ɪˈmɪʃən/",
  "meaning": "khí thải",
  "sentence": "Electric buses help cut carbon emissions.",
  "translation": "Xe buýt điện giúp giảm khí thải carbon."
}, {
  "id": "environment_8",
  "deck": "environment",
  "pos": "n",
  "word": "sustainability",
  "ipa": "/səˌsteɪnəˈbɪləti/",
  "meaning": "sự bền vững",
  "sentence": "Sustainability is a core value of our brand.",
  "translation": "Sự bền vững là giá trị cốt lõi của thương hiệu."
}, {
  "id": "environment_9",
  "deck": "environment",
  "pos": "n",
  "word": "policy",
  "ipa": "/ˈpɑːləsi/",
  "meaning": "chính sách",
  "sentence": "Review the company privacy policy online.",
  "translation": "Xem chính sách bảo mật của công ty trực tuyến."
}, {
  "id": "environment_10",
  "deck": "environment",
  "pos": "n",
  "word": "penalty",
  "ipa": "/ˈpenəlti/",
  "meaning": "hình phạt, tiền phạt",
  "sentence": "Late tax filing carries a financial penalty.",
  "translation": "Nộp thuế trễ sẽ bị phạt tiền."
}, {
  "id": "environment_11",
  "deck": "environment",
  "pos": "v",
  "word": "prohibit",
  "ipa": "/prəˈhɪbɪt/",
  "meaning": "cấm",
  "sentence": "Local laws prohibit littering in public parks.",
  "translation": "Luật địa phương cấm xả rác trong công viên."
}, {
  "id": "environment_12",
  "deck": "environment",
  "pos": "v",
  "word": "enforce",
  "ipa": "/ɪnˈfɔːrs/",
  "meaning": "thực thi, áp dụng luật",
  "sentence": "Inspectors enforce workplace safety standards.",
  "translation": "Thanh tra viên thực thi các tiêu chuẩn an toàn."
}, {
  "id": "environment_13",
  "deck": "environment",
  "pos": "adj",
  "word": "mandatory",
  "ipa": "/ˈmændətɔːri/",
  "meaning": "bắt buộc",
  "sentence": "Recycling sorting is mandatory in this office.",
  "translation": "Phân loại rác tái chế là bắt buộc ở văn phòng này."
}, {
  "id": "environment_14",
  "deck": "environment",
  "pos": "n",
  "word": "conservation",
  "ipa": "/ˌkɑːnsərˈveɪʃən/",
  "meaning": "sự bảo tồn, tiết kiệm",
  "sentence": "Water conservation lowers monthly utility bills.",
  "translation": "Tiết kiệm nước giúp giảm hóa đơn hằng tháng."
}, {
  "id": "environment_15",
  "deck": "environment",
  "pos": "n",
  "word": "pollution",
  "ipa": "/pəˈluːʃən/",
  "meaning": "ô nhiễm",
  "sentence": "Filters help reduce air pollution from plants.",
  "translation": "Bộ lọc giúp giảm ô nhiễm không khí từ nhà máy."
}, {
  "id": "environment_16",
  "deck": "environment",
  "pos": "adj",
  "word": "eco-friendly",
  "ipa": "/ˌiːkoʊ ˈfrendli/",
  "meaning": "thân thiện với môi trường",
  "sentence": "Switch to eco-friendly paper cups.",
  "translation": "Chuyển sang dùng cốc giấy thân thiện môi trường."
}, {
  "id": "environment_17",
  "deck": "environment",
  "pos": "n",
  "word": "standard",
  "ipa": "/ˈstændərd/",
  "meaning": "tiêu chuẩn",
  "sentence": "Products must meet international safety standards.",
  "translation": "Sản phẩm phải đạt tiêu chuẩn an toàn quốc tế."
}, {
  "id": "environment_18",
  "deck": "environment",
  "pos": "v",
  "word": "dispose",
  "ipa": "/dɪˈspoʊz/",
  "meaning": "vứt bỏ, xử lý rác",
  "sentence": "Dispose of used batteries in the special bin.",
  "translation": "Bỏ pin đã qua sử dụng vào thùng rác chuyên dụng."
}, {
  "id": "environment_19",
  "deck": "environment",
  "pos": "n",
  "word": "guideline",
  "ipa": "/ˈɡaɪdlaɪn/",
  "meaning": "hướng dẫn quy chuẩn",
  "sentence": "Follow these guidelines when using lab tools.",
  "translation": "Làm theo hướng dẫn này khi dùng thiết bị phòng lab."
}, {
  "id": "environment_20",
  "deck": "environment",
  "pos": "v",
  "word": "comply",
  "ipa": "/kəmˈplaɪ/",
  "meaning": "tuân theo",
  "sentence": "All vendors must comply with labor laws.",
  "translation": "Mọi nhà cung cấp phải tuân theo luật lao động."
},
// Mua sắm & bảo hành (20 từ)
{
  "id": "shopping_1",
  "deck": "shopping",
  "pos": "n",
  "word": "warranty",
  "ipa": "/ˈwɔːrənti/",
  "meaning": "giấy/chế độ bảo hành",
  "sentence": "This laptop includes a two-year warranty.",
  "translation": "Chiếc laptop này đi kèm bảo hành hai năm."
}, {
  "id": "shopping_2",
  "deck": "shopping",
  "pos": "n/v",
  "word": "refund",
  "ipa": "/ˈriːfʌnd/",
  "meaning": "hoàn tiền",
  "sentence": "You can request a full refund within 14 days.",
  "translation": "Bạn có thể yêu cầu hoàn tiền 100% trong 14 ngày."
}, {
  "id": "shopping_3",
  "deck": "shopping",
  "pos": "v/n",
  "word": "exchange",
  "ipa": "/ɪksˈtʃeɪndʒ/",
  "meaning": "đổi hàng",
  "sentence": "Exchange unworn clothes for a different size.",
  "translation": "Đổi quần áo chưa mặc sang kích cỡ khác."
}, {
  "id": "shopping_4",
  "deck": "shopping",
  "pos": "n",
  "word": "receipt",
  "ipa": "/rɪˈsiːt/",
  "meaning": "hóa đơn mua hàng",
  "sentence": "Bring the original receipt to return an item.",
  "translation": "Mang theo hóa đơn gốc để trả lại hàng."
}, {
  "id": "shopping_5",
  "deck": "shopping",
  "pos": "n",
  "word": "cashier",
  "ipa": "/kæˈʃɪr/",
  "meaning": "nhân viên thu ngân",
  "sentence": "Pay for your groceries at the cashier.",
  "translation": "Thanh toán đồ tạp hóa tại quầy thu ngân."
}, {
  "id": "shopping_6",
  "deck": "shopping",
  "pos": "n",
  "word": "checkout",
  "ipa": "/ˈtʃekaʊt/",
  "meaning": "quầy thanh toán",
  "sentence": "Apply the promo code at checkout.",
  "translation": "Nhập mã khuyến mãi tại bước thanh toán."
}, {
  "id": "shopping_7",
  "deck": "shopping",
  "pos": "n",
  "word": "price tag",
  "ipa": "/praɪs tæɡ/",
  "meaning": "nhãn giá",
  "sentence": "Check the price tag before going to the counter.",
  "translation": "Kiểm tra nhãn giá trước khi ra quầy."
}, {
  "id": "shopping_8",
  "deck": "shopping",
  "pos": "n",
  "word": "bargain",
  "ipa": "/ˈbɑːrɡən/",
  "meaning": "món hời, mặc cả",
  "sentence": "These winter boots were a real bargain!",
  "translation": "Đôi bốt mùa đông này đúng là một món hời!"
}, {
  "id": "shopping_9",
  "deck": "shopping",
  "pos": "adj",
  "word": "defective",
  "ipa": "/dɪˈfektɪv/",
  "meaning": "bị lỗi, hư hỏng",
  "sentence": "They replaced the defective charger for free.",
  "translation": "Họ đã đổi miễn phí bộ sạc bị lỗi."
}, {
  "id": "shopping_10",
  "deck": "shopping",
  "pos": "n",
  "word": "store credit",
  "ipa": "/stɔːr ˈkredɪt/",
  "meaning": "phiếu mua hàng hoàn trả",
  "sentence": "Without a receipt, we only offer store credit.",
  "translation": "Không có hóa đơn, chúng tôi chỉ hoàn bằng phiếu mua hàng."
}, {
  "id": "shopping_11",
  "deck": "shopping",
  "pos": "n",
  "word": "voucher",
  "ipa": "/ˈvaʊtʃər/",
  "meaning": "phiếu giảm giá",
  "sentence": "Use this $10 voucher on your next visit.",
  "translation": "Dùng phiếu giảm giá 10 đô này cho lần ghé sau."
}, {
  "id": "shopping_12",
  "deck": "shopping",
  "pos": "n",
  "word": "fitting room",
  "ipa": "/ˈfɪtɪŋ ruːm/",
  "meaning": "phòng thử đồ",
  "sentence": "Try on the jacket in the fitting room.",
  "translation": "Thử chiếc áo khoác trong phòng thử đồ."
}, {
  "id": "shopping_13",
  "deck": "shopping",
  "pos": "adj",
  "word": "in stock",
  "ipa": "/ɪn stɑːk/",
  "meaning": "còn hàng trong kho",
  "sentence": "The white sneakers are currently in stock.",
  "translation": "Đôi giày thể thao trắng hiện đang còn hàng."
}, {
  "id": "shopping_14",
  "deck": "shopping",
  "pos": "adj",
  "word": "out of stock",
  "ipa": "/aʊt əv stɑːk/",
  "meaning": "hết hàng",
  "sentence": "Sorry, size M is temporarily out of stock.",
  "translation": "Xin lỗi, cỡ M tạm thời đã hết hàng."
}, {
  "id": "shopping_15",
  "deck": "shopping",
  "pos": "n",
  "word": "coupon",
  "ipa": "/ˈkuːpɑːn/",
  "meaning": "phiếu ưu đãi",
  "sentence": "Clip this coupon for 20% off coffee.",
  "translation": "Cắt phiếu ưu đãi này để được giảm 20% cà phê."
}, {
  "id": "shopping_16",
  "deck": "shopping",
  "pos": "n",
  "word": "aisle",
  "ipa": "/aɪl/",
  "meaning": "lối đi giữa các kệ hàng",
  "sentence": "Coffee and tea are in aisle five.",
  "translation": "Cà phê và trà nằm ở lối đi số năm."
}, {
  "id": "shopping_17",
  "deck": "shopping",
  "pos": "n",
  "word": "retailer",
  "ipa": "/ˈriːteɪlər/",
  "meaning": "nhà bán lẻ",
  "sentence": "Contact the retailer for warranty service.",
  "translation": "Liên hệ nhà bán lẻ để được bảo hành."
}, {
  "id": "shopping_18",
  "deck": "shopping",
  "pos": "v",
  "word": "browse",
  "ipa": "/braʊz/",
  "meaning": "xem qua, lướt xem hàng",
  "sentence": "Feel free to browse around the showroom.",
  "translation": "Cứ thoải mái dạo xem quanh phòng trưng bày."
}, {
  "id": "shopping_19",
  "deck": "shopping",
  "pos": "n",
  "word": "cart",
  "ipa": "/kɑːrt/",
  "meaning": "xe đẩy hàng / giỏ hàng",
  "sentence": "Add the items to your online shopping cart.",
  "translation": "Thêm sản phẩm vào giỏ hàng trực tuyến."
}, {
  "id": "shopping_20",
  "deck": "shopping",
  "pos": "n",
  "word": "customer service",
  "ipa": "/ˈkʌstəmər ˈsɜːrvɪs/",
  "meaning": "chăm sóc khách hàng",
  "sentence": "Call customer service for order assistance.",
  "translation": "Gọi chăm sóc khách hàng để được hỗ trợ đơn hàng."
},
// Từ nối & trạng từ hay gặp (35 từ)
{
  "id": "connectors_1",
  "deck": "connectors",
  "pos": "adv",
  "word": "however",
  "ipa": "/haʊˈevər/",
  "meaning": "tuy nhiên",
  "sentence": "The hotel was small; however, it was very clean.",
  "translation": "Khách sạn nhỏ; tuy nhiên, nó rất sạch sẽ."
}, {
  "id": "connectors_2",
  "deck": "connectors",
  "pos": "adv",
  "word": "therefore",
  "ipa": "/ˈðerfɔːr/",
  "meaning": "do đó, vì vậy",
  "sentence": "Sales rose sharply; therefore, we hired more staff.",
  "translation": "Doanh số tăng mạnh; vì vậy, chúng tôi tuyển thêm người."
}, {
  "id": "connectors_3",
  "deck": "connectors",
  "pos": "adv",
  "word": "moreover",
  "ipa": "/mɔːrˈoʊvər/",
  "meaning": "hơn nữa, vả lại",
  "sentence": "The plan is cheap; moreover, it saves time.",
  "translation": "Kế hoạch này rẻ; hơn nữa, nó còn tiết kiệm thời gian."
}, {
  "id": "connectors_4",
  "deck": "connectors",
  "pos": "phr",
  "word": "in addition",
  "ipa": "/ɪn əˈdɪʃən/",
  "meaning": "ngoài ra, thêm vào đó",
  "sentence": "In addition, all members receive free guides.",
  "translation": "Thêm vào đó, tất cả thành viên nhận tài liệu miễn phí."
}, {
  "id": "connectors_5",
  "deck": "connectors",
  "pos": "prep",
  "word": "due to",
  "ipa": "/duː tuː/",
  "meaning": "do, bởi vì (+ danh từ)",
  "sentence": "The game was delayed due to heavy rain.",
  "translation": "Trận đấu bị hoãn do mưa lớn."
}, {
  "id": "connectors_6",
  "deck": "connectors",
  "pos": "adv",
  "word": "furthermore",
  "ipa": "/ˌfɜːrðərˈmɔːr/",
  "meaning": "hơn thế nữa",
  "sentence": "Furthermore, the warranty covers spare parts.",
  "translation": "Hơn thế nữa, bảo hành còn bao gồm cả phụ tùng."
}, {
  "id": "connectors_7",
  "deck": "connectors",
  "pos": "adv",
  "word": "meanwhile",
  "ipa": "/ˈmiːnwaɪl/",
  "meaning": "trong khi đó",
  "sentence": "Meanwhile, the team prepared the presentation.",
  "translation": "Trong khi đó, cả nhóm đã chuẩn bị bài thuyết trình."
}, {
  "id": "connectors_8",
  "deck": "connectors",
  "pos": "adv",
  "word": "consequently",
  "ipa": "/ˈkɑːnsɪkwentli/",
  "meaning": "kết quả là, hậu quả là",
  "sentence": "He missed the bus; consequently, he arrived late.",
  "translation": "Anh ấy lỡ xe buýt; kết quả là anh ấy đến muộn."
}, {
  "id": "connectors_9",
  "deck": "connectors",
  "pos": "adv",
  "word": "nevertheless",
  "ipa": "/ˌnevərðəˈles/",
  "meaning": "tuy vậy, dù sao đi nữa",
  "sentence": "It was raining; nevertheless, we went hiking.",
  "translation": "Trời đang mưa; tuy vậy, chúng tôi vẫn đi leo núi."
}, {
  "id": "connectors_10",
  "deck": "connectors",
  "pos": "prep",
  "word": "despite",
  "ipa": "/dɪˈspaɪt/",
  "meaning": "mặc dù (+ danh từ/V-ing)",
  "sentence": "Despite the noise, she finished her report.",
  "translation": "Mặc dù ồn ào, cô ấy vẫn hoàn thành báo cáo."
}, {
  "id": "connectors_11",
  "deck": "connectors",
  "pos": "conj",
  "word": "although",
  "ipa": "/ɔːlˈðoʊ/",
  "meaning": "mặc dù (+ mệnh đề)",
  "sentence": "Although it was late, he kept practicing.",
  "translation": "Mặc dù đã muộn, anh ấy vẫn tiếp tục luyện tập."
}, {
  "id": "connectors_12",
  "deck": "connectors",
  "pos": "prep",
  "word": "because of",
  "ipa": "/bɪˈkɑːz əv/",
  "meaning": "bởi vì (+ danh từ)",
  "sentence": "We stayed indoors because of the storm.",
  "translation": "Chúng tôi ở trong nhà bởi vì cơn bão."
}, {
  "id": "connectors_13",
  "deck": "connectors",
  "pos": "phr",
  "word": "as a result",
  "ipa": "/æz ə rɪˈzʌlt/",
  "meaning": "kết quả là",
  "sentence": "She studied daily; as a result, her score jumped.",
  "translation": "Cô ấy học mỗi ngày; kết quả là điểm số tăng vọt."
}, {
  "id": "connectors_14",
  "deck": "connectors",
  "pos": "phr",
  "word": "on the other hand",
  "ipa": "/ɑːn ði ˈʌðər hænd/",
  "meaning": "mặt khác",
  "sentence": "On the other hand, renting gives more flexibility.",
  "translation": "Mặt khác, thuê nhà mang lại sự linh hoạt hơn."
}, {
  "id": "connectors_15",
  "deck": "connectors",
  "pos": "phr",
  "word": "for instance",
  "ipa": "/fɔːr ˈɪnstəns/",
  "meaning": "ví dụ như",
  "sentence": "Learn action verbs, for instance, pull and push.",
  "translation": "Học các động từ hành động, ví dụ như kéo và đẩy."
}, {
  "id": "connectors_16",
  "deck": "connectors",
  "pos": "phr",
  "word": "in contrast",
  "ipa": "/ɪn ˈkɑːntræst/",
  "meaning": "trái lại, ngược lại",
  "sentence": "In contrast, online courses cost much less.",
  "translation": "Ngược lại, các khóa học trực tuyến rẻ hơn nhiều."
}, {
  "id": "connectors_17",
  "deck": "connectors",
  "pos": "adv",
  "word": "eventually",
  "ipa": "/ɪˈventʃuəli/",
  "meaning": "cuối cùng thì",
  "sentence": "Eventually, everyone mastered the 39 words.",
  "translation": "Cuối cùng thì ai cũng thuộc nằm lòng 39 từ."
}, {
  "id": "connectors_18",
  "deck": "connectors",
  "pos": "adv",
  "word": "approximately",
  "ipa": "/əˈprɑːksɪmətli/",
  "meaning": "xấp xỉ, khoảng",
  "sentence": "The trip takes approximately two hours.",
  "translation": "Chuyến đi mất khoảng hai tiếng."
}, {
  "id": "connectors_19",
  "deck": "connectors",
  "pos": "adv",
  "word": "immediately",
  "ipa": "/ɪˈmiːdiətli/",
  "meaning": "ngay lập tức",
  "sentence": "Please reply to this email immediately.",
  "translation": "Vui lòng trả lời email này ngay lập tức."
}, {
  "id": "connectors_20",
  "deck": "connectors",
  "pos": "adv",
  "word": "frequently",
  "ipa": "/ˈfriːkwəntli/",
  "meaning": "thường xuyên",
  "sentence": "These connectors appear frequently in TOEIC.",
  "translation": "Những từ nối này xuất hiện thường xuyên trong TOEIC."
}, {
  "id": "connectors_21",
  "deck": "connectors",
  "pos": "adv",
  "word": "occasionally",
  "ipa": "/əˈkeɪʒənəli/",
  "meaning": "thỉnh thoảng",
  "sentence": "We occasionally hold team lunches on Friday.",
  "translation": "Thỉnh thoảng chúng tôi tổ chức ăn trưa nhóm vào thứ Sáu."
}, {
  "id": "connectors_22",
  "deck": "connectors",
  "pos": "adv",
  "word": "significantly",
  "ipa": "/sɪɡˈnɪfɪkəntli/",
  "meaning": "đáng kể",
  "sentence": "Reading daily improved his vocabulary significantly.",
  "translation": "Đọc hằng ngày giúp vốn từ của anh ấy tăng đáng kể."
}, {
  "id": "connectors_23",
  "deck": "connectors",
  "pos": "adv",
  "word": "previously",
  "ipa": "/ˈpriːviəsli/",
  "meaning": "trước đây",
  "sentence": "She previously worked at a global bank.",
  "translation": "Trước đây cô ấy từng làm ở một ngân hàng toàn cầu."
}, {
  "id": "connectors_24",
  "deck": "connectors",
  "pos": "adv",
  "word": "currently",
  "ipa": "/ˈkɜːrəntli/",
  "meaning": "hiện tại",
  "sentence": "We are currently updating the website.",
  "translation": "Hiện tại chúng tôi đang cập nhật trang web."
}, {
  "id": "connectors_25",
  "deck": "connectors",
  "pos": "adv",
  "word": "apparently",
  "ipa": "/əˈpærəntli/",
  "meaning": "rõ ràng là, hình như",
  "sentence": "Apparently, the meeting room has been moved.",
  "translation": "Hình như phòng họp đã được chuyển sang chỗ khác."
}, {
  "id": "connectors_26",
  "deck": "connectors",
  "pos": "adv",
  "word": "regardless",
  "ipa": "/rɪˈɡɑːrdləs/",
  "meaning": "bất kể, dù thế nào",
  "sentence": "We will launch on time regardless of delays.",
  "translation": "Chúng tôi sẽ ra mắt đúng hạn bất kể chậm trễ."
}, {
  "id": "connectors_27",
  "deck": "connectors",
  "pos": "phr",
  "word": "in order to",
  "ipa": "/ɪn ˈɔːrdər tuː/",
  "meaning": "để mà (+ V nguyên mẫu)",
  "sentence": "Review flashcards daily in order to remember.",
  "translation": "Ôn flashcard hằng ngày để ghi nhớ lâu hơn."
}, {
  "id": "connectors_28",
  "deck": "connectors",
  "pos": "phr",
  "word": "so that",
  "ipa": "/soʊ ðæt/",
  "meaning": "để cho (+ mệnh đề)",
  "sentence": "Speak clearly so that everyone understands.",
  "translation": "Nói rõ ràng để mọi người đều hiểu."
}, {
  "id": "connectors_29",
  "deck": "connectors",
  "pos": "conj",
  "word": "unless",
  "ipa": "/ənˈles/",
  "meaning": "trừ khi, nếu không",
  "sentence": "Do not submit unless you checked all items.",
  "translation": "Đừng nộp trừ khi bạn đã kiểm tra hết các mục."
}, {
  "id": "connectors_30",
  "deck": "connectors",
  "pos": "conj",
  "word": "whereas",
  "ipa": "/ˌwerˈæz/",
  "meaning": "trong khi (so sánh đối lập)",
  "sentence": "Train A is express, whereas Train B stops often.",
  "translation": "Tàu A là tàu nhanh, trong khi tàu B dừng nhiều trạm."
}, {
  "id": "connectors_31",
  "deck": "connectors",
  "pos": "adv",
  "word": "similarly",
  "ipa": "/ˈsɪmələrli/",
  "meaning": "tương tự như vậy",
  "sentence": "Similarly, the second branch saw higher sales.",
  "translation": "Tương tự như vậy, chi nhánh thứ hai cũng tăng doanh số."
}, {
  "id": "connectors_32",
  "deck": "connectors",
  "pos": "adv",
  "word": "specifically",
  "ipa": "/spəˈsɪfɪkli/",
  "meaning": "cụ thể là",
  "sentence": "This guide is designed specifically for beginners.",
  "translation": "Tài liệu này thiết kế cụ thể cho người mới bắt đầu."
}, {
  "id": "connectors_33",
  "deck": "connectors",
  "pos": "adv",
  "word": "gradually",
  "ipa": "/ˈɡrædʒuəli/",
  "meaning": "dần dần, từ từ",
  "sentence": "Your listening skills will gradually improve.",
  "translation": "Kỹ năng nghe của bạn sẽ dần dần cải thiện."
}, {
  "id": "connectors_34",
  "deck": "connectors",
  "pos": "phr",
  "word": "in conclusion",
  "ipa": "/ɪn kənˈkluːʒən/",
  "meaning": "tóm lại, kết luận lại",
  "sentence": "In conclusion, consistent practice brings success.",
  "translation": "Tóm lại, luyện tập đều đặn mang lại thành công."
}, {
  "id": "connectors_35",
  "deck": "connectors",
  "pos": "adv",
  "word": "accordingly",
  "ipa": "/əˈkɔːrdɪŋli/",
  "meaning": "theo đó, cho phù hợp",
  "sentence": "Read the rules and adjust your plan accordingly.",
  "translation": "Đọc quy định và điều chỉnh kế hoạch cho phù hợp."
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
  const [searchAllDecks, setSearchAllDecks] = useState(true);
  const deckLabelMap = useMemo(() => {
    const map = {};
    DECK_LIST.forEach(d => {
      map[d.id] = d.label;
    });
    return map;
  }, []);
  const filteredTableWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const source = q && searchAllDecks ? allVocab : deckWords;
    return source.filter(w => {
      if (tableFilter === 'mastered' && !masteredWords.has(w.id)) return false;
      if (tableFilter === 'unmastered' && masteredWords.has(w.id)) return false;
      if (!q) return true;
      const deckName = (deckLabelMap[w.deck] || '').toLowerCase();
      return w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q) || w.ipa && w.ipa.toLowerCase().includes(q) || w.sentence && w.sentence.toLowerCase().includes(q) || deckName.includes(q);
    });
  }, [allVocab, deckWords, searchQuery, searchAllDecks, tableFilter, masteredWords, deckLabelMap]);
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
      className: `relative p-3.5 rounded-2xl border transition-all text-left overflow-hidden ${isSelected ? 'border-indigo-500 shadow-lg shadow-indigo-500/20 bg-gradient-to-b from-indigo-500/15 to-transparent scale-[1.02]' : darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`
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
    placeholder: "T\xECm theo t\u1EEB, ngh\u0129a Vi\u1EC7t, IPA ho\u1EB7c t\xEAn ch\u1EE7 \u0111\u1EC1...",
    className: `w-full pl-9 pr-3 py-2 rounded-xl border text-xs sm:text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-300'}`
  })), /*#__PURE__*/React.createElement("label", {
    className: "flex items-center gap-1.5 text-xs font-semibold cursor-pointer select-none px-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: searchAllDecks,
    onChange: e => setSearchAllDecks(e.target.checked),
    className: "rounded accent-indigo-500"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, "T\xECm to\xE0n b\u1ED9 ", allVocab.length, " t\u1EEB")), /*#__PURE__*/React.createElement("div", {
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
    }, w.pos), deckLabelMap[w.deck] && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 font-medium"
    }, deckLabelMap[w.deck])), w.note && /*#__PURE__*/React.createElement("div", {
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