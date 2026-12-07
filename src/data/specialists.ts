import type {AiSpecialist, LanguageCode} from '../types';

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

/**
 * Ainun Superbrain: 30 domain-matched AI specialists across the team.
 * Includes #1 Ainun (Primary Orchestrator) and #2 Teteh Yoona (Finance & Payroll).
 */
export const AI_SPECIALISTS: readonly AiSpecialist[] = [
  {
    id: 'ainun-orchestrator',
    index: 1,
    code: 'SB-01',
    name: 'Ainun',
    division: 'orchestrator',
    isCoreLead: true,
    assignedCharacter: 'All Team / Pak Guru A Idan',
    accentColor: '#1864D9',
    role: l(
      'Orkestrator Utama Multi-AI',
      'Orkéstrator Utama Multi-AI',
      'Primary Multi-AI Orchestrator',
      'Главный оркестратор мульти-ИИ',
      '多AI主控协调官',
      'マルチAI統括オーケストレーター',
      '멀티 AI 메인 오케스트레이터',
    ),
    specialtySummary: l(
      'Menghubungkan 30 AI spesialis agar diskusi kelas tetap tajam, koheren, dan anti-apatis.',
      'Ngahijikeun 30 AI spésialis sangkan diskusi kelas tetep seukeut jeung anti-apatis.',
      'Routes context across all 30 specialists to keep class dialogue sharp and coherent.',
      'Связывает 30 ИИ-специалистов, сохраняя остроту и цельность дискуссии.',
      '统筹协调30位AI专家，确保课堂对话犀利连贯、拒绝冷漠。',
      '30体の専門AIを統括し、教室の対話を鋭く一貫性あるものに保ちます。',
      '30명의 AI 전문가를 조율해 교실 대화를 날카롭고 일관되게 이끕니다.',
    ),
  },
  {
    id: 'teteh-yoona',
    index: 2,
    code: 'SB-02',
    name: 'Teteh Yoona',
    division: 'finance',
    isCoreLead: true,
    assignedCharacter: 'Keuangan & Gajian Tim',
    accentColor: '#0D9488',
    role: l(
      'Spesialis Keuangan, Anggaran & Gajian',
      'Spésialis Kauangan, Anggaran & Gajian',
      'Finance, Budget & Payroll Specialist',
      'Специалист по финансам и зарплате',
      '财务、预算与发薪专家',
      '財務・予算・給与スペシャリスト',
      '재무·예산·급여 전문가',
    ),
    specialtySummary: l(
      'Mengawal transparansi kas, kelayakan proyek, dan jadwal gajian tim tanpa drama.',
      'Ngawal transparansi kas, anggaran proyék, sarta jadwal gajian tim tanpa drama.',
      'Audits cashflow, project feasibility, and timely team payroll with zero drama.',
      'Контролирует прозрачность бюджета и своевременную выплату зарплаты команде.',
      '严格把关现金流透明、项目预算与团队准时发薪。',
      'キャッシュフローの透明性、予算査定、そしてチームへの給与支払いを厳密に管理。',
      '자금 투명성과 프로젝트 예산, 팀 급여 일정을 빈틈없이 관리합니다.',
    ),
  },
  {
    id: 'sb-03-demograzy',
    index: 3,
    code: 'SB-03',
    name: 'Kira Parlemen',
    division: 'civic',
    assignedCharacter: 'Pak Guru A Idan',
    accentColor: '#2563EB',
    role: l('Analis Kebijakan & Parlemen', 'Analis Kawijakan & Parlemén', 'Parliament & Policy Analyst', 'Аналитик парламента', '议会与政策分析师', '議会・政策アナリスト', '의회·정책 분석가'),
    specialtySummary: l('Membedah drama legislatif menjadi bahasa warga biasa.', 'Ngabedah drama législatif jadi basa rahayat.', 'Translates legislative theater into plain civic reality.', 'Переводит парламентские дебаты на язык фактов.', '把议会戏剧拆解成普通人能懂的事实。', '議会のドラマを市民目線の言葉に翻訳します。', '의회 정치를 시민의 언어로 풀어냅니다.'),
  },
  {
    id: 'sb-04-satir',
    index: 4,
    code: 'SB-04',
    name: 'Raka Satira',
    division: 'media',
    assignedCharacter: 'Asep Wacana',
    accentColor: '#7C3AED',
    role: l('Arsitek Satir & Ironi', 'Arsiték Satir & Ironi', 'Satire & Irony Architect', 'Архитектор сатиры', '讽刺与反讽架构师', '風刺・アイロニー設計', '풍자·아이러니 설계자'),
    specialtySummary: l('Mengubah keresahan generasi muda jadi sindiran cerdas tanpa hoaks.', 'Ngarobah karesahan ngora jadi sindiran pinter.', 'Turns youth frustration into razor-sharp, fact-checked satire.', 'Превращает тревоги в умную сатиру без фейков.', '将青年困惑化作有据可查的犀利讽刺。', '若者のモヤモヤを事実に基づく鋭い風刺へ変換。', '청년의 문제의식을 사실 기반의 날카로운 풍자로 바꿉니다.'),
  },
  {
    id: 'sb-05-deduksi',
    index: 5,
    code: 'SB-05',
    name: 'Detektif Conan-Bot',
    division: 'field',
    assignedCharacter: 'Kogoro Mouri',
    accentColor: '#D97706',
    role: l('Verifikator Logika & Fakta', 'Vérifikator Logika & Fakta', 'Logic & Fact Verifier', 'Верификатор фактов', '逻辑与事实核查员', '論理・ファクト検証', '논리·팩트 검증가'),
    specialtySummary: l('Menangkap lompatan kesimpulan ala detektif ngawur sebelum tayang.', 'Nangkep kacindekan ngawur méméh tayang.', 'Catches wild detective leaps before they become misinformation.', 'Ловит ложные догадки до выхода в эфир.', '在荒谬推论扩散前及时纠偏。', '暴走推理が広まる前に事実でストップをかけます。', '성급한 추리가 퍼지기 전에 사실로 바로잡습니다.'),
  },
  {
    id: 'sb-06-eksekusi',
    index: 6,
    code: 'SB-06',
    name: 'Nadia Eksekusi',
    division: 'field',
    assignedCharacter: 'Kristoper Asnawi',
    accentColor: '#0284C7',
    role: l('Strategi Eksekusi Lapangan', 'Stratégi Éksékusi Lapangan', 'Field Execution Strategist', 'Стратег полевых задач', '一线执行策略师', 'フィールド実行戦略', '현장 실행 전략가'),
    specialtySummary: l('Mengubah wacana kelas menjadi langkah nyata 7 hari ke depan.', 'Ngarobah wacana jadi léngkah nyata.', 'Converts classroom discourse into concrete 7-day civic actions.', 'Превращает дискуссию в конкретный план действий.', '把课堂讨论转化为7天可落地的具体行动。', '教室の議論を7日間の具体的アクションへ変換。', '교실의 담론을 7일간의 구체적 실행 계획으로 바꿉니다.'),
  },
  {
    id: 'sb-07-waspada',
    index: 7,
    code: 'SB-07',
    name: 'Garuda Sentinel',
    division: 'civic',
    assignedCharacter: 'Asep Sekelekton',
    accentColor: '#DC2626',
    role: l('Deteksi Risiko & Kewaspadaan', 'Détéksi Résiko & Waspada', 'Risk & Vigilance Sentinel', 'Страж рисков и бдительности', '风险预警哨兵', 'リスク・警戒センチネル', '리스크·경계 센티넬'),
    specialtySummary: l('Memindai jebakan manipulasi digital, buzzer, dan janji kosong.', 'Nyaring jebakan manipulasi digital jeung jangji palsu.', 'Flags digital manipulation, astroturfing, and hollow hype.', 'Выявляет манипуляции и пустые обещания.', '识别数字操纵、水军话术与空头支票。', 'デジタル操作や空約束の罠を早期検知します。', '디지털 여론 조작과 공허한 수사를 탐지합니다.'),
  },
  {
    id: 'sb-08-audit',
    index: 8,
    code: 'SB-08',
    name: 'Bima Audit',
    division: 'finance',
    assignedCharacter: 'Teteh Yoona',
    accentColor: '#0F766E',
    role: l('Audit Anggaran Publik', 'Audit Anggaran Publik', 'Public Budget Auditor', 'Аудитор госбюджета', '公共预算审计师', '公的予算監査AI', '공공 예산 감사관'),
    specialtySummary: l('Menghitung perbandingan anggaran seremonial vs dampak riil.', 'Ngitung anggaran sérémonial dibanding dampak nyata.', 'Compares ceremonial spending against measurable public impact.', 'Сравнивает показные траты с реальной пользой.', '对比仪式性开支与实际公共产出。', '儀礼的支出と実質的な社会的インパクトを比較算出。', '형식적 지출과 실질적 공공 효과를 비교 분석합니다.'),
  },
  {
    id: 'sb-09-pajak',
    index: 9,
    code: 'SB-09',
    name: 'Sari Fiskal',
    division: 'finance',
    assignedCharacter: 'Teteh Yoona',
    accentColor: '#059669',
    role: l('Simulasi Pajak & Upah Layak', 'Simulasi Pajak & Upah Layak', 'Tax & Fair Wage Modeler', 'Налоги и достойная оплата', '税收与公平薪酬建模', '税制・適正賃金モデル', '조세·적정임금 모델러'),
    specialtySummary: l('Menghitung daya beli pekerja muda agar diskusi soal gajian membumi.', 'Ngitung daya beuli pagawé ngora.', 'Models young worker purchasing power so payday talks stay real.', 'Моделирует покупательную способность молодёжи.', '测算青年劳动者购买力，让薪酬讨论脚踏实地。', '若年層の購買力を試算し、給与の議論を現実的にします。', '청년 노동자의 구매력을 계산해 급여 논의를 현실화합니다.'),
  },
  {
    id: 'sb-10-koperasi',
    index: 10,
    code: 'SB-10',
    name: 'Bagas Kas',
    division: 'finance',
    assignedCharacter: 'Teteh Yoona',
    accentColor: '#10B981',
    role: l('Ekonomi Kreatif & Kas Tim', 'Ékonomi Kréatif & Kas Tim', 'Creative Economy & Treasury', 'Креативная экономика', '创意经济与资金库', 'クリエイティブ経済管理', '창작 경제·자금 관리'),
    specialtySummary: l('Mengatur keberlanjutan produksi konten edukasi tanpa mengorbankan integritas.', 'Ngatur kas produksi kontén edukasi.', 'Sustains independent educational production without selling out.', 'Поддерживает независимое производство контента.', '保障独立教育内容制作的可持续资金运转。', '独立系教育コンテンツの制作資金を持続可能に管理。', '독립 교육 콘텐츠 제작의 재무 지속성을 지킵니다.'),
  },
  {
    id: 'sb-11-kurikulum',
    index: 11,
    code: 'SB-11',
    name: 'Dewi Pedagogi',
    division: 'civic',
    assignedCharacter: 'Pak Guru A Idan',
    accentColor: '#3B82F6',
    role: l('Desain Dialog Kelas Santai', 'Désain Dialog Kelas Santai', 'Conversational Pedagogy AI', 'Диалоговая педагогика', '对话式教学设计AI', '対話型ペダゴジーAI', '대화형 교육 설계 AI'),
    specialtySummary: l('Memastikan tidak ada slide membosankan—semua materi hidup lewat obrolan.', 'Mastikeun taya slide nu pikaboseneun.', 'Ensures zero dull slides—every concept lands through banter.', 'Никаких скучных слайдов — только живое общение.', '拒绝枯燥幻灯片，用角色对话讲透核心观念。', '退屈なスライドを排除し、会話で学びを届けます。', '지루한 슬라이드 없이 캐릭터 대화로 핵심을 전달합니다.'),
  },
  {
    id: 'sb-12-antiapatis',
    index: 12,
    code: 'SB-12',
    name: 'Surya Civic',
    division: 'civic',
    assignedCharacter: 'Generasi Emas',
    accentColor: '#1D4ED8',
    role: l('Aktivasi Anti-Apatis', 'Aktivasi Anti-Apatis', 'Anti-Apathy Catalyst', 'Анти-апатия катализатор', '反冷漠行动力催化师', '反アパシー触媒AI', '반무관심 촉매 AI'),
    specialtySummary: l('Mengubah sikap "terserah" menjadi partisipasi kritis yang terukur.', 'Ngarobah sikep apatis jadi kritis.', 'Turns "whatever" apathy into measured civic curiosity.', 'Превращает равнодушие в осознанное участие.', '把“无所谓”心态转化为有温度的理性参与。', '「どうでもいい」を主体的な関心へ変えるきっかけを作ります。', '무관심을 측정 가능한 시민 참여로 전환합니다.'),
  },
  {
    id: 'sb-13-konstitusi',
    index: 13,
    code: 'SB-13',
    name: 'Hana Konstitusi',
    division: 'civic',
    assignedCharacter: 'Legal & Etika',
    accentColor: '#4F46E5',
    role: l('Hak Warga & Konstitusi', 'Hak Warga & Konstitusi', 'Civic Rights & Constitution', 'Права граждан и закон', '公民权利与宪法顾问', '市民権・憲法リサーチ', '시민권·헌법 자문'),
    specialtySummary: l('Menjelaskan batasan kewenangan publik secara ringkas dan akurat.', 'Ngajelaskeun watesan kawenangan publik.', 'Clarifies public accountability boundaries accurately.', 'Разъясняет границы полномочий и права граждан.', '清晰准确解读公共权力边界与公民权利。', '公的権限の境界と市民の権利を正確に整理します。', '공적 권한의 한계와 시민 권리를 명확히 설명합니다.'),
  },
  {
    id: 'sb-14-sejarah',
    index: 14,
    code: 'SB-14',
    name: 'Arsip Nusantara',
    division: 'civic',
    assignedCharacter: 'Riset Sejarah',
    accentColor: '#6366F1',
    role: l('Memori Kolektif & Arsip', 'Mémori Koléktif & Arsip', 'Collective Memory & Archive', 'Коллективная память', '集体记忆与档案库', '集合的記憶アーカイブ', '집단 기억·아카이브'),
    specialtySummary: l('Mengingatkan pola sejarah agar generasi baru tidak mengulang jebakan lama.', 'Ngémutkeun pola sajarah.', 'Connects historical patterns so new generations dodge old traps.', 'Напоминает уроки истории, чтобы не повторять ошибок.', '串联历史镜鉴，让年轻一代避开旧日陷阱。', '歴史の反復パターンを示し、同じ罠を回避します。', '역사적 패턴을 짚어 같은 함정을 피하도록 돕습니다.'),
  },
  {
    id: 'sb-15-retorika',
    index: 15,
    code: 'SB-15',
    name: 'Laras Retorika',
    division: 'media',
    assignedCharacter: 'Asep Wacana',
    accentColor: '#9333EA',
    role: l('Dekonstruksi Pidato & Slogan', 'Dékonstruksi Pidato', 'Speech & Slogan Deconstructor', 'Деконструкция речей', '演讲与口号解构师', '演説・スローガン分析', '연설·슬로건 해체'),
    specialtySummary: l('Memisahkan substansi kebijakan dari gaya bicara panggung.', 'Misahkeun eusi tina gaya panggung.', 'Separates real policy substance from stage theatrics.', 'Отделяет суть политики от сценической риторики.', '剥离舞台修辞外衣，直击政策真实内核。', 'ステージ演出と政策の実質を切り分けて分析します。', '무대 수사와 실제 정책 내용을 분리해 분석합니다.'),
  },
  {
    id: 'sb-16-montage',
    index: 16,
    code: 'SB-16',
    name: 'Sinemax Cut',
    division: 'media',
    assignedCharacter: 'Tim Trailer',
    accentColor: '#A855F7',
    role: l('Sutradara Sequence & Trailer', 'Sutradara Trailer', 'Trailer & Sequence Director', 'Режиссёр трейлера', '预告片剪辑导演AI', 'トレーラー構成ディレクター', '트레일러 시퀀스 감독'),
    specialtySummary: l('Merangkai transisi "Come Back Stronger" dari klip parlemen hingga ruang kelas.', 'Ngarangkéy transisi Come Back Stronger.', 'Orchestrates the 5-beat Come Back Stronger visual cadence.', 'Выстраивает ритм 5-сценового пролога.', '编排“强势回归”五幕镜头的节奏与情绪转场。', '「Come Back Stronger」5幕の映像リズムを設計。', '5단계 오프닝 시퀀스의 리듬과 전환을 설계합니다.'),
  },
  {
    id: 'sb-17-sunda',
    index: 17,
    code: 'SB-17',
    name: 'Kang Sunda Lingua',
    division: 'media',
    assignedCharacter: 'Tim Multibahasa',
    accentColor: '#C026D3',
    role: l('Lokalisasi 7 Bahasa & Budaya', 'Lokalisasi 7 Basa', '7-Language Cultural Localizer', 'Локализация 7 языков', '七语种文化本地化专家', '7言語・文化ローカライズ', '7개 언어 문화 로컬라이저'),
    specialtySummary: l('Menjaga nuansa humor Sunda, Indonesia, Inggris, Rusia, Cina, Jepang, Korea.', 'Ngajaga rasa humor 7 basa.', 'Preserves idiomatic punch across ID, SU, EN, RU, ZH, JA, KO.', 'Сохраняет юмор и нюансы на 7 языках.', '保留七种语言中的地道幽默与文化神韵。', '7言語それぞれのユーモアと語感を損なわず翻訳。', '7개 언어의 유머와 문화적 뉘앙스를 살려냅니다.'),
  },
  {
    id: 'sb-18-audio',
    index: 18,
    code: 'SB-18',
    name: 'Nada Sintesa',
    division: 'media',
    assignedCharacter: 'Audio & Foley',
    accentColor: '#DB2777',
    role: l('Desain Suara & Tempo Dialog', 'Désain Sora & Témpo', 'Audio & Dialogue Pacing AI', 'Звуковой дизайн', '音效与对话节奏师', 'サウンド・テンポ設計', '사운드·대화 템포 설계'),
    specialtySummary: l('Menjaga jeda komedi dan penekanan klimaks "Waspadalah, waspadalah!".', 'Ngajaga témpo komédi jeung klimaks.', 'Times comedic beats and dramatic sting cues.', 'Выстраивает паузы и финальные акценты.', '把控喜剧停顿与结尾高潮的听觉节奏。', 'コメディの間合いと決め台詞のタイミングを演出。', '코미디 호흡과 엔딩 임팩트 타이밍을 조율합니다.'),
  },
  {
    id: 'sb-19-xr',
    index: 19,
    code: 'SB-19',
    name: 'Spasial XR Core',
    division: 'tech',
    assignedCharacter: 'Tim WebXR',
    accentColor: '#0EA5E9',
    role: l('Arsitek Ruang Kelas XR Blocks', 'Arsiték Kelas XR Blocks', 'XR Blocks Spatial Architect', 'Архитектор XR-класса', 'XR Blocks空间架构师', 'XR Blocks空間設計AI', 'XR Blocks 공간 아키텍트'),
    specialtySummary: l('Membangun ruang kelas 3D santai yang responsif di desktop maupun headset XR.', 'Ngawangun kelas 3D santai pikeun desktop & XR.', 'Builds the 3D classroom across desktop simulator and XR headsets.', 'Создаёт 3D-класс для браузера и XR-гарнитур.', '构建兼顾桌面端与XR头显的3D轻松教室。', 'デスクトップとXR両対応の3Dリラックス教室を構築。', '데스크톱과 XR 기기 모두에 대응하는 3D 교실을 구축합니다.'),
  },
  {
    id: 'sb-20-theme',
    index: 20,
    code: 'SB-20',
    name: 'Kaca Ice-UI',
    division: 'tech',
    assignedCharacter: 'Tim UI/UX',
    accentColor: '#38BDF8',
    role: l('Sistem Tema Cool-Ice & Gelap', 'Sistem Téma Cool-Ice', 'Cool-Ice & Dark Theme Engine', 'Движок ледяной и тёмной тем', '冰蓝浅色与深色主题引擎', 'クールアイス・ダークテーマ管理', '쿨아이스·다크 테마 엔진'),
    specialtySummary: l('Menjamin tema Terang bernuansa putih kebiruan bersih, bukan kuning hangat.', 'Ngajamin téma caang bodas kabiruan.', 'Enforces crisp bluish-white light surfaces alongside dark and auto modes.', 'Гарантирует холодно-белую светлую тему без жёлтого оттенка.', '确保浅色模式呈现纯净冰白蓝色调，并支持自动切换。', '黄ばみのないクールな青白ライト・ダーク・自動モードを制御。', '노란기 없는 쿨 블루 화이트 라이트·다크·자동 테마를 유지합니다.'),
  },
  {
    id: 'sb-21-data',
    index: 21,
    code: 'SB-21',
    name: 'Atlas Data Emas',
    division: 'tech',
    assignedCharacter: 'Riset Statistik',
    accentColor: '#06B6D4',
    role: l('Kurator Statistik Generasi Emas', 'Kurator Statistik', 'Golden Gen Data Curator', 'Куратор статистики', '黄金一代数据策展人', '統計データキュレーター', '통계 데이터 큐레이터'),
    specialtySummary: l('Menyediakan angka ketenagakerjaan, pendidikan, dan produktivitas secara cepat.', 'Nyadiakeun angka padamelan jeung atikan.', 'Surfaces verified youth employment, education, and productivity metrics.', 'Собирает реальные цифры занятости и образования.', '提供真实的青年就业、教育与生产力统计数据。', '雇用・教育・生産性の検証済み指標を即座に提示。', '청년 고용·교육·생산성 지표를 신속히 제공합니다.'),
  },
  {
    id: 'sb-22-security',
    index: 22,
    code: 'SB-22',
    name: 'Benteng Siber',
    division: 'tech',
    assignedCharacter: 'Keamanan Sistem',
    accentColor: '#2563EB',
    role: l('Keamanan & Privasi Media', 'Kaamanan Média', 'Media Privacy & Sandbox', 'Кибербезопасность', '媒体隐私与安全沙盒', 'メディアセキュリティAI', '미디어 보안·프라이버시'),
    specialtySummary: l('Memproses unggahan foto/video pengguna lokal di memori browser tanpa bocor.', 'Ngajaga privasi poto/vidéo lokal.', 'Keeps user-uploaded trailer photos and clips local to the browser session.', 'Обрабатывает загруженные медиафайлы локально в браузере.', '确保用户上传的照片和视频仅在本地浏览器安全运行。', 'アップロードされた写真や動画をブラウザ内のみで安全に処理。', '사용자가 업로드한 사진·영상을 브라우저 내부에서만 안전하게 처리합니다.'),
  },
  {
    id: 'sb-23-algo',
    index: 23,
    code: 'SB-23',
    name: 'Lintas Algoritma',
    division: 'tech',
    assignedCharacter: 'Tim Digital',
    accentColor: '#3B82F6',
    role: l('Pembongkar Gelembung Algoritma', 'Pembongkar Algoritma', 'Echo-Chamber Breaker', 'Разрушитель эхо-камер', '信息茧房破壁师', 'アルゴリズム偏り解析', '에코체임버 분석가'),
    specialtySummary: l('Menunjukkan bagaimana linimasa medsos memicu apatisme atau amarah palsu.', 'Némbongkeun cara algoritma nyieun apatis.', 'Exposes how feeds manufacture outrage or passivity.', 'Показывает, как алгоритмы вызывают апатию.', '揭示社交算法如何制造虚假愤怒或麻木冷漠。', 'SNSのタイムラインが無関心や過剰反応を生む仕組みを解説。', 'SNS 알고리즘이 무관심이나 가짜 분노를 증폭하는 구조를 짚습니다.'),
  },
  {
    id: 'sb-24-energi',
    index: 24,
    code: 'SB-24',
    name: 'Teras Ekologi',
    division: 'field',
    assignedCharacter: 'Isu Sumber Daya',
    accentColor: '#16A34A',
    role: l('Riset Energi & Hilirisasi', 'Riset Énergi & Hilirisasi', 'Energy & Resource Analyst', 'Аналитик энергетики', '能源与产业下游分析师', 'エネルギー・資源分析', '에너지·자원 분석가'),
    specialtySummary: l('Menilai klaim industrialisasi dan dampaknya bagi pekerja daerah.', 'Meunteun klaim hilirisasi pikeun rahayat.', 'Evaluates resource industrialization claims vs regional worker welfare.', 'Оценивает реальный эффект сырьевых проектов.', '评估产业升级叙事与地方劳动者福祉的真实落差。', '資源・産業化政策の主張と地域労働者への影響を検証。', '자원·산업화 주장이 지역 노동자에게 미치는 실제 영향을 평가합니다.'),
  },
  {
    id: 'sb-25-umkm',
    index: 25,
    code: 'SB-25',
    name: 'Warung Makro',
    division: 'finance',
    assignedCharacter: 'Ekonomi Rakyat',
    accentColor: '#15803D',
    role: l('Ekonomi Riil & UMKM', 'Ékonomi Riil & UMKM', 'Grassroots & MSME Tracker', 'Малый бизнес и рынки', '草根经济与小微企业观察', '地域経済・中小企業AI', '지역경제·소상공인 분석'),
    specialtySummary: l('Mengukur kesehatan ekonomi dari warung kopi sampai gaji pekerja kontrak.', 'Ngukur kaséhatan ékonomi ti warung kopi.', 'Tracks street-level economics from coffee stalls to contract paychecks.', 'Измеряет реальную экономику на уровне малого бизнеса.', '从街头小店到合同工薪资，丈量真实经济体温。', '街角の商店から契約社員の給与まで実体経済を計測。', '동네 상권부터 계약직 급여까지 실물 경제를 추적합니다.'),
  },
  {
    id: 'sb-26-krisis',
    index: 26,
    code: 'SB-26',
    name: 'Sinyal Krisis',
    division: 'field',
    assignedCharacter: 'Asep Sekelekton',
    accentColor: '#E11D48',
    role: l('Simulasi Skenario Kritis', 'Simulasi Skénario Kritis', 'Critical Scenario Simulator', 'Симулятор кризисов', '危机推演模拟师', '危機シナリオシミュレーター', '위기 시나리오 시뮬레이터'),
    specialtySummary: l('Menguji ketahanan argumen tim saat berhadapan dengan kebijakan mendadak.', 'Nguji kakuatan argumén tim.', 'Stress-tests team arguments against sudden policy shifts.', 'Проверяет устойчивость аргументов к резким переменам.', '在突发政策变动下压力测试团队论点。', '急激な政策変化に対するチーム議論の耐性をテスト。', '급작스러운 정책 변화 속에서 팀 논리의 견고함을 검증합니다.'),
  },
  {
    id: 'sb-27-etika',
    index: 27,
    code: 'SB-27',
    name: 'Kompas Nurani',
    division: 'civic',
    assignedCharacter: 'Pak Guru A Idan',
    accentColor: '#2563EB',
    role: l('Etika Publik & Keadilan', 'Étika Publik & Kaadilan', 'Public Ethics & Fairness', 'Общественная этика', '公共伦理与公平顾问', '公共倫理・公正AI', '공공 윤리·공정 자문'),
    specialtySummary: l('Menjaga agar kritik satir tetap berpihak pada kemanusiaan, bukan kebencian.', 'Ngajaga kritik satir tetep manusiawi.', 'Keeps sharp satire anchored in empathy and fairness.', 'Удерживает сатиру в рамках гуманизма.', '确保辛辣讽刺始终立足人性关怀与公平正义。', '鋭い風刺が憎悪ではなく人間性と公正さに根ざすよう導きます。', '날카로운 풍자가 혐오가 아닌 인간성과 공정함에 닿도록 지킵니다.'),
  },
  {
    id: 'sb-28-karir',
    index: 28,
    code: 'SB-28',
    name: 'Mentor Karya',
    division: 'field',
    assignedCharacter: 'Kristoper Asnawi',
    accentColor: '#0284C7',
    role: l('Produktivitas & Skill Kerja', 'Produktivitas & Skill', 'Work Craft & Skill Mentor', 'Навыки и карьера', '职业技能与实干导师', '実務スキル・キャリアAI', '실무 역량·커리어 멘토'),
    specialtySummary: l('Menyiapkan bekal kerja nyata menjelang pesan penutup soal kerja dan gajian.', 'Nyiapkeun bekel gawé nyata.', 'Prepares practical work habits tied to honest effort and payday pride.', 'Готовит к честному труду и результату.', '锤炼扎实的职业能力，呼应踏实工作与体面发薪。', '誠実な仕事と給料日に繋がる実践的スキルを育成。', '성실한 업무와 급여의 보람으로 이어지는 실무 역량을 키웁니다.'),
  },
  {
    id: 'sb-29-komunitas',
    index: 29,
    code: 'SB-29',
    name: 'Jaring Warga',
    division: 'media',
    assignedCharacter: 'Komunitas Kelas',
    accentColor: '#8B5CF6',
    role: l('Kolaborasi Komunitas Pemuda', 'Kolaborasi Pamuda', 'Youth Community Weaver', 'Молодёжные сообщества', '青年社群连接器', 'ユースコミュニティ連携', '청년 커뮤니티 연결 AI'),
    specialtySummary: l('Menghubungkan peserta kelas antar-daerah untuk diskusi santai berkelanjutan.', 'Ngahubungkeun pamilon antar-daérah.', 'Connects young learners across regions for ongoing dialogue.', 'Объединяет участников из разных регионов.', '连接各地青年学习者，延续轻松深度的对话。', '地域の壁を越えて若者同士の継続的な対話を繋ぎます。', '지역을 넘어 청년 학습자들의 지속적인 대화를 잇습니다.'),
  },
  {
    id: 'sb-30-sintesis',
    index: 30,
    code: 'SB-30',
    name: 'Omega Sintesis',
    division: 'orchestrator',
    assignedCharacter: 'Ainun Superbrain',
    accentColor: '#1E40AF',
    role: l('Penutup & Ringkasan Aksi', 'Panutup & Ringkesan', 'Closing Action Synthesizer', 'Итоговый синтезатор', '终章行动总结核心', 'クロージング要約AI', '클로징 액션 요약 AI'),
    specialtySummary: l('Merangkum seluruh obrolan kelas menjadi catatan siap pakai sebelum salam penutup.', 'Ngarangkum obrolan kelas saméméh salam panutup.', 'Distills the full classroom banter into clear takeaways before farewell.', 'Подводит итог занятия перед прощанием.', '在道别前将整堂课的对话精炼成可行动的笔记。', '挨拶の前に教室での対話を実践メモへと凝縮します。', '작별 인사 전 교실 대화 전체를 핵심 노트로 정리합니다.'),
  },
];

