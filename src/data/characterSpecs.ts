import type {
  CharacterExpression,
  CharacterId,
  CharacterVisualSpec,
  LanguageCode,
} from '../types';

function l(
  id: string,
  su: string,
  en: string,
  ru: string,
  zh: string,
  ja: string,
  ko: string,
): Record<LanguageCode, string> {
  return {id, su, en, ar: en, ru, zh, ja, ko};
}

export const EXPRESSION_ORDER: readonly CharacterExpression[] = [
  'santai',
  'satir',
  'serius',
  'kaget',
  'waspada',
];

export const EXPRESSION_LABELS: Record<
  CharacterExpression,
  Record<LanguageCode, string>
> = {
  santai: l('Santai', 'Santai', 'Relaxed', 'Спокойно', '轻松', 'リラックス', '여유'),
  satir: l('Satir', 'Satir', 'Satirical', 'Сатира', '讽刺', '風刺', '풍자'),
  serius: l('Serius', 'Serius', 'Focused', 'Серьёзно', '严肃', '真剣', '진지'),
  kaget: l('Kaget', 'Reuwas', 'Shocked', 'Шок', '惊讶', '驚き', '놀람'),
  waspada: l('Waspada', 'Waspada', 'Vigilant', 'Бдительность', '警惕', '警戒', '경계'),
};

export const VISUAL_STYLE_PALETTE = [
  {name: 'Biru Elektrik', hex: '#1864D9'},
  {name: 'Biru Tua Parlemen', hex: '#0F2B5B'},
  {name: 'Emas Integritas', hex: '#D99B16'},
  {name: 'Putih Sejuk Kebiruan', hex: '#F0F6FC'},
  {name: 'Aksen Oranye', hex: '#F97316'},
] as const;

export const VISUAL_STYLE_ANCHOR_TEXT: Record<LanguageCode, string> = l(
  'Patokan Visual: "Kelas Santai Pak Guru A Idan" — Ilustrasi 2D Semi-Realistis (Cel-Shaded) & Maskot Kartun Ekspresif · Palet Biru Tua/Elektrik, Emas, Putih Sejuk Kebiruan & Oranye · Latar Rak Buku Hidup.',
  'Patokan Visual: "Kelas Santai Pak Guru A Idan" — Ilustrasi 2D Semi-Réalistis (Cel-Shaded) & Maskot Kartun Éksprésif · Palét Biru Tua/Éléktrik, Emas, Bodas Tiis & Oranyeu.',
  'Visual Benchmark: "Kelas Santai Pak Guru A Idan" — Semi-Realistic 2D Cel-Shaded Illustration & Expressive Cartoon Mascots · Deep/Electric Blue, Gold, Cool Bluish-White & Orange Palette · Lively Bookshelf Classroom.',
  'Визуальный эталон: «Kelas Santai Pak Guru A Idan» — полуреалистичный 2D cel-shading и выразительные маскоты · Глубокий синий, золото, холодный бело-голубой и оранжевый · Живой класс с книжными полками.',
  '视觉基准：“Kelas Santai Pak Guru A Idan”——2D半写实赛璐璐插画与表情丰富的卡通吉祥物 · 深蓝/电光蓝、金色、冰白蓝与橙色点缀 · 充满生机的书架教室背景。',
  'ビジュアル基準：「Kelas Santai Pak Guru A Idan」— 2Dセミリアル・セルシェーディング＆表現豊かなカートゥーンマスコット・ディープブルー、ゴールド、クールアイスホワイト、オレンジ配色・本棚のある教室背景。',
  '시각 기준: "Kelas Santai Pak Guru A Idan" — 2D 세미 리얼리즘 셀 셰이딩 일러스트 & 생동감 있는 카툰 마스코트 · 딥/일렉트릭 블루, 골드, 쿨 아이스 화이트, 오렌지 포인트 · 책장이 가득한 교실 배경.',
);

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Cel-shaded 2D SVG portraits for secondary cast (Asep Wacana & Kogoro Mouri)
export const ASEP_WACANA_SVG = svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 480">
  <rect width="360" height="480" fill="#E8F1FC"/>
  <path d="M56 480 C66 338 106 306 180 306 C254 306 294 338 304 480 Z" fill="#4C1D95" stroke="#0B1B30" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M56 480 C66 355 96 322 142 312 L152 480 Z" fill="#6D28D9" opacity="0.72"/>
  <path d="M142 308 L180 418 L218 308 Z" fill="#F0F6FC" stroke="#0B1B30" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M171 320 L189 320 L196 426 L180 444 L164 426 Z" fill="#F97316" stroke="#0B1B30" stroke-width="4" stroke-linejoin="round"/>
  <path d="M156 248 L204 248 L208 312 L180 326 L152 312 Z" fill="#EBB995" stroke="#0B1B30" stroke-width="5"/>
  <path d="M156 266 Q180 286 204 266 L204 252 L156 252 Z" fill="#C98D68" opacity="0.65"/>
  <path d="M116 172 C116 110 144 90 180 90 C216 90 244 110 244 172 C244 226 216 266 180 268 C144 266 116 226 116 172 Z" fill="#F7D3B5" stroke="#0B1B30" stroke-width="5.5"/>
  <path d="M119 182 C122 224 148 260 180 264 C162 250 140 220 132 180 Z" fill="#DFAA86" opacity="0.65"/>
  <path d="M108 164 C106 96 146 64 196 68 C242 72 258 114 250 168 C236 128 214 112 178 114 C146 116 124 134 108 164 Z" fill="#1E293B" stroke="#0B1B30" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M138 88 C166 74 206 78 228 96" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <path d="M138 164 Q152 154 166 162" fill="none" stroke="#0B1B30" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M194 160 Q210 150 224 160" fill="none" stroke="#0B1B30" stroke-width="4.5" stroke-linecap="round"/>
  <ellipse cx="154" cy="180" rx="9" ry="7" fill="#FFFFFF" stroke="#0B1B30" stroke-width="2.5"/>
  <ellipse cx="206" cy="180" rx="9" ry="7" fill="#FFFFFF" stroke="#0B1B30" stroke-width="2.5"/>
  <circle cx="155" cy="180" r="4.5" fill="#0B1B30"/>
  <circle cx="207" cy="180" r="4.5" fill="#0B1B30"/>
  <path d="M178 182 L184 202 L173 206" fill="none" stroke="#0B1B30" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M156 222 Q184 240 210 214" fill="none" stroke="#0B1B30" stroke-width="4.8" stroke-linecap="round"/>
  <path d="M270 302 L306 236 L326 246 L296 322 Z" fill="#F7D3B5" stroke="#0B1B30" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="316" cy="236" r="16" fill="#D99B16" stroke="#0B1B30" stroke-width="4"/>
