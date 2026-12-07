import type {
  CharacterExpression,
  CharacterId,
  DialogueBeat,
  GeneratedEpisode,
  LanguageCode,
  StoryboardScene,
  StudioTone,
} from '../types';
import {CHARACTER_VISUAL_SPECS, EXPRESSION_LABELS} from './characterSpecs';
import {AI_SPECIALISTS} from './specialists';

export const VISUAL_STYLE_ANCHOR =
  'Kelas Santai Pak Guru A Idan — 2D Semi-Realistic Cel-Shaded Illustration & Expressive Cartoon Mascots (Si Oren & Si Tengkorak) | Palette: Deep/Electric Blue (#0F2B5B, #1864D9), Gold (#D99B16), Cool Ice Bluish-White (#F0F6FC), Orange Accent (#F97316) | Setting: Lively Bookshelf Classroom';

export interface StudioTopicPreset {
  id: string;
  label: Record<LanguageCode, string>;
}

export const STUDIO_TOPIC_PRESETS: readonly StudioTopicPreset[] = [
  {
    id: 'budget_vs_ceremony',
    label: {
      id: 'Anggaran Seremonial vs Gajian Riil Pekerja Muda',
      su: 'Anggaran Sérémonial vs Gajian Nyata Pagawé Ngora',
      en: 'Ceremonial Budgets vs Real Young-Worker Paychecks',
      ar: 'Ceremonial Budgets vs Real Young-Worker Paychecks',
      ru: 'Показные бюджеты против реальных зарплат молодёжи',
      zh: '面子仪式预算 vs 青年真实薪资',
      ja: '見栄え予算 vs 若者のリアルな給料日',
      ko: '보여주기식 예산 vs 청년의 실질 급여',
    },
  },
  {
    id: 'anti_apathy_algo',
    label: {
      id: 'Algoritma Buzzer, Apatisme Medsos & Melek Fakta',
      su: 'Algoritma Buzzer, Apatis Médsos & Melek Fakta',
      en: 'Buzzer Algorithms, Feed Apathy & Fact Literacy',
      ar: 'Buzzer Algorithms, Feed Apathy & Fact Literacy',
      ru: 'Алгоритмы ботов, апатия в ленте и фактчекинг',
      zh: '水军算法、社媒冷漠与事实核查',
      ja: 'バズアルゴリズムと無関心を破るファクト力',
      ko: '여론 조작 알고리즘과 무관심을 깨는 팩트 체크',
    },
  },
  {
    id: 'campus_to_contract',
    label: {
      id: 'Janji Kampus Emas vs Realita Kontrak Kerja',
      su: 'Jangji Kampus Emas vs Kanyataan Kontrak Gawé',
      en: 'Golden-Campus Hype vs First Job Contract Reality',
      ar: 'Golden-Campus Hype vs First Job Contract Reality',
      ru: 'Лозунги кампуса против реальности трудового договора',
      zh: '黄金校园口号 vs 职场合同现实',
      ja: '黄金の美辞麗句 vs 最初の雇用契約のリアル',
      ko: '화려한 캠퍼스 구호 vs 첫 근로계약서의 현실',
    },
  },
];

function pickMatchedSpecialists(topic: string): string[] {
  const q = topic.toLowerCase();
  const extra = AI_SPECIALISTS.filter((sp) => {
    if (sp.id === 'ainun-orchestrator' || sp.id === 'teteh-yoona') return false;
    return (
      q.includes('gaji') ||
      q.includes('anggaran') ||
      q.includes('budget') ||
      q.includes('kontrak') ||
      q.includes('buzzer') ||
      q.includes('algo') ||
      q.includes('apatis') ||
      sp.division === 'civic' ||
      sp.division === 'media'
    );
  }).slice(0, 4);

  return ['Ainun (SB-01)', 'Teteh Yoona (SB-02)', ...extra.map((s) => `${s.name} (${s.code})`)];
}