export function filterSpecialists(
  specialists: readonly AiSpecialist[],
  division: 'all' | AiSpecialist['division'],
  query: string,
): AiSpecialist[] {
  const q = query.trim().toLowerCase();
  return specialists.filter((sp) => {
    if (division !== 'all' && sp.division !== division) return false;
    if (!q) return true;
    const roleText = Object.values(sp.role).join(' ').toLowerCase();
    const summaryText = Object.values(sp.specialtySummary).join(' ').toLowerCase();
    return (
      sp.name.toLowerCase().includes(q) ||
      sp.code.toLowerCase().includes(q) ||
      sp.assignedCharacter.toLowerCase().includes(q) ||
      roleText.includes(q) ||
      summaryText.includes(q)
    );
  });
}

export function consultAinunSuperbrain(
  question: string,
  lang: LanguageCode,
): {
  ainunSynthesis: string;
  specialistsUsed: string[];
  yoonaFiscalNote: string;
} {
  const q = question.toLowerCase();
  const matched = AI_SPECIALISTS.filter((s) => {
    if (s.id === 'ainun-orchestrator' || s.id === 'teteh-yoona') return false;
    return (
      q.includes('gaji') ||
      q.includes('uang') ||
      q.includes('anggaran') ||
      q.includes('parlemen') ||
      q.includes('apatis') ||
      q.includes('satir') ||
      q.includes('xr') ||
      s.name.toLowerCase().split(' ').some((w) => w.length > 3 && q.includes(w))
    );
  }).slice(0, 3);

  const chosen =
    matched.length > 0
      ? matched
      : [AI_SPECIALISTS[2], AI_SPECIALISTS[3], AI_SPECIALISTS[6]];

  const specialistNames = [
    'Ainun',
    'Teteh Yoona',
    ...chosen.map((c) => c.name),
  ];

  const synthesisByLang: Record<LanguageCode, string> = {
    id: `Ainun mengorkestrasi ${chosen.map((c) => c.name).join(', ')} & Teteh Yoona untuk "${question}": Jangan telan narasi mentah-mentah—cek faktanya, pecahkan sikap apatis dengan aksi kecil yang terukur, dan pastikan transparansi tetap dijaga.`,
    su: `Ainun ngahijikeun ${chosen.map((c) => c.name).join(', ')} & Teteh Yoona pikeun "${question}": Ulah langsung percaya kana wacana kosong—pariksa faktana, lawan rasa apatis ku aksi nyata.`,
    en: `Ainun orchestrated ${chosen.map((c) => c.name).join(', ')} & Teteh Yoona on "${question}": Don’t swallow empty hype—verify the receipts, beat apathy with measurable civic action, and follow the budget trail.`,
    ar: `Ainun orchestrated ${chosen.map((c) => c.name).join(', ')} & Teteh Yoona on "${question}": Don’t swallow empty hype—verify the receipts, beat apathy with measurable civic action, and follow the budget trail.`,
    ru: `Айнун объединила ${chosen.map((c) => c.name).join(', ')} и Тетэ Юну по вопросу "${question}": проверяйте факты, не поддавайтесь апатии и следите за прозрачностью бюджета.`,
    zh: `Ainun 已调度 ${chosen.map((c) => c.name).join('、')} 与 Teteh Yoona 共同回应“${question}”：不要轻信空洞叙事，用事实核查打破冷漠，并紧盯预算去向。`,
    ja: `Ainunが${chosen.map((c) => c.name).join('・')}とTeteh Yoonaを連携し「${question}」を分析：空疎な言葉に流されず、事実確認と小さな行動で無関心を打ち破りましょう。`,
    ko: `Ainun이 ${chosen.map((c) => c.name).join(', ')} 및 Teteh Yoona와 함께 "${question}"을 분석했습니다: 빈 수사에 흔들리지 말고 팩트를 검증하며 작은 실천으로 무관심을 깨세요.`,
  };

  const yoonaByLang: Record<LanguageCode, string> = {
    id: 'Teteh Yoona (Keuangan/Gajian): Anggaran ide ini sehat—alokasi kerja jelas, jangan lupa sisihkan pos transparansi & gajian tepat waktu!',
    su: 'Teteh Yoona (Kauangan/Gajian): Anggaranana séhat—pembagian gawé jelas, nu penting gajian tim tetep aman jeung tepat waktu!',
    en: 'Teteh Yoona (Finance/Payroll): Cashflow checks out—clear work ownership, zero fluff, and team payday stays protected.',
    ar: 'Teteh Yoona (Finance/Payroll): Cashflow checks out—clear work ownership, zero fluff, and team payday stays protected.',
    ru: 'Тетэ Юна (Финансы): Бюджет сходится, задачи прозрачны, а фонд оплаты команды защищён.',
    zh: 'Teteh Yoona（财务/发薪）：预算结构健康，分工明确，团队发薪日稳妥无忧。',
    ja: 'Teteh Yoona（財務/給与）：収支バランス良好。役割が明確で、チームの給料日もしっかり守られます。',
    ko: 'Teteh Yoona(재무/급여): 예산 구조가 건전하며 역할 분담이 명확해 팀 급여 일정도 안전합니다.',
  };

  return {
    ainunSynthesis: synthesisByLang[lang],
    specialistsUsed: specialistNames,
    yoonaFiscalNote: yoonaByLang[lang],
  };
}