</svg>`);

export const KOGORO_MOURI_SVG = svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 480">
  <rect width="360" height="480" fill="#E8F1FC"/>
  <path d="M54 480 C62 338 106 306 180 306 C254 306 298 338 306 480 Z" fill="#0F2B5B" stroke="#0B1B30" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M68 480 L108 320 L146 314 L150 480 Z" fill="#1864D9" opacity="0.65"/>
  <path d="M142 308 L180 416 L218 308 Z" fill="#F0F6FC" stroke="#0B1B30" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M170 322 L190 322 L197 412 L180 428 L163 412 Z" fill="#D99B16" stroke="#0B1B30" stroke-width="4" stroke-linejoin="round"/>
  <path d="M154 252 L206 252 L210 314 L180 328 L150 314 Z" fill="#E8B794" stroke="#0B1B30" stroke-width="5"/>
  <path d="M116 178 C116 124 144 106 180 106 C216 106 244 124 244 178 C244 228 214 266 180 268 C146 266 116 228 116 178 Z" fill="#F2C8A5" stroke="#0B1B30" stroke-width="5.5"/>
  <path d="M120 190 C124 228 148 260 180 264 C162 252 142 224 134 188 Z" fill="#D9A37C" opacity="0.65"/>
  <path d="M92 146 L268 146 L246 86 C224 72 136 72 114 86 Z" fill="#0F2B5B" stroke="#0B1B30" stroke-width="5.5" stroke-linejoin="round"/>
  <rect x="112" y="130" width="136" height="14" fill="#D99B16" stroke="#0B1B30" stroke-width="4"/>
  <ellipse cx="180" cy="146" rx="96" ry="12" fill="#1864D9" stroke="#0B1B30" stroke-width="5"/>
  <path d="M138 172 L166 178 M194 178 L222 172" stroke="#0B1B30" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="152" cy="190" rx="10" ry="7" fill="#FFFFFF" stroke="#0B1B30" stroke-width="2.5"/>
  <ellipse cx="208" cy="190" rx="10" ry="7" fill="#FFFFFF" stroke="#0B1B30" stroke-width="2.5"/>
  <circle cx="153" cy="190" r="4.5" fill="#0B1B30"/>
  <circle cx="207" cy="190" r="4.5" fill="#0B1B30"/>
  <path d="M179 186 L185 206 L173 210" fill="none" stroke="#0B1B30" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M148 224 Q180 212 212 224 Q196 232 180 226 Q164 232 148 224 Z" fill="#1E293B" stroke="#0B1B30" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M162 242 Q180 250 198 242" fill="none" stroke="#0B1B30" stroke-width="4" stroke-linecap="round"/>
</svg>`);