function buildBeatText(
  speaker: CharacterId,
  topic: string,
  tone: StudioTone,
  lang: LanguageCode,
): Record<LanguageCode, string> {
  const toneHint =
    tone === 'kritis_data'
      ? {
          id: 'berbasis angka & jejak anggaran',
          su: 'maké data & tapak anggaran',
          en: 'backed by budget receipts',
          ar: 'backed by budget receipts',
          ru: 'с опорой на цифры бюджета',
          zh: '基于真实预算数据',
          ja: '予算データに基づき',
          ko: '예산 데이터에 기반해',
        }
      : tone === 'komedi_waspada'
        ? {
            id: 'penuh sindiran komedi & alarm waspada',
            su: 'pinuh sindiran komédi & alarm waspada',
            en: 'packed with comedic satire and sharp alerts',
            ar: 'packed with comedic satire and sharp alerts',
            ru: 'с острой комедийной сатирой',
            zh: '充满喜剧反讽与警醒',
            ja: 'コメディ風刺と警戒アラート満載で',
            ko: '코믹 풍자와 경계 신호를 담아',
          }
        : {
            id: 'santai tapi menohok',
            su: 'santai tapi seukeut',
            en: 'relaxed yet razor-sharp',
            ar: 'relaxed yet razor-sharp',
            ru: 'легко, но точно в цель',
            zh: '轻松却一针见血',
            ja: '気楽ながら鋭く',
            ko: '편안하지만 날카롭게',
          };

  const makeAll = (fn: (l: LanguageCode) => string): Record<LanguageCode, string> => ({
    id: fn('id'),
    su: fn('su'),
    en: fn('en'),
    ar: fn('en'),
    ru: fn('ru'),
    zh: fn('zh'),
    ja: fn('ja'),
    ko: fn('ko'),
  });

  if (speaker === 'pak_idan') {
    return makeAll((l) => {
      switch (l) {
        case 'su':
          return `Wilujeng sumping di Kelas Santai! Papan ngaran formal ulah dipikiran—sebat waé abdi Pak Guru A Idan. Dinten ieu urang ngobrol ${toneHint[l]} soal "${topic}".`;
        case 'en':
          return `Welcome to Kelas Santai! Ignore the formal nameplate flash—just call me Pak Guru A Idan. Today we unpack "${topic}" in a ${toneHint[l]} chat.`;
        case 'ru':
          return `Добро пожаловать в Kelas Santai! Зовите меня Пак Гуру А Идан. Сегодня обсуждаем тему «${topic}» (${toneHint[l]}).`;
        case 'zh':
          return `欢迎来到轻松课堂！别在意刚才闪过的正式铭牌——叫我 Pak Guru A Idan。今天我们${toneHint[l]}聊聊“${topic}”。`;
        case 'ja':
          return `リラックス教室へようこそ！名札は気にせずPak Guru A Idanと呼んでください。今日は「${topic}」を${toneHint[l]}語りましょう。`;
        case 'ko':
          return `여유 교실에 오신 걸 환영합니다! 명패는 넘기고 Pak Guru A Idan이라 불러주세요. 오늘은 "${topic}" 주제를 ${toneHint[l]} 다뤄봅시다.`;
        default:
          return `Selamat datang di Kelas Santai! Papan nama formal tadi cukup lihat sekilas—panggil saya Pak Guru A Idan. Hari ini kita bahas "${topic}" secara ${toneHint[l]} tanpa slide kaku.`;
      }
    });
  }

  if (speaker === 'asep_wacana') {
    return makeAll((l) => {
      switch (l) {
        case 'su':
          return `Pak Guru A Idan, topik "${topic}" ieu di médsos mah pinuh slogan alus, tapi pas dibaca eusina sok karasa janggal!`;
        case 'en':
          return `Pak Guru A Idan, "${topic}" sounds heroic in viral slogans—yet the moment you check real life, the math feels hilarious!`;
        case 'ru':
          return `Пак Гуру А Идан, в соцсетях про «${topic}» звучат красивые лозунги, но в реальности всё иначе!`;
        case 'zh':
          return `Pak Guru A Idan，“${topic}”在网上听着口号震天响，一到现实里总觉得哪里不对劲！`;
        case 'ja':
          return `Pak Guru A Idan、「${topic}」はSNSの美辞麗句と現場のギャップが凄すぎませんか？`;
        case 'ko':
          return `Pak Guru A Idan, "${topic}" 이슈는 구호만 거창하고 현실과 괴리가 크지 않나요?`;
        default:
          return `Pak Guru A Idan, isu "${topic}" ini di panggung seremonial terdengar manis banget—tapi kok rasanya kayak iklan janji tanpa struk belanja ya?`;
      }
    });
  }

  if (speaker === 'kogoro_mouri') {
    return makeAll((l) => {
      switch (l) {
        case 'su':
          return `Aha! Detéktif Kogoro nyimpulkeun masalah "${topic}" téh pasti alatan AC kelas kurang tiis! Bener kan, Ainun?`;
        case 'en':
          return `Aha! Detective Kogoro deduces "${topic}" happens because the classroom AC isn’t cold enough! Nailed it, right Ainun?`;
        case 'ru':
          return `Ага! Детектив Когоро уверен: во всём виноват слабый кондиционер! Верно, Айнун?`;
        case 'zh':
          return `啊哈！名侦探毛利断定“${topic}”都是因为教室空调不够冷！对吧 Ainun？`;
        case 'ja':
          return `はっはっは！名探偵・小五郎の推理では「${topic}」の原因はエアコンの温度設定だ！そうだろAinun？`;
        case 'ko':
          return `아하! 명탐정 코고로의 추리로는 "${topic}" 문제도 교실 에어컨 탓이야! 맞지, Ainun?`;
        default:
          return `Aha! Sebagai Detektif Kogoro Mouri, saya pastikan akar masalah "${topic}" ini pasti gara-gara papan tulis kurang biru es! Betul tidak, Ainun?`;
      }
    });
  }

  if (speaker === 'ainun') {
    return makeAll((l) => {
      switch (l) {
        case 'su':
          return `Koréksi, Detéktif: 30 AI Ainun Superbrain geus mariksa "${topic}". Akar masalahna lain AC, tapi kurangna kontrol publik & literasi data.`;
        case 'en':
          return `Correction, Detective: Ainun Superbrain’s 30 specialists audited "${topic}". The root isn’t AC—it’s public oversight gaps and civic apathy.`;
        case 'ru':
          return `Поправка: 30 ИИ-специалистов Ainun Superbrain проверили тему «${topic}». Проблема — в нехватке контроля и прозрачности.`;
        case 'zh':
          return `纠正侦探：Ainun Superbrain 30 位专家刚核查完“${topic}”。根源不在空调，而在公共监督缺位与冷漠惯性。`;
        case 'ja':
          return `訂正します。Ainun Superbrainの30体のAIが「${topic}」を解析した結果、原因は情報公開とチェック機能の不足です。`;
        case 'ko':
          return `정정합니다. Ainun Superbrain 30명의 AI가 "${topic}" 데이터를 검증한 결과, 핵심 원인은 감시 공백과 무관심입니다.`;
        default:
          return `Koreksi cepat, Kogoro: 30 AI Ainun Superbrain baru memetakan "${topic}". Masalah utamanya adalah jurang antara narasi panggung dan akuntabilitas hasil nyata.`;
      }
    });
  }

  if (speaker === 'kristoper_asnawi') {
    return makeAll((l) => {
      switch (l) {
        case 'su':
          return `Tah leres! Cek Si Oren gé, soal "${topic}" tong ngan jadi penonton—minimal pariksa fakta & tanya hak urang!`;
        case 'en':
          return `Spot on! Si Oren says don’t stay a bystander on "${topic}"—verify the receipts, organize peers, and act!`;
        case 'ru':
          return `Точно! Си Орен призывает не молчать по теме «${topic}», а проверять факты и действовать!`;
        case 'zh':
          return `说得对！“小橙” Kristoper 建议别当旁观者——围绕“${topic}”一起核查证据、拿出行动！`;
        case 'ja':
          return `その通り！「Si Oren」ことクリストペルも賛成！傍観をやめて「${topic}」の根拠を確かめよう！`;
        case 'ko':
          return `맞아요! ‘시 오렌’ 크리스토퍼도 동의합니다. "${topic}" 이슈에서 구경만 하지 말고 직접 근거를 확인해요!`;
        default:
          return `Betul kata Ainun! Kata Si Oren mah, soal "${topic}" jangan cuma ngeluh di kolom komentar—baca datanya, tanya langsung, dan kawal aksinya!`;
      }
    });
  }

  // teteh_yoona
  return makeAll((l) => {
    switch (l) {
      case 'su':
        return `Teteh Yoona ngingetan ti sisi kauangan: unggal topik "${topic}" tungtungna kudu ngajaga kas séhat jeung gajian tim tetep aman!`;
      case 'en':
        return `Teteh Yoona from Finance here: every discussion on "${topic}" must protect real cashflow and keep team payday solid!`;
      case 'ru':
        return `Тетэ Юна (финансы): любая инициатива по «${topic}» должна беречь бюджет и своевременную зарплату команды!`;
      case 'zh':
        return `财务 Teteh Yoona 提醒：聊“${topic}”最终都要落到健康的现金流和按时发薪的底线上！`;
      case 'ja':
        return `財務のTeteh Yoonaです。「${topic}」の議論も、最後は健全な資金繰りとチームの給料日を守ることが肝心！`;
      case 'ko':
        return `재무 담당 Teteh Yoona입니다. "${topic}" 논의도 결국 건전한 현금 흐름과 팀의 급여일을 지키는 데서 출발해야 해요!`;
      default:
        return `Teteh Yoona bagian keuangan & gajian ikut bicara: mau bahas "${topic}" sehebat apa pun, ujungnya harus jelas itungan kasnya biar kerja tim berkah dan gajian tepat waktu!`;
    }
  });
}

function buildClosingBeatText(
  topic: string,
  lang: LanguageCode,
): Record<LanguageCode, string> {
  const makeAll = (fn: (l: LanguageCode) => string): Record<LanguageCode, string> => ({
    id: fn('id'),
    su: fn('su'),
    en: fn('en'),
    ar: fn('en'),
    ru: fn('ru'),
    zh: fn('zh'),
    ja: fn('ja'),
    ko: fn('ko'),
  });
  return makeAll((l) => {
    switch (l) {
      case 'su':
        return `Muhun sadayana, épisode "${topic}" cekap dugi ka dieu. Sing bener gawéna, jaga integritas waktu gajian, ulah apatis! Assalamu’alaikum warahmatullahi wabarakatuh, salam séhat!`;
      case 'en':
        return `Alright class, that wraps up "${topic}". Do honest work, earn your payday with integrity, and never drift into apathy! Assalamu’alaikum warahmatullahi wabarakatuh, stay sharp!`;
      case 'ru':
        return `На этом разбор темы «${topic}» завершён. Работайте честно, цените свой труд к дню зарплаты и не впадайте в апатию! Мир вам и здоровья!`;
      case 'zh':
        return `好了，本期“${topic}”课堂就到这里。踏实工作，让发薪日问心无愧，拒绝冷漠！祝大家平安健康，再会！`;
      case 'ja':
        return `これで「${topic}」の回を締めます。誠実に働き、胸を張れる給料日を迎え、無関心に流されないでください！それではご挨拶を込めて、また次回！`;
      case 'ko':
        return `이것으로 "${topic}" 편을 마칩니다. 성실히 일하고 떳떳한 급여일을 지키며 무관심에 물들지 마세요! 건강하고 평안한 인사 드립니다!`;
      default:
        return `Baik anak-anak dan tim, obrolan kita soal "${topic}" cukup sampai di sini. Ingat: kerja yang jujur, jaga berkah gajian tanpa drama, dan lawan sikap apatis! Assalamu’alaikum warahmatullahi wabarakatuh, salam sehat selalu!`;
    }
  });
}