export const CHARACTER_VISUAL_SPECS: Record<CharacterId, CharacterVisualSpec> = {
  pak_idan: {
    id: 'pak_idan',
    nickname: 'Pak Guru A Idan (Patokan Utama)',
    artStyle: l(
      'Ilustrasi 2D Semi-Realistis (Cel-Shaded)',
      'Ilustrasi 2D Semi-Réalistis (Cel-Shaded)',
      '2D Semi-Realistic (Cel-Shaded)',
      '2D полуреализм (Cel-Shaded)',
      '2D 半写实赛璐璐风',
      '2D セミリアル・セルシェーディング',
      '2D 세미 리얼리즘 셀 셰이딩',
    ),
    costumeNotes: l(
      'Kacamata bingkai tipis, jas santai biru elektrik di atas kemeja putih sejuk kebiruan, pin emas kecil, gestur tangan luwes.',
      'Kacamata ipis, jas santai biru éléktrik, kaméja bodas tiis, pin emas leutik, sikep luwes.',
      'Sleek rectangular glasses, electric-blue casual blazer over cool ice-white shirt, gold lapel pin, expressive hand gestures.',
      'Очки, тёмно-синий пиджак, холодно-белая рубашка, золотой значок и живая жестикуляция.',
      '细框眼镜、电光蓝休闲西装、冰白色衬衫与金色胸针，手势自然舒展。',
      '細フレーム眼鏡、エレクトリックブルーのジャケット、クールホワイトのシャツ、ゴールドピン。',
      '슬림한 안경, 일렉트릭 블루 캐주얼 재킷, 쿨 아이스 화이트 셔츠, 골드 배지.',
    ),
    paletteHexes: ['#1864D9', '#D99B16', '#F0F6FC'],
    expressionCaptions: {
      santai: l(
        'Senyum tipis santai membuka obrolan tanpa slide.',
        'Imut santai muka obrolan tanpa slide.',
        'Warm relaxed smirk opening class with zero slides.',
        'Спокойная полуулыбка без скучных слайдов.',
        '淡定微笑，轻松开启无 PPT 课堂。',
        '穏やかな笑みでスライドなしの授業を開始。',
        '여유로운 미소로 슬라이드 없는 수업을 엽니다.',
      ),
      satir: l(
        'Alis terangkat tajam menyindir drama panggung & janji manis.',
        'Halis naék nyindir drama panggung jeung jangji amis.',
        'Arching brow delivering dry satire on stage theatrics.',
        'Ироничный прищур в ответ на пустые лозунги.',
        '挑眉反讽舞台作秀与空洞口号。',
        '眉を上げて空虚なパフォーマンスを皮肉る。',
        '눈썹을 치켜올리며 허울뿐인 정치 쇼를 풍자합니다.',
      ),
      serius: l(
        'Tatapan tenang menyorot fakta anggaran & masa depan kerja.',
        'Ténjoan tenang nyorot fakta anggaran & gawé.',
        'Steady focused gaze breaking down real budgets & jobs.',
        'Сосредоточенный взгляд на цифрах и фактах.',
        '沉稳专注地剖析真实预算与就业现实。',
        '予算と雇用の現実を冷静に見据える眼差し。',
        '예산과 일자리의 현실을 차분히 짚어내는 눈빛.',
      ),
      kaget: l(
        'Tertegun melihat betapa cepatnya kelas fokus saat kata "gajian" disebut.',
        'Hookeun ningali sakelas langsung fokus barang kecap "gajian" disebut.',
        'Amused double-take when "payday" wakes the whole room.',
        'Удивлённая реакция на мгновенную тишину при слове «зарплата».',
        '听到“发薪”全班瞬间抬头时露出的会心惊讶。',
        '「給料日」の一言で全員が注目した瞬間の驚き顔。',
        '“급여”라는 말에 온 교실이 집중하자 놀라며 웃는 표정.',
      ),
      waspada: l(
        'Pesan penutup tegas: kerja benar, berkah gajian, tetap waras.',
        'Pesen panutup teges: gawé bener, berkah gajian, tetep éling.',
        'Firm closing reminder: honest craft, earned payday, stay sharp.',
        'Твёрдое напутствие: честный труд и ясный ум.',
        '坚定结语：踏实工作、体面领薪、保持清醒。',
        '誠実な仕事と誇りある給料日を説く締めの表情。',
        '성실한 일과 떳떳한 급여를 당부하는 단호한 표정.',
      ),
    },
  },
  kristoper_asnawi: {
    id: 'kristoper_asnawi',
    nickname: 'Si Oren',
    artStyle: l(
      'Maskot Kartun 2D Ekspresif',
      'Maskot Kartun 2D Éksprésif',
      'Expressive 2D Cartoon Mascot',
      'Выразительный 2D маскот',
      '2D 表现力卡通吉祥物',
      '2D 表現豊かなカートゥーンマスコット',
      '2D 생동감 카툰 마스코트',
    ),
    costumeNotes: l(
      'Hoodie oranye cerah berlis biru elektrik dan ikat kepala motif batik khas "Si Oren", energi positif & pragmatis.',
      'Hoodie oranyeu caang jeung iket sirah motif batik has "Si Oren", pinuh énérgi.',
      'Bright orange hoodie with electric-blue trim and Indonesian batik headband, high-energy mascot silhouette.',
      'Ярко-оранжевое худи с синей отделкой и батиковой повязкой на лбу.',
      '亮橙色卫衣配电光蓝滚边与印尼蜡染头带，活力满满。',
      '鮮やかなオレンジパーカーとバティック柄のハチマキ姿。',
      '선명한 오렌지 후디와 바틱 패턴 머리띠를 두른 마스코트.',
    ),
    paletteHexes: ['#F97316', '#1864D9', '#D99B16'],
    expressionCaptions: {
      santai: l(
        'Acungan jempol siap gerak bareng kawan sekelas.',
        'Jempol naék siap gerak bareng babaturan.',
        'Thumbs-up grin ready to rally the class.',
        'Бодрый жест «класс» и улыбка.',
        '竖起大拇指，元气满满准备出发。',
        '親指を立てて仲間を盛り上げる笑顔。',
        '엄지를 치켜세우며 반 친구들을 응원하는 미소.',
      ),
      satir: l(
        'Nyengir lebar menyentil tukang bikin jargon tanpa eksekusi.',
        'Seuri nyindir nu jago nyieun jargon tanpa aksi.',
        'Cheeky grin roasting buzzword collectors.',
        'Лукавая ухмылка над любителями пустых слов.',
        '咧嘴调侃只会造词不干实事的人。',
        '口だけ番長をニヤリとツッコむ表情。',
        '말만 앞세우는 사람들을 유쾌하게 꼬집는 웃음.',
      ),
      serius: l(
        'Menunjuk target aksi lapangan 7 hari tanpa drama.',
        'Nunjuk targét aksi lapangan 7 poé tanpa drama.',
        'Pointing squarely at the 7-day field action checklist.',
        'Чётко указывает на 7-дневный план действий.',
        '手指前方，聚焦7天可执行行动清单。',
        '7日間の実践アクションを指差す真剣モード。',
        '7일간의 현장 실행 체크리스트를 가리키는 진지한 자세.',
      ),
      kaget: l(
        'Mata membelalak kaget lihat angka pemborosan anggaran!',
        'Panon molotot kaget ningali angka boros anggaran!',
        'Cartoon wide-eyed shock spotting budget waste!',
        'Широко раскрытые глаза от цифр бюджета!',
        '看到预算浪费数字时瞪大双眼的卡通惊讶！',
        '無駄遣いの数字を見て目が飛び出る驚き！',
        '예산 낭비 수치를 보고 두 눈이 휘둥그레진 모습!',
      ),
      waspada: l(
        'Siaga sebelum tanda tangan kontrak & cek slip gaji.',
        'Siaga méméh néken kontrak & mariksa slip gaji.',
        'Alert mascot check before signing any contract.',
        'Внимательная проверка перед подписью контракта.',
        '签合同与核对薪资单前的警觉姿态。',
        '契約サイン前のチェックを促す警戒ポーズ。',
        '계약서 서명 전 꼼꼼히 따져보는 경계 포즈.',
      ),
    },
  },
  asep_sekelekton: {
    id: 'asep_sekelekton',
    nickname: 'Si Tengkorak',
    artStyle: l(
      'Maskot Kartun 2D Ekspresif (Humoris-Satir)',
      'Maskot Kartun 2D Éksprésif (Humoris-Satir)',
      'Expressive Satirical 2D Skeleton Mascot',
      'Сатирический 2D маскот-скелет',
      '2D 幽默讽刺骷髅吉祥物',
      '2D 風刺コメディ骨格マスコット',
      '2D 유머·풍자 해골 마스코트',
    ),
    costumeNotes: l(
      'Tengkorak kartun berjas biru tua rapi, dasi kupu-kupu emas-oranye, jari telunjuk terangkat untuk "Waspadalah, waspadalah!".',
      'Tangkorak kartun maké jas biru tua rapih, dasi kupu-kupu emas-oranyeu, jari nunjuk "Waspadalah!".',
      'Sharp navy tuxedo suit, gold-and-orange bow tie, expressive brow ridges and signature warning finger.',
      'Тёмно-синий смокинг, золотисто-оранжевая бабочка и фирменный жест предупреждения.',
      '笔挺深蓝礼服配金橙色领结，竖起食指幽默警示全场。',
      '紺タキシードに金オレンジの蝶ネクタイ、指を立てた決めポーズ。',
      '네이비 턱시도에 골드·오렌지 보타이를 매고 검지를 세운 시그니처 포즈.',
    ),
    paletteHexes: ['#0F2B5B', '#D99B16', '#F97316'],
    expressionCaptions: {
      santai: l(
        'Senyum tengkorak necis menikmati obrolan hangat kelas.',
        'Seuri tangkorak necis ngarasakeun obrolan kelas.',
        'Dapper skull grin enjoying the classroom banter.',
        'Обаятельная ухмылка джентльмена-скелета.',
        '绅士骷髅微笑旁听轻松课堂对话。',
        '蝶ネクタイ姿でリラックスして対話を見守る。',
        '깔끔한 턱시도 차림으로 여유롭게 수업을 지켜봅니다.',
      ),
      satir: l(
        'Tawa renyah menyindir janji politik yang gampang menguap.',
        'Seuri renyah nyindir jangji pulitik nu gampang leungit.',
        'Dry skeleton chuckle at vanishing campaign promises.',
        'Едкий смех над тающими обещаниями.',
        '对易碎空头支票报以幽默讽刺的骨架笑声。',
        '消える公約に皮肉な笑みを浮かべる。',
        '금세 증발하는 공약을 유쾌하게 비꼬는 웃음.',
      ),
      serius: l(
        'Menatap tajam potensi buzzer & manipulasi linimasa.',
        'Neuteup seukeut poténsi buzzer & manipulasi média.',
        'Locking onto astroturfing and social feed traps.',
        'Прицельный взгляд на сетевые манипуляции.',
        '锐利锁定水军话术与信息操纵陷阱。',
        '世論操作やフェイクの罠を鋭く見据える。',
        '여론 조작과 가짜 정보의 함정을 날카롭게 주시합니다.',
      ),
      kaget: l(
        'Rahang nyaris copot lihat alasan ngawur Detektif Kogoro!',
        'Rahang ampir coplok ningali alesan ngawur Detéktif Kogoro!',
        'Jaw-drop reaction to Kogoro’s outrageous deduction!',
        'Отпавшая челюсть от «дедукции» Когоро!',
        '听到毛利侦探离谱推理时下巴都要掉下来的表情！',
        '小五郎のトンデモ推理に顎が外れそうなリアクション！',
        '코고로 탐정의 엉뚱한 추리에 턱이 빠질 듯 놀란 표정!',
      ),
      waspada: l(
        'Klimaks legendaris: jari terangkat — "Waspadalah, waspadalah!"',
        'Klimaks légéndaris: curuk naék — "Waspadalah, waspadalah!"',
        'Signature climax: raised finger — "Waspadalah, waspadalah!"',
        'Фирменный финал: «Будьте бдительны, будьте бдительны!»',
        '经典压轴：食指高举——“Waspadalah, waspadalah!”',
        '伝説の決め台詞：「Waspadalah, waspadalah!（警戒せよ！）」',
        '시그니처 엔딩: “Waspadalah, waspadalah! (경계하라!)”',
      ),
    },
  },
  ainun: {
    id: 'ainun',
    nickname: 'Orkestrator 30 AI',
    artStyle: l(
      'Ilustrasi 2D Semi-Realistis (Cel-Shaded)',
      'Ilustrasi 2D Semi-Réalistis (Cel-Shaded)',
      '2D Semi-Realistic (Cel-Shaded)',
      '2D полуреализм (Cel-Shaded)',
      '2D 半写实赛璐璐风',
      '2D セミリアル・セルシェーディング',
      '2D 세미 리얼리즘 셀 셰이딩',
    ),
    costumeNotes: l(
      'Blazer biru elektrik di atas turtleneck putih sejuk kebiruan dengan jepit rambut geometris emas.',
      'Blazer biru éléktrik jeung jepit rambut géométri emas.',
      'Electric-blue jacket over cool-ice turtleneck with geometric gold hair clip.',
      'Синий блейзер, светлая водолазка и золотая заколка.',
      '电光蓝西装外套搭配冰白高领衫与几何金色发夹。',
      'エレクトリックブルーのジャケットとゴールドの髪飾り。',
      '일렉트릭 블루 재킷과 쿨 화이트 터틀넥, 골드 헤어핀.',
    ),
    paletteHexes: ['#1864D9', '#D99B16', '#F0F6FC'],
    expressionCaptions: {
      santai: l(
        'Tenang mengoordinasikan 30 AI spesialis di ruang kelas.',
        'Tenang ngoordinasikeun 30 AI spésialis.',
        'Calmly routing all 30 domain specialists.',
        'Спокойная координация 30 ИИ-специалистов.',
        '从容调度 30 位跨领域 AI 专家。',
        '30体のAIを穏やかに統括する笑顔。',
        '30명의 AI 전문가를 차분히 조율합니다.',
      ),
      satir: l(
        'Menyajikan fakta ironis dengan nada tenang yang menohok.',
        'Nepikeun fakta ironis ku nada tenang.',
        'Delivering razor-sharp irony in a calm tone.',
        'Спокойная подача убийственной иронии.',
        '以冷静语调抛出令人拍案的讽刺数据。',
        '冷静なトーンで鋭いアイロニーを提示。',
        '차분한 어조로 뼈 있는 팩트를 짚어줍니다.',
      ),
      serius: l(
        'Mode sintesis cepat untuk naskah, storyboard, dan verifikasi.',
        'Mode sintésis gancang pikeun naskah & storyboard.',
        'High-precision synthesis for scripts & storyboards.',
        'Точный синтез сценариев и раскадровок.',
        '高精度整合剧本、分镜与核查结论。',
        '台本と絵コンテを高精度に統合生成。',
        '대본과 스토리보드를 정밀하게 통합합니다.',
      ),
      kaget: l(
        'Menangkap anomali data yang terlewat oleh narasi populer.',
        'Nangkep anomali data nu kaliwat.',
        'Spotting a hidden data anomaly mid-debate.',
        'Обнаружение скрытой аномалии в данных.',
        '敏锐捕捉主流叙事遗漏的数据异常。',
        '議論の死角にあるデータ異常を瞬時に検知。',
        '대중 담론이 놓친 데이터 이상 징후를 포착합니다.',
      ),
      waspada: l(
        'Mengunci verifikasi sumber sebelum episode diproduksi.',
        'Ngonci vérifikasi sumber saméméh produksi.',
        'Locking source checks prior to video production.',
        'Финальная проверка источников перед выпуском.',
        '在视频制作前锁定全部信源核查。',
        '映像制作前にファクトチェックを完了。',
        '영상 제작 전 출처 검증을 최종 잠금합니다.',
      ),
    },
  },
  teteh_yoona: {
    id: 'teteh_yoona',
    nickname: 'Keuangan & Gajian',
    artStyle: l(
      'Ilustrasi 2D Semi-Realistis (Cel-Shaded)',
      'Ilustrasi 2D Semi-Réalistis (Cel-Shaded)',
      '2D Semi-Realistic (Cel-Shaded)',
      '2D полуреализм (Cel-Shaded)',
      '2D 半写实赛璐璐风',
      '2D セミリアル・セルシェーディング',
      '2D 세미 리얼리즘 셀 셰이딩',
    ),
    costumeNotes: l(
      'Kacamata bulat emas, kardigan biru-teal rapi, membawa Buku Besar/Ledger untuk kawal gajian tim.',
      'Kacamata buleud emas, kardigan biru-teal, mawa Buku Besar pikeun gajian tim.',
      'Round gold glasses, navy-teal cardigan, holding her gold-trimmed payroll ledger.',
      'Круглые золотые очки, сине-бирюзовый кардиган и гроссбух зарплат.',
      '金边圆框眼镜与蓝绿色针织开衫，手持烫金账本守护发薪日。',
      '丸い金縁メガネと紺ティールのカーディガン、給与台帳を手元に。',
      '금테 둥근 안경과 네이비·틸 카디건, 급여 원장을 든 모습.',
    ),
    paletteHexes: ['#0D9488', '#D99B16', '#F0F6FC'],
    expressionCaptions: {
      santai: l(
        'Senyum hangat saat kas tim aman dan jadwal gajian lancar.',
        'Imut haneut nalika kas aman jeung gajian lancar.',
        'Warm smile knowing team payroll is right on track.',
        'Тёплая улыбка: бюджет в порядке, зарплата вовремя.',
        '团队现金流稳健、发薪准时的安心微笑。',
        '予算健全・給料日バッチリの安心スマイル。',
        '팀 자금이 건전하고 급여 일정이 순조로울 때의 미소.',
      ),
      satir: l(
        'Menyentil anggaran seremonial yang kalah prioritas dari upah layak.',
        'Nyindir anggaran sérémonial nu éléh ku upah layak.',
        'Poking fun at flashy ceremonies beating real wages.',
        'Насмешка над показными тратами вместо реальных зарплат.',
        '辛辣调侃重排场轻薪酬的面子预算。',
        '中身より見栄え重視の予算をチクリと皮肉る。',
        '보여주기식 행사 예산이 정당한 급여보다 앞서는 현실을 꼬집습니다.',
      ),
      serius: l(
        'Audit baris per baris pengeluaran agar produksi berkelanjutan.',
        'Audit baris per baris sangkan produksi tuluy jalan.',
        'Line-by-line audit keeping production sustainable.',
        'Построчный аудит бюджета студии.',
        '逐行审计支出，确保内容制作可持续。',
        '制作継続のために収支を1行ずつ監査。',
        '지속 가능한 제작을 위해 예산을 한 줄씩 감사합니다.',
      ),
      kaget: l(
        'Kaget lihat usulan properti mahal tanpa hitungan ROI!',
        'Reuwas ningali usulan properti mahal tanpa itungan!',
        'Shocked by an unbudgeted prop request!',
        'Шок от лишних трат без расчёта!',
        '看到毫无预算测算的高价道具申请时惊呼！',
        '予算度外視の小道具リクエストにびっくり！',
        '예산 계산 없는 고가 소품 요청에 깜짝 놀란 모습!',
      ),
      waspada: l(
        'Pastikan hak gajian tim aman sebelum tutup buku!',
        'Pastikeun hak gajian tim aman méméh nutup buku!',
        'Protect team payday before closing the ledger!',
        'Защитите фонд зарплаты до закрытия отчёта!',
        '结账前务必守住团队发薪底线！',
        '締めの前にチームの給料日をしっかり死守！',
        '마감 전 팀원들의 급여 권리를 반드시 지킵니다!',
      ),
    },
  },
  asep_wacana: {
    id: 'asep_wacana',
    nickname: 'Juru Retorika',
    artStyle: l(
      'Ilustrasi 2D Cel-Shaded',
      'Ilustrasi 2D Cel-Shaded',
      '2D Cel-Shaded',
      '2D Cel-Shaded',
      '2D 赛璐璐插画',
      '2D セルシェーディング',
      '2D 셀 셰이딩',
    ),
    costumeNotes: l(
      'Jas ungu-biru dengan dasi oranye berani dan gaya panggung ekspresif.',
      'Jas wungu-biru jeung dasi oranyeu.',
      'Indigo-violet blazer with bold orange tie and orator stance.',
      'Индиго-пиджак и яркий оранжевый галстук.',
      '靛蓝西装搭配亮橙领带，极具辩论气场。',
      'インディゴのジャケットにオレンジネクタイ。',
      '인디고 재킷과 오렌지 넥타이 차림.',
    ),
    paletteHexes: ['#7C3AED', '#F97316', '#F0F6FC'],
    expressionCaptions: {
      santai: l('Siap memancing obrolan panas dengan candaan ringan.', 'Siap mancing obrolan ku guyon hampang.', 'Ready to spark banter with light humor.', 'Готов разжечь дискуссию шуткой.', '用轻松调侃引出犀利讨论。', '軽い冗談で議論の口火を切る。', '가벼운 농담으로 대화의 물꼬를 틉니다.'),
      satir: l('Menirukan gaya pidato bombastis untuk dikuliti bareng kelas.', 'Nirukeun gaya pidato bombastis.', 'Parodying bombastic speeches for the class.', 'Пародия на пафосные речи.', '模仿浮夸演讲腔调供全班拆解。', '大げさな演説を真似てツッコミ待ち。', '거창한 연설 투를 흉내 내며 풍자합니다.'),
      serius: l('Menyorot celah antara slogan manis dan realitas lapangan.', 'Nyorot celah antara slogan jeung kanyataan.', 'Highlighting the gap between slogans and reality.', 'Сравнение лозунгов с реальностью.', '对比动听口号与现实落差。', 'スローガンと現場のギャップを指摘。', '구호와 현장의 괴리를 짚습니다.'),
      kaget: l('Melongo dengar kelas langsung kompak soal dapur & gajian.', 'Molongo ngadéngé sakelas kompak soal gajian.', 'Stunned how fast "payday" united the room.', 'Ошеломлён реакцией класса на тему зарплаты.', '被“发薪”二字瞬间凝聚全班的威力震住。', '「給料日」への反応の速さに思わず仰天。', '“급여”라는 말에 모두가 집중하자 깜짝 놀랍니다.'),
      waspada: l('Ingatkan warga agar kebal terhadap retorika kosong.', 'Émutkeun warga sangkan kebal tina rétorika kosong.', 'Reminds viewers to stay immune to empty rhetoric.', 'Призывает не вестись на пустую риторику.', '提醒观众对空洞修辞保持免疫力。', '空虚なレトリックへの警戒を呼びかけ。', '빈 수사에 휘둘리지 말라고 일깨웁니다.'),
    },
  },
  kogoro_mouri: {
    id: 'kogoro_mouri',
    nickname: 'Detektif Spontan',
    artStyle: l(
      'Ilustrasi 2D Kartun Ekspresif',
      'Ilustrasi 2D Kartun Éksprésif',
      'Expressive 2D Cartoon',
      'Выразительный 2D мультстиль',
      '2D 表现力卡通风',
      '2D カートゥーン',
      '2D 카툰 일러스트',
    ),
    costumeNotes: l(
      'Topi fedora biru tua pita emas, jas klasik biru laut, dan kumis detektif komikal.',
      'Topi fedora biru tua pita emas, jas klasik, kumis detéktif.',
      'Navy fedora with gold band, classic blue suit, and comic detective mustache.',
      'Тёмно-синяя федора с золотой лентой и классические усы.',
      '深蓝金边礼帽配经典西装与喜剧小胡子。',
      '金リボン付き紺フェドラ帽と名探偵の口ひげ。',
      '골드 밴드 페도라 모자와 코믹한 탐정 콧수염.',
    ),
    paletteHexes: ['#0F2B5B', '#D99B16', '#F0F6FC'],
    expressionCaptions: {
      santai: l('Tertawa percaya diri sebelum melontarkan teori ajaib.', 'Seuri percaya diri méméh méré téori ajaib.', 'Confident laugh before dropping a wild theory.', 'Самоуверенный смех перед странной догадкой.', '抛出奇特推理前自信大笑。', '迷推理を披露する前の自信満々な笑顔。', '엉뚱한 추리를 내놓기 전 자신만만한 웃음.'),
      satir: l('Menyalahkan Wi-Fi lambat & kopi kurang gula sebagai kambing hitam.', 'Nyalahkeun Wi-Fi laun & kopi kurang gula.', 'Blaming slow Wi-Fi & unsweetened coffee for everything.', 'Во всём винит медленный Wi-Fi и несладкий кофе.', '把一切都甩锅给网速慢和咖啡不够甜。', '遅いWi-Fiと甘くないコーヒーのせいにする。', '느린 와이파이와 덜 단 커피 탓으로 돌립니다.'),
      serius: l('Berlagak menganalisis bukti di papan tulis.', 'Purah-purah nganalisis bukti di papan.', 'Pretending to scrutinize evidence on the board.', 'Делает вид, что изучает улики у доски.', '装模作样盯着黑板分析“线索”。', '黒板の証拠を深刻そうに眺めるフリ。', '칠판의 증거를 분석하는 척 진지해집니다.'),
      kaget: l('Tersentak saat Ainun langsung membantah teorinya dengan 30 AI!', 'Reuwas pas Ainun ngabantah téorina ku 30 AI!', 'Startled when Ainun debunks his hunch with 30 AIs!', 'Ошеломлён, когда Айнун опровергла его теорию!', '被 Ainun 用 30 位 AI 数据秒速打脸时的惊慌！', 'Ainunの30体AIに即座に論破されてタジタジ！', 'Ainun의 30 AI 데이터에 즉시 반박당해 당황합니다!'),
      waspada: l('Ikut angkat topi mengingatkan jangan asal percaya gosip.', 'Milu ngingetan ulah asal percaya kana gosip.', 'Tips his fedora: don’t fall for baseless rumors.', 'Приподнимает шляпу: не верьте слухам.', '扶帽提醒大家别轻信无根据的传言。', '帽子を押さえてデマへの警戒を呼びかけ。', '모자를 고쳐 쓰며 헛소문을 경계하라고 외칩니다.'),
    },
  },
};