function buildFinalWarningText(lang: LanguageCode): Record<LanguageCode, string> {
  return {
    id: 'Sebelum kamera mati... pesan terakhir dari Asep Sekelekton Si Tengkorak: Waspadalah, waspadalah!',
    su: 'Méméh kaméra pareum... pesen pamungkas ti Asep Sekelekton Si Tangkorak: Waspadalah, waspadalah!',
    en: 'Before the camera cuts... final sign-off from Asep Sekelekton: Waspadalah, waspadalah! (Stay vigilant!)',
    ar: 'Before the camera cuts... final sign-off from Asep Sekelekton: Waspadalah, waspadalah! (Stay vigilant!)',
    ru: 'Перед тем как погаснет камера... наказ Асепа Секелектона: Будьте бдительны, будьте бдительны! (Waspadalah, waspadalah!)',
    zh: '在镜头切黑之前……骷髅 Asep Sekelekton 的压轴叮嘱：提高警惕！（Waspadalah, waspadalah!）',
    ja: 'カメラが止まる前に……骨格マスコットAsep Sekelektonから最後の警告：Waspadalah, waspadalah!（油断するな！）',
    ko: '카메라가 꺼지기 전에… 시 텡코락 Asep Sekelekton의 마지막 한마디: Waspadalah, waspadalah! (경계하라!)',
  };
}

export function generateSatiricalEpisode(params: {
  topic: string;
  tone: StudioTone;
  sceneCount: 5 | 6 | 7;
  language: LanguageCode;
}): GeneratedEpisode {
  const cleanTopic =
    params.topic.trim() || STUDIO_TOPIC_PRESETS[0].label[params.language];
  const specialistsUsed = pickMatchedSpecialists(cleanTopic);

  const middlePool: Array<{
    speaker: CharacterId;
    expression: CharacterExpression;
    specialistId: string;
    shot: string;
  }> = [
    {
      speaker: 'asep_wacana',
      expression: 'satir',
      specialistId: 'sb-04-satir',
      shot: 'Medium Two-Shot · Satire Reaction',
    },
    {
      speaker: 'kogoro_mouri',
      expression: 'kaget',
      specialistId: 'sb-05-deduksi',
      shot: 'Comic Cut-In · Detective Overreach',
    },
    {
      speaker: 'ainun',
      expression: 'serius',
      specialistId: 'ainun-orchestrator',
      shot: 'Holographic Desk Shot · 30 AI Sync',
    },
    {
      speaker: 'kristoper_asnawi',
      expression: 'santai',
      specialistId: 'sb-06-eksekusi',
      shot: 'Mascot Action Frame · Si Oren',
    },
    {
      speaker: 'teteh_yoona',
      expression: 'serius',
      specialistId: 'teteh-yoona',
      shot: 'Ledger Close-Up · Payroll & Cashflow',
    },
  ];

  // Always: Beat 1 (Pak Guru A Idan opening + brief nameplate) + middle beats + Beat N-1 (Pak Guru A Idan closing) + Beat N (Asep Sekelekton warning)
  const middleCount = Math.max(2, params.sceneCount - 3);
  const selectedMiddle = middlePool.slice(0, middleCount);

  const beats: DialogueBeat[] = [
    {
      id: 'gen-beat-opening',
      speaker: 'pak_idan',
      specialistId: 'sb-11-kurikulum',
      expression: 'santai',
      showBriefNameplate: true,
      topicTag: {
        id: 'Opening Kelas Santai',
        su: 'Bubuka Kelas Santai',
        en: 'Kelas Santai Opening',
        ar: 'Kelas Santai Opening',
        ru: 'Открытие класса',
        zh: '轻松课堂开场',
        ja: 'リラックス教室オープニング',
        ko: '여유 교실 오프닝',
      },
      line: buildBeatText('pak_idan', cleanTopic, params.tone, params.language),
    },
    ...selectedMiddle.map((item, idx) => ({
      id: `gen-beat-mid-${idx + 1}`,
      speaker: item.speaker,
      specialistId: item.specialistId,
      expression: item.expression,
      topicTag: {
        id: `Babak ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        su: `Babak ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        en: `Scene ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        ar: `Scene ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        ru: `Сцена ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        zh: `第 ${idx + 2} 幕 · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        ja: `シーン ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
        ko: `장면 ${idx + 2} · ${CHARACTER_VISUAL_SPECS[item.speaker].nickname}`,
      },
      line: buildBeatText(item.speaker, cleanTopic, params.tone, params.language),
    })),
    {
      id: 'gen-beat-closing',
      speaker: 'pak_idan',
      specialistId: 'sb-30-sintesis',
      expression: 'waspada',
      isClosingSignature: true,
      topicTag: {
        id: 'Closing Kerja, Gajian & Salam',
        su: 'Panutup Gawé, Gajian & Salam',
        en: 'Closing: Work, Payday & Salam',
        ar: 'Closing: Work, Payday & Salam',
        ru: 'Финал: труд, зарплата и приветствие',
        zh: '结语：实干、发薪与问候',
        ja: '締め：誠実な仕事・給料日・挨拶',
        ko: '마무리: 성실한 일·급여·인사',
      },
      line: buildClosingBeatText(cleanTopic, params.language),
    },
    {
      id: 'gen-beat-sekelekton',
      speaker: 'asep_sekelekton',
      specialistId: 'sb-07-waspada',
      expression: 'waspada',
      isFinalWarning: true,
      topicTag: {
        id: 'Outro Si Tengkorak',
        su: 'Outro Si Tangkorak',
        en: 'Si Tengkorak Final Sting',
        ar: 'Si Tengkorak Final Sting',
        ru: 'Финал Си Тенгкорак',
        zh: '骷髅压轴警告',
        ja: '骨格マスコット締め警告',
        ko: '해골 마스코트 엔딩 경고',
      },
      line: buildFinalWarningText(params.language),
    },
  ];

  const scenes: StoryboardScene[] = beats.map((beat, idx) => {
    const spec = CHARACTER_VISUAL_SPECS[beat.speaker];
    const expr: CharacterExpression = beat.expression ?? 'santai';
    const exprName = EXPRESSION_LABELS[expr][params.language];
    const shotFraming =
      idx === 0
        ? 'Wide-to-Medium Establishing · Bookshelf Classroom + Brief Nameplate Flash'
        : idx === beats.length - 1
          ? 'Dramatic Mascot Close-Up · Navy Tuxedo + Gold Bow Tie Finger Point'
          : idx === beats.length - 2
            ? 'Warm Teacher Medium Shot · Glasses Glint & Payday Gesture'
            : selectedMiddle[idx - 1]?.shot ?? 'Medium Conversation Framing';

    const backdropCue =
      idx === 0
        ? 'Lively wooden bookshelves packed with electric-blue, gold & orange books; cool-ice daylight; brief nameplate toast "Dr. Anak Kiri Demograzy, S. Pd. M. Phil." fading after 3.5s.'
        : 'Relaxed semi-circular classroom desks, warm pendant glow balanced against cool-ice bluish-white room lighting, no rigid presentation slides.';

    const visualPrompt = `[LYCEUM|IX Style: Kelas Santai Pak Guru A Idan] Scene ${idx + 1}/${beats.length}: ${spec.artStyle.en} of ${beat.speaker} (${spec.nickname}) — ${spec.costumeNotes.en} Expression: ${exprName.toUpperCase()} (${spec.expressionCaptions[expr].en}). Framing: ${shotFraming}. Palette: deep electric blue #1864D9, gold #D99B16, cool ice bluish-white #F0F6FC, orange accent #F97316. Background: ${backdropCue}`;

    return {
      sceneNumber: idx + 1,
      beatId: beat.id,
      speaker: beat.speaker,
      expression: expr,
      shotFraming,
      backdropCue,
      dialogueLine: beat.line[params.language],
      visualPrompt,
    };
  });

  return {
    id: `ep-${Date.now()}`,
    title: cleanTopic,
    topic: cleanTopic,
    tone: params.tone,
    language: params.language,
    visualStyleAnchor: VISUAL_STYLE_ANCHOR,
    specialistsUsed,
    beats,
    scenes,
  };
}
