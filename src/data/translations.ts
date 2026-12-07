import type {
  LanguageCode,
  StudioTone,
  TrailerSlotRole,
  TransitionType,
} from '../types';

export interface UITextBundle {
  appSubtitle: string;
  navTrailer: string;
  navClassroom: string;
  navSuperbrain: string;
  themeLight: string;
  themeDark: string;
  themeAuto: string;
  enterXr: string;
  enterSim: string;
  trailerBadge: string;
  trailerTitle: string;
  trailerSubtitle: string;
  trailerManualNoteTitle: string;
  trailerManualNoteBody: string;
  trailerOpenStudioBtn: string;
  trailerExportVideoBtn: string;
  trailerPlay: string;
  trailerPause: string;
  trailerNext: string;
  trailerPrev: string;
  trailerEnterClass: string;
  trailerStudioHeading: string;
  trailerStudioHint: string;
  uploadSlotBtn: string;
  moveUpBtn: string;
  moveDownBtn: string;
  resetSequenceBtn: string;
  statusProcedural: string;
  statusUploadedPhoto: string;
  statusUploadedVideo: string;
  durationLabel: string;
  naturalDurationTag: string;
  transitionLabel: string;
  totalDurationLabel: string;
  transitionNames: Record<TransitionType, string>;
  classroomTitle: string;
  classroomSubtitle: string;
  prevBeat: string;
  nextBeat: string;
  jumpClosing: string;
  restartClass: string;
  resetDefaultEpisode: string;
  customEpisodeBadge: string;
  askAinunPlaceholder: string;
  askAinunBtn: string;
  expressionsBtn: string;
  expressionsTitle: string;
  expressionsSubtitle: string;
  superbrainTitle: string;
  superbrainSubtitle: string;
  matrixTabBtn: string;
  studioTabBtn: string;
  studioTitle: string;
  studioSubtitle: string;
  studioTopicLabel: string;
  studioTopicPlaceholder: string;
  studioToneLabel: string;
  studioScenesLabel: string;
  studioGenerateBtn: string;
  studioPlayInClassBtn: string;
  studioCopyPromptBtn: string;
  studioCopiedLabel: string;
  studioScriptHeading: string;
  studioStoryboardHeading: string;
  videoDownloadHeading: string;
  videoDownloadSubtitle: string;
  videoSourceLabel: string;
  videoSourceTrailer: string;
  videoSourceCombined: string;
  videoFormatLabel: string;
  videoResolutionLabel: string;
  videoRenderBtn: string;
  videoRenderingBtn: string;
  videoCancelBtn: string;
  videoReadyLink: string;
  videoPreparingLabel: string;
  videoRenderingSceneLabel: string;
  videoDoneLabel: string;
  videoNotes: {
    webmNative: string;
    mp4Native: string;
    mp4FallbackWebm: string;
    movTranscodeNote: string;
  };
  packageDownloadHeading: string;
  packageDownloadSubtitle: string;
  downloadJsonBtn: string;
  downloadTxtBtn: string;
  specialistUploadBtn: string;
  specialistReplaceBtn: string;
  specialistResetBtn: string;
  specialistPlaceholderTag: string;
  specialistCustomTag: string;
  toneLabels: Record<StudioTone, string>;
  searchPlaceholder: string;
  filterAll: string;
  filterOrchestrator: string;
  filterFinance: string;
  filterCivic: string;
  filterMedia: string;
  filterTech: string;
  filterField: string;
  totalSpecialistsLabel: string;
  assignedToLabel: string;
  hideHud: string;
  showHud: string;
  slotCopy: Record<
    TrailerSlotRole,
    {
      title: string;
      caption: string;
      quote: string;
    }
  >;
}

const BASE_UI_TRANSLATIONS: Record<Exclude<LanguageCode, 'ar'>, UITextBundle> = {
  id: {
    appSubtitle: 'Kelas Santai Pak Guru A Idan · Ainun Superbrain (30 AI)',
    navTrailer: 'Trailer',
    navClassroom: 'Ruang Kelas',
    navSuperbrain: 'Ainun Superbrain',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    themeAuto: 'Otomatis',
    enterXr: 'Masuk XR',
    enterSim: 'Simulator 3D',
    trailerBadge: 'PRODUKSI OTOMATIS · TRAILER COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      'Sequence pembuka otomatis siap putar dengan animasi, durasi, dan transisi bawaan—upload media lokal bersifat opsional.',
    trailerManualNoteTitle: 'Alur Otomatis Utama · Upload Lokal Opsional',
    trailerManualNoteBody:
      'Platform langsung memproduksi animasi sequence, durasi, naskah, dan storyboard otomatis tanpa mewajibkan upload. Jika Anda ingin menyisipkan foto Wapres atau klip Pak Jokowi / Pak Bahlil sendiri, gunakan tombol Upload Opsional—durasi asli klip tetap utuh tanpa dipotong paksa.',
    trailerOpenStudioBtn: 'Buka Studio Naskah & Storyboard',
    trailerExportVideoBtn: 'Unduh Video & Paket Naskah',
    trailerPlay: 'Putar Sequence',
    trailerPause: 'Jeda',
    trailerNext: 'Klip Berikutnya',
    trailerPrev: 'Klip Sebelumnya',
    trailerEnterClass: 'Masuk Ruang Kelas',
    trailerStudioHeading: 'Produksi Otomatis Sequence & Upload Opsional (5 Babak)',
    trailerStudioHint:
      'Atur durasi (detik) dan gaya transisi tiap babak secara bebas. Upload foto/video hanya bersifat opsional sebagai pengganti babak.',
    uploadSlotBtn: 'Upload Opsional',
    moveUpBtn: 'Naik',
    moveDownBtn: 'Turun',
    resetSequenceBtn: 'Reset Otomatis',
    statusProcedural: 'Animasi Otomatis',
    statusUploadedPhoto: 'Foto Opsional',
    statusUploadedVideo: 'Video Opsional',
    durationLabel: 'Durasi (dtk)',
    naturalDurationTag: 'Durasi Asli Klip',
    transitionLabel: 'Transisi',
    totalDurationLabel: 'Total Durasi',
    transitionNames: {
      cut: 'Potong Langsung (Cut)',
      crossfade: 'Crossfade Halus',
      slide: 'Geser Samping (Slide)',
      zoom: 'Zoom Masuk',
    },
    classroomTitle: 'Kelas Santai Pak Guru A Idan — LYCEUM|IX',
    classroomSubtitle: 'Ilustrasi 2D Cel-Shaded & Maskot Ekspresif Anti-Apatis',
    prevBeat: 'Sebelumnya',
    nextBeat: 'Lanjut',
    jumpClosing: 'Ke Closing',
    restartClass: 'Ulangi Kelas',
    resetDefaultEpisode: 'Episode Utama',
    customEpisodeBadge: 'Episode Studio',
    askAinunPlaceholder: 'Tanya Ainun Superbrain (30 AI spesialis)...',
    askAinunBtn: 'Tanya Ainun',
    expressionsBtn: 'Kartu Ekspresi & Gaya',
    expressionsTitle: 'Patokan Visual & Variasi Ekspresi Karakter',
    expressionsSubtitle:
      'Ilustrasi 2D semi-realistis (Pak Guru A Idan, Ainun, Teteh Yoona) & maskot kartun ekspresif (Si Oren Kristoper Asnawi, Si Tengkorak Asep Sekelekton). Klik ekspresi untuk pratinjau langsung di ruang kelas.',
    superbrainTitle: 'Ainun Superbrain — 30 AI & Studio Produksi',
    superbrainSubtitle:
      'Ainun sebagai orkestrator utama memadukan 30 AI spesialis tiap bidang tim, termasuk Teteh Yoona di bidang keuangan/gajian.',
    matrixTabBtn: 'Matriks 30 AI Spesialis',
    studioTabBtn: 'Studio Naskah & Storyboard',
    studioTitle: 'Generator Naskah, Storyboard & Video Studio',
    studioSubtitle:
      'Hasilkan naskah dialog satir anti-apatis, susunan adegan, render video otomatis, dan paket unduhan dokumen produksi.',
    studioTopicLabel: 'Topik / Isu Episode Satir',
    studioTopicPlaceholder: 'Tulis isu atau pilih preset di bawah...',
    studioToneLabel: 'Gaya Penyampaian',
    studioScenesLabel: 'Jumlah Adegan',
    studioGenerateBtn: 'Generate Naskah & Storyboard',
    studioPlayInClassBtn: 'Putar Episode di Ruang Kelas',
    studioCopyPromptBtn: 'Salin Prompt',
    studioCopiedLabel: 'Tersalin',
    studioScriptHeading: 'Naskah Dialog Karakter',
    studioStoryboardHeading: 'Storyboard & Prompt Produksi Visual',
    videoDownloadHeading: '1. Unduhan Video (Render Otomatis)',
    videoDownloadSubtitle:
      'Pilih format dan resolusi target untuk merender sequence otomatis maupun klip unggahan opsional langsung di browser.',
    videoSourceLabel: 'Sumber Render',
    videoSourceTrailer: 'Trailer Come Back Stronger (5 Babak)',
    videoSourceCombined: 'Trailer + Episode Kelas Lengkap',
    videoFormatLabel: 'Format Video',
    videoResolutionLabel: 'Resolusi',
    videoRenderBtn: 'Download Video',
    videoRenderingBtn: 'Merender Video...',
    videoCancelBtn: 'Batal Render',
    videoReadyLink: 'Unduh Ulang File Video',
    videoPreparingLabel: 'Menyiapkan media & kanvas render...',
    videoRenderingSceneLabel: 'Merender adegan',
    videoDoneLabel: 'Render selesai — mengunduh video.',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) didukung langsung secara native oleh encoder MediaRecorder browser pada 720p, 1080p, maupun 4K (bergantung performa GPU/CPU perangkat).',
      mp4Native:
        'Browser ini mendukung encoding H.264/MP4 secara native melalui MediaRecorder pada resolusi terpilih.',
      mp4FallbackWebm:
        'Catatan teknis jujur: encoder MediaRecorder di browser ini belum mendukung muxing kontainer MP4/H.264 secara native, sehingga output direkam sebagai master .webm berkualitas tinggi (siap dikonversi ke .mp4 via FFmpeg/editor).',
      movTranscodeNote:
        'Catatan teknis jujur: browser tidak menyediakan muxer QuickTime (.mov / ProRes) secara native lewat MediaRecorder; unduhan menghasilkan master stream browser (.webm/.mp4) untuk proses lanjutan transmux ke .mov (mis. ffmpeg -i master.webm output.mov).',
    },
    packageDownloadHeading: '2. Unduhan Paket Naskah, Storyboard & Prompt',
    packageDownloadSubtitle:
      'Unduh terpisah tanpa menunggu render video: lengkap dengan urutan sequence, durasi per klip, transisi, naskah dialog, dan prompt visual.',
    downloadJsonBtn: 'Unduh Paket Lengkap (.JSON)',
    downloadTxtBtn: 'Unduh Naskah & Prompt (.TXT)',
    specialistUploadBtn: 'Upload Foto',
    specialistReplaceBtn: 'Ganti Foto',
    specialistResetBtn: 'Reset',
    specialistPlaceholderTag: 'Badge Placeholder',
    specialistCustomTag: 'Foto Kustom',
    toneLabels: {
      satir_santai: 'Satir Santai Kelas',
      kritis_data: 'Kritis Berbasis Data & Kas',
      komedi_waspada: 'Komedi & Alarm Waspada',
    },
    searchPlaceholder: 'Cari spesialis, bidang, atau anggota tim...',
    filterAll: 'Semua (30)',
    filterOrchestrator: 'Orkestrator',
    filterFinance: 'Keuangan & Gajian',
    filterCivic: 'Kewargaan & Satir',
    filterMedia: 'Media & Retorika',
    filterTech: 'Teknologi & XR',
    filterField: 'Riset & Lapangan',
    totalSpecialistsLabel: 'Spesialis Aktif',
    assignedToLabel: 'Mendampingi',
    hideHud: 'Sembunyikan Panel',
    showHud: 'Tampilkan Panel',
    slotCopy: {
      wapres_imagine: {
        title: '1. Foto Wapres di Parlemen',
        caption:
          'Wapres duduk tenang di ruang parlemen, seolah membayangkan badai isu ke depan.',
        quote:
          '“Kalau ruang rapat bisa bicara, kira-kira siapa yang paling banyak melamun?”',
      },
      jokowi_clip: {
        title: '2. Klip Pak Jokowi',
        caption:
          'Potongan pernyataan keras yang viral di tengah dinamika publik.',
        quote: '“Dihina-hina saya akan lawan... saya masih sanggup!”',
      },
      bahlil_clip: {
        title: '3. Klip Pak Bahlil',
        caption:
          'Gestur menunjuk ke depan dengan gaya khas panggung politik.',
        quote: '“Dinda...” (sambil menunjuk arah kebijakan)',
      },
      wapres_return: {
        title: '4. Kembali ke Foto Wapres Duduk',
        caption:
          'Lamunan selesai—realitas kembali ke kursi parlemen sebelum tirai kelas terbuka.',
        quote:
          '“Dari lamunan parlemen, mari turun ke ruang belajar yang jujur.”',
      },
      classroom_opening: {
        title: '5. Opening Ruang Kelas Come Back Stronger',
        caption:
          'Transisi ke ruang kelas santai penuh rak buku. Come Back Stronger dimulai dengan obrolan 2D/3D tanpa slide kaku.',
        quote:
          '“Selamat datang di Kelas Santai Pak Guru A Idan — bukan rapat seremonial.”',
      },
    },
  },
  su: {
    appSubtitle: 'Kelas Santai Pak Guru A Idan · Ainun Superbrain (30 AI)',
    navTrailer: 'Trailer',
    navClassroom: 'Rohang Kelas',
    navSuperbrain: 'Ainun Superbrain',
    themeLight: 'Caang',
    themeDark: 'Poék',
    themeAuto: 'Otomatis',
    enterXr: 'Lebet XR',
    enterSim: 'Simulator 3D',
    trailerBadge: 'PRODUKSI OTOMATIS · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      'Runtuyan bubuka otomatis siap diputer kalawan durasi sarta transisi bawaan—unggah média lokal sipatna opsional.',
    trailerManualNoteTitle: 'Alur Otomatis Utama · Unggah Lokal Opsional',
    trailerManualNoteBody:
      'Platform langsung nyieun animasi runtuyan, durasi, naskah, jeung storyboard otomatis. Unggah poto Wapres atawa klip Pak Jokowi/Pak Bahlil ngan opsional sarta durasi asli klip henteu dipotong paksa.',
    trailerOpenStudioBtn: 'Buka Studio Naskah & Storyboard',
    trailerExportVideoBtn: 'Unduh Vidéo & Pakét Naskah',
    trailerPlay: 'Puter Runtuyan',
    trailerPause: 'Reureuh',
    trailerNext: 'Klip Salajengna',
    trailerPrev: 'Klip Saméméhna',
    trailerEnterClass: 'Lebet ka Rohang Kelas',
    trailerStudioHeading: 'Produksi Otomatis & Upload Opsional (5 Babak)',
    trailerStudioHint:
      'Atur durasi (detik) jeung transisi unggal babak. Unggah poto/vidéo sipatna opsional.',
    uploadSlotBtn: 'Upload Opsional',
    moveUpBtn: 'Naék',
    moveDownBtn: 'Turun',
    resetSequenceBtn: 'Reset Otomatis',
    statusProcedural: 'Animasi Otomatis',
    statusUploadedPhoto: 'Poto Opsional',
    statusUploadedVideo: 'Vidéo Opsional',
    durationLabel: 'Durasi (dtk)',
    naturalDurationTag: 'Durasi Asli Klip',
    transitionLabel: 'Transisi',
    totalDurationLabel: 'Total Durasi',
    transitionNames: {
      cut: 'Potong Langsung (Cut)',
      crossfade: 'Crossfade Lemes',
      slide: 'Gésér Samping (Slide)',
      zoom: 'Zoom Lebet',
    },
    classroomTitle: 'Kelas Santai Pak Guru A Idan — LYCEUM|IX',
    classroomSubtitle: 'Ilustrasi 2D Cel-Shaded & Maskot Éksprésif Anti-Apatis',
    prevBeat: 'Saméméhna',
    nextBeat: 'Teraskeun',
    jumpClosing: 'Ka Panutup',
    restartClass: 'Ulangi Kelas',
    resetDefaultEpisode: 'Épisode Utama',
    customEpisodeBadge: 'Épisode Studio',
    askAinunPlaceholder: 'Taros Ainun Superbrain (30 AI spésialis)...',
    askAinunBtn: 'Taros Ainun',
    expressionsBtn: 'Kartu Éksprési & Gaya',
    expressionsTitle: 'Patokan Visual & Variasi Éksprési Karakter',
    expressionsSubtitle:
      'Ilustrasi 2D semi-réalistis & maskot kartun Si Oren sareng Si Tangkorak. Klik éksprési pikeun langsung ningali parobahanana.',
    superbrainTitle: 'Ainun Superbrain — 30 AI & Studio Produksi',
    superbrainSubtitle:
      'Ainun salaku orkestrator utama ngahijikeun 30 AI spésialis dumasar widang tim, kaasup Teteh Yoona dina kauangan/gajian.',
    matrixTabBtn: 'Matriks 30 AI Spésialis',
    studioTabBtn: 'Studio Naskah & Storyboard',
    studioTitle: 'Generator Naskah, Storyboard & Studio Vidéo',
    studioSubtitle:
      'Jieun naskah dialog satir, rénder vidéo otomatis, sarta unduh pakét dokumén produksi sacara misah.',
    studioTopicLabel: 'Topik Épisode Satir',
    studioTopicPlaceholder: 'Serat topik atawa pilih conto di handap...',
    studioToneLabel: 'Gaya Obrolan',
    studioScenesLabel: 'Jumlah Adegan',
    studioGenerateBtn: 'Jieun Naskah & Storyboard',
    studioPlayInClassBtn: 'Puter di Rohang Kelas',
    studioCopyPromptBtn: 'Salin Prompt',
    studioCopiedLabel: 'Disalin',
    studioScriptHeading: 'Naskah Dialog Karakter',
    studioStoryboardHeading: 'Storyboard & Prompt Produksi',
    videoDownloadHeading: '1. Unduhan Vidéo (Rénder Otomatis)',
    videoDownloadSubtitle:
      'Pilih format jeung résolusi pikeun ngarénder runtuyan otomatis atawa média opsional langsung di browser.',
    videoSourceLabel: 'Sumber Rénder',
    videoSourceTrailer: 'Trailer Come Back Stronger (5 Babak)',
    videoSourceCombined: 'Trailer + Épisode Kelas Lengkep',
    videoFormatLabel: 'Format Vidéo',
    videoResolutionLabel: 'Résolusi',
    videoRenderBtn: 'Download Vidéo',
    videoRenderingBtn: 'Ngarénder Vidéo...',
    videoCancelBtn: 'Batal',
    videoReadyLink: 'Unduh Deui File Vidéo',
    videoPreparingLabel: 'Nyiapkeun média & kanvas rénder...',
    videoRenderingSceneLabel: 'Ngarénder adegan',
    videoDoneLabel: 'Rénder réngsé — ngunduh vidéo.',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) dirojong langsung ku encoder MediaRecorder browser dina 720p, 1080p, atawa 4K (gumantung kamampuan perangkat).',
      mp4Native:
        'Browser ieu ngarojong encoding H.264/MP4 langsung ngaliwatan MediaRecorder.',
      mp4FallbackWebm:
        'Catetan téknis jujur: encoder MediaRecorder browser ieu teu acan ngarojong muxing kontainer MP4 sacara native, janten hasilna direkam jadi master .webm kualitas luhur (siap dikonversi ka .mp4 ku FFmpeg).',
      movTranscodeNote:
        'Catetan téknis jujur: browser teu gaduh muxer QuickTime (.mov) sacara native dina MediaRecorder; unduhan ngahasilkeun master stream (.webm/.mp4) pikeun prosés lanjutan transmux ka .mov.',
    },
    packageDownloadHeading: '2. Unduhan Pakét Naskah, Storyboard & Prompt',
    packageDownloadSubtitle:
      'Unduh langsung tanpa prosés rénder vidéo: ngawengku runtuyan, durasi, transisi, naskah, sarta prompt adegan.',
    downloadJsonBtn: 'Unduh Pakét (.JSON)',
    downloadTxtBtn: 'Unduh Naskah & Prompt (.TXT)',
    specialistUploadBtn: 'Upload Poto',
    specialistReplaceBtn: 'Ganti Poto',
    specialistResetBtn: 'Reset',
    specialistPlaceholderTag: 'Badge Placeholder',
    specialistCustomTag: 'Poto Kustom',
    toneLabels: {
      satir_santai: 'Satir Santai Kelas',
      kritis_data: 'Kritis Data & Anggaran',
      komedi_waspada: 'Komédi & Alarm Waspada',
    },
    searchPlaceholder: 'Pilari spésialis, widang, atawa anggota tim...',
    filterAll: 'Sadayana (30)',
    filterOrchestrator: 'Orkestrator',
    filterFinance: 'Kauangan & Gajian',
    filterCivic: 'Kawargaan & Satir',
    filterMedia: 'Média & Rétorika',
    filterTech: 'Téknologi & XR',
    filterField: 'Riset & Lapangan',
    totalSpecialistsLabel: 'Spésialis Aktif',
    assignedToLabel: 'Ngaping',
    hideHud: 'Sumputkeun Panel',
    showHud: 'Témbongkeun Panel',
    slotCopy: {
      wapres_imagine: {
        title: '1. Poto Wapres di Parlemén',
        caption:
          'Wapres calik anteng di rohang parlemén, siga keur ngabayangkeun isu ka hareup.',
        quote:
          '“Upami korsi parlemén tiasa nyarios, saha nu panglobana ngalamun?”',
      },
      jokowi_clip: {
        title: '2. Klip Pak Jokowi',
        caption: 'Potongan pernyataan tegas di tengah dinamika publik.',
        quote: '“Dihina-hina abdi bakal ngalawan... abdi masih sanggup!”',
      },
      bahlil_clip: {
        title: '3. Klip Pak Bahlil',
        caption: 'Gaya nunjuk ka hareup dina panggung kawijakan.',
        quote: '“Dinda...” (bari nunjuk ka hareup)',
      },
      wapres_return: {
        title: '4. Balik deui ka Poto Wapres Calik',
        caption:
          'Lamunan réngsé—kaméra balik ka korsi parlemén saméméh kelas dibuka.',
        quote: '“Tina lamunan parlemén, hayu turun ka kelas nu jujur.”',
      },
      classroom_opening: {
        title: '5. Bubuka Rohang Kelas Come Back Stronger',
        caption:
          'Transisi ka rohang kelas santai pinuh rak buku. Come Back Stronger dimimitian tanpa slide kaku.',
        quote:
          '“Wilujeng sumping di kelas santai — sanés rapat sérémonial.”',
      },
    },
  },
  en: {
    appSubtitle: 'Kelas Santai Pak Guru A Idan · Ainun Superbrain (30 AI)',
    navTrailer: 'Trailer',
    navClassroom: 'Classroom',
    navSuperbrain: 'Ainun Superbrain',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeAuto: 'Auto',
    enterXr: 'Enter XR',
    enterSim: '3D Simulator',
    trailerBadge: 'AUTO-PRODUCTION · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      'Auto-produced opening sequence ready to play with built-in animation, timing, and transitions—local media uploads are optional overrides.',
    trailerManualNoteTitle: 'Automatic Production First · Optional Local Overrides',
    trailerManualNoteBody:
      'The platform automatically produces sequence animation, timing, script, and storyboards out of the box. Optional local uploads (VP photo, Pak Jokowi, Pak Bahlil clips) never force-trim your clip duration and include full duration & transition controls.',
    trailerOpenStudioBtn: 'Open Script & Storyboard Studio',
    trailerExportVideoBtn: 'Download Video & Script Package',
    trailerPlay: 'Play Sequence',
    trailerPause: 'Pause',
    trailerNext: 'Next Clip',
    trailerPrev: 'Prev Clip',
    trailerEnterClass: 'Enter Classroom',
    trailerStudioHeading: 'Auto-Sequence Production & Optional Uploads (5 Beats)',
    trailerStudioHint:
      'Fine-tune clip duration (sec) and transitions per beat. Local photo/video uploads are optional.',
    uploadSlotBtn: 'Optional Upload',
    moveUpBtn: 'Up',
    moveDownBtn: 'Down',
    resetSequenceBtn: 'Reset Auto',
    statusProcedural: 'Auto Animation',
    statusUploadedPhoto: 'Optional Photo',
    statusUploadedVideo: 'Optional Video',
    durationLabel: 'Duration (s)',
    naturalDurationTag: 'Original Clip Length',
    transitionLabel: 'Transition',
    totalDurationLabel: 'Total Runtime',
    transitionNames: {
      cut: 'Hard Cut',
      crossfade: 'Smooth Crossfade',
      slide: 'Side Slide',
      zoom: 'Zoom In',
    },
    classroomTitle: 'Kelas Santai Pak Guru A Idan — LYCEUM|IX',
    classroomSubtitle: '2D Cel-Shaded Illustration & Expressive Mascots',
    prevBeat: 'Previous',
    nextBeat: 'Continue',
    jumpClosing: 'Skip to Closing',
    restartClass: 'Restart Class',
    resetDefaultEpisode: 'Main Episode',
    customEpisodeBadge: 'Studio Episode',
    askAinunPlaceholder: 'Ask Ainun Superbrain (30 AI specialists)...',
    askAinunBtn: 'Ask Ainun',
    expressionsBtn: 'Expressions & Style Guide',
    expressionsTitle: 'Visual Benchmark & Character Expression Cards',
    expressionsSubtitle:
      'Semi-realistic 2D cel-shaded cast (Pak Guru A Idan, Ainun, Teteh Yoona) & expressive cartoon mascots (Si Oren Kristoper Asnawi, Si Tengkorak Asep Sekelekton). Select any mood to preview.',
    superbrainTitle: 'Ainun Superbrain — 30 AI & Production Studio',
    superbrainSubtitle:
      'Ainun orchestrates 30 role-matched AI specialists across the team, including Teteh Yoona in finance and payroll.',
    matrixTabBtn: '30 AI Specialists Matrix',
    studioTabBtn: 'Script & Storyboard Studio',
    studioTitle: 'Script, Storyboard & Video Production Studio',
    studioSubtitle:
      'Auto-generate satirical anti-apathy scripts, render production videos directly in-browser, or download complete script and prompt bundles.',
    studioTopicLabel: 'Satirical Episode Topic',
    studioTopicPlaceholder: 'Enter a topic or pick a preset below...',
    studioToneLabel: 'Delivery Tone',
    studioScenesLabel: 'Scene Count',
    studioGenerateBtn: 'Generate Script & Storyboard',
    studioPlayInClassBtn: 'Play Episode in Classroom',
    studioCopyPromptBtn: 'Copy Prompt',
    studioCopiedLabel: 'Copied',
    studioScriptHeading: 'Character Dialogue Script',
    studioStoryboardHeading: 'Visual Storyboard & Production Prompts',
    videoDownloadHeading: '1. Video Download (Auto Render)',
    videoDownloadSubtitle:
      'Choose target format and resolution to render the automatic sequence (and any optional uploaded media) with transitions.',
    videoSourceLabel: 'Render Scope',
    videoSourceTrailer: 'Come Back Stronger Trailer (5 Beats)',
    videoSourceCombined: 'Trailer + Full Classroom Episode',
    videoFormatLabel: 'Video Format',
    videoResolutionLabel: 'Resolution',
    videoRenderBtn: 'Download Video',
    videoRenderingBtn: 'Rendering Video...',
    videoCancelBtn: 'Cancel Render',
    videoReadyLink: 'Re-download Rendered Video',
    videoPreparingLabel: 'Preparing assets & render canvas...',
    videoRenderingSceneLabel: 'Rendering scene',
    videoDoneLabel: 'Render complete — downloading video.',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) is natively supported by browser MediaRecorder at 720p, 1080p, and 4K (4K throughput depends on device CPU/GPU headroom).',
      mp4Native:
        'This browser supports native H.264/MP4 encoding via MediaRecorder at your chosen resolution.',
      mp4FallbackWebm:
        'Honest technical note: this browser’s MediaRecorder does not natively mux MP4/H.264 containers, so output is recorded as a high-bitrate .webm master (ready to remux to .mp4 with FFmpeg or an NLE).',
      movTranscodeNote:
        'Honest technical note: browsers cannot natively mux QuickTime (.mov / ProRes) via MediaRecorder; download produces a browser master stream (.webm/.mp4) ready for FFmpeg transmuxing (e.g. ffmpeg -i master.webm output.mov).',
    },
    packageDownloadHeading: '2. Script, Storyboard & Prompt Package Download',
    packageDownloadSubtitle:
      'Instant separated export without video rendering: includes dialogue script, sequence order, per-clip durations, transitions, and scene prompts.',
    downloadJsonBtn: 'Download Package (.JSON)',
    downloadTxtBtn: 'Download Script & Prompts (.TXT)',
    specialistUploadBtn: 'Upload Photo',
    specialistReplaceBtn: 'Replace Photo',
    specialistResetBtn: 'Reset',
    specialistPlaceholderTag: 'Badge Placeholder',
    specialistCustomTag: 'Custom Portrait',
    toneLabels: {
      satir_santai: 'Relaxed Classroom Satire',
      kritis_data: 'Data & Budget Critique',
      komedi_waspada: 'Comedy & Vigilance Sting',
    },
    searchPlaceholder: 'Search specialists, fields, or teammates...',
    filterAll: 'All (30)',
    filterOrchestrator: 'Orchestrator',
    filterFinance: 'Finance & Payroll',
    filterCivic: 'Civic & Satire',
    filterMedia: 'Media & Rhetoric',
    filterTech: 'Tech & XR',
    filterField: 'Field & Research',
    totalSpecialistsLabel: 'Active Specialists',
    assignedToLabel: 'Paired with',
    hideHud: 'Hide Panel',
    showHud: 'Show Panel',
    slotCopy: {
      wapres_imagine: {
        title: '1. VP Seated in Parliament Photo',
        caption:
          'The Vice President sits quietly in parliament as if imagining what comes next.',
        quote:
          '“If parliamentary chairs could talk, who would be daydreaming the loudest?”',
      },
      jokowi_clip: {
        title: '2. Pak Jokowi Clip',
        caption: 'Sharp viral soundbite amid public debate.',
        quote:
          '“Mocked and insulted, I will fight back... I am still standing!”',
      },
      bahlil_clip: {
        title: '3. Pak Bahlil Clip',
        caption: 'Pointing forward with unmistakable stage energy.',
        quote: '“Dinda...” (pointing ahead)',
      },
      wapres_return: {
        title: '4. Back to VP Seated Photo',
        caption:
          'The daydream settles back into the chamber right before class opens.',
        quote:
          '“From parliamentary daydreams straight into an honest classroom.”',
      },
      classroom_opening: {
        title: '5. Come Back Stronger Classroom Opening',
        caption:
          'Transition into the bookshelf-lined classroom. Come Back Stronger opens with character banter, not stiff slides.',
        quote:
          '“Welcome to Kelas Santai Pak Guru A Idan — no stiff slide decks here.”',
      },
    },
  },
  ru: {
    appSubtitle: 'Класс Пак Гуру А Идана · Ainun Superbrain (30 ИИ)',
    navTrailer: 'Трейлер',
    navClassroom: 'Класс',
    navSuperbrain: 'Ainun Superbrain',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    themeAuto: 'Авто',
    enterXr: 'Войти в XR',
    enterSim: '3D-симулятор',
    trailerBadge: 'АВТОПРОИЗВОДСТВО · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      'Автоматический пролог с готовой анимацией, таймингом и переходами — локальные файлы добавляются только по желанию.',
    trailerManualNoteTitle: 'Автосценарий в приоритете · Загрузка по желанию',
    trailerManualNoteBody:
      'Платформа сама собирает последовательность, длительность, переходы и раскадровку. Загрузка фото или видео остаётся опциональной без принудительной обрезки клипов.',
    trailerOpenStudioBtn: 'Открыть студию сценариев',
    trailerExportVideoBtn: 'Скачать видео и пакет',
    trailerPlay: 'Воспроизвести',
    trailerPause: 'Пауза',
    trailerNext: 'Следующий',
    trailerPrev: 'Предыдущий',
    trailerEnterClass: 'Войти в класс',
    trailerStudioHeading: 'Автомонтаж и опциональная загрузка (5 сцен)',
    trailerStudioHint:
      'Настраивайте длительность (сек) и тип перехода каждой сцены. Загрузка медиа необязательна.',
    uploadSlotBtn: 'Загрузить (опц.)',
    moveUpBtn: 'Вверх',
    moveDownBtn: 'Вниз',
    resetSequenceBtn: 'Сбросить авто',
    statusProcedural: 'Автоанимация',
    statusUploadedPhoto: 'Фото (опц.)',
    statusUploadedVideo: 'Видео (опц.)',
    durationLabel: 'Длит. (с)',
    naturalDurationTag: 'Исходная длина',
    transitionLabel: 'Переход',
    totalDurationLabel: 'Общая длит.',
    transitionNames: {
      cut: 'Склейка (Cut)',
      crossfade: 'Плавный наплыв',
      slide: 'Сдвиг (Slide)',
      zoom: 'Приближение (Zoom)',
    },
    classroomTitle: 'Kelas Santai Pak Guru A Idan — LYCEUM|IX',
    classroomSubtitle: '2D Cel-Shaded и выразительные маскоты',
    prevBeat: 'Назад',
    nextBeat: 'Далее',
    jumpClosing: 'К финалу',
    restartClass: 'Сначала',
    resetDefaultEpisode: 'Основная серия',
    customEpisodeBadge: 'Серия из студии',
    askAinunPlaceholder: 'Спросить Ainun Superbrain (30 ИИ)...',
    askAinunBtn: 'Спросить',
    expressionsBtn: 'Эмоции и стиль',
    expressionsTitle: 'Визуальный эталон и карточки эмоций',
    expressionsSubtitle:
      '2D cel-shaded персонажи и выразительные маскоты Си Орен и Си Тенгкорак. Нажмите на эмоцию для предпросмотра.',
    superbrainTitle: 'Ainun Superbrain — 30 ИИ и Студия',
    superbrainSubtitle:
      'Айнун координирует 30 профильных ИИ-специалистов, включая Тетэ Юну по финансам и зарплате.',
    matrixTabBtn: 'Матрица 30 ИИ',
    studioTabBtn: 'Студия сценариев и раскадровки',
    studioTitle: 'Генератор сценариев, рендера и промптов',
    studioSubtitle:
      'Создавайте сатирические диалоги, рендерите видео и скачивайте пакеты раскадровки отдельно.',
    studioTopicLabel: 'Тема выпуска',
    studioTopicPlaceholder: 'Введите тему или выберите шаблон...',
    studioToneLabel: 'Тональность',
    studioScenesLabel: 'Число сцен',
    studioGenerateBtn: 'Создать сценарий и раскадровку',
    studioPlayInClassBtn: 'Разыграть в классе',
    studioCopyPromptBtn: 'Копировать промпт',
    studioCopiedLabel: 'Скопировано',
    studioScriptHeading: 'Сценарий диалога',
    studioStoryboardHeading: 'Раскадровка и визуальные промпты',
    videoDownloadHeading: '1. Загрузка видео (авторендер)',
    videoDownloadSubtitle:
      'Выберите формат и разрешение для рендеринга последовательности и загруженных клипов прямо в браузере.',
    videoSourceLabel: 'Источник рендера',
    videoSourceTrailer: 'Трейлер Come Back Stronger (5 сцен)',
    videoSourceCombined: 'Трейлер + Полная серия в классе',
    videoFormatLabel: 'Формат',
    videoResolutionLabel: 'Разрешение',
    videoRenderBtn: 'Скачать видео',
    videoRenderingBtn: 'Рендеринг...',
    videoCancelBtn: 'Отмена',
    videoReadyLink: 'Скачать готовое видео ещё раз',
    videoPreparingLabel: 'Подготовка сцен и холста...',
    videoRenderingSceneLabel: 'Рендеринг сцены',
    videoDoneLabel: 'Готово — скачиваем видео.',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) поддерживается браузерным MediaRecorder напрямую в 720p, 1080p и 4K.',
      mp4Native:
        'Этот браузер поддерживает нативное кодирование H.264/MP4 через MediaRecorder.',
      mp4FallbackWebm:
        'Техническое примечание: MediaRecorder в этом браузере не поддерживает нативный MP4, поэтому видео сохраняется как мастер .webm (готовый к конвертации в .mp4 через FFmpeg).',
      movTranscodeNote:
        'Техническое примечание: браузер не умеет собирать QuickTime (.mov) через MediaRecorder; скачивается мастер-файл (.webm/.mp4) для последующей переупаковки в .mov через FFmpeg.',
    },
    packageDownloadHeading: '2. Скачать пакет сценария, раскадровки и промптов',
    packageDownloadSubtitle:
      'Мгновенная загрузка без рендера видео: полный сценарий, порядок сцен, тайминги, переходы и промпты.',
    downloadJsonBtn: 'Скачать пакет (.JSON)',
    downloadTxtBtn: 'Скачать сценарий (.TXT)',
    specialistUploadBtn: 'Загрузить фото',
    specialistReplaceBtn: 'Заменить фото',
    specialistResetBtn: 'Сброс',
    specialistPlaceholderTag: 'Бейдж-заглушка',
    specialistCustomTag: 'Своё фото',
    toneLabels: {
      satir_santai: 'Лёгкая сатира класса',
      kritis_data: 'Анализ бюджета и цифр',
      komedi_waspada: 'Комедия и сигнал бдительности',
    },
    searchPlaceholder: 'Поиск специалиста, области или участника...',
    filterAll: 'Все (30)',
    filterOrchestrator: 'Оркестратор',
    filterFinance: 'Финансы',
    filterCivic: 'Общество',
    filterMedia: 'Медиа',
    filterTech: 'Технологии',
    filterField: 'Полевые',
    totalSpecialistsLabel: 'Активных ИИ',
    assignedToLabel: 'Команда',
    hideHud: 'Скрыть панель',
    showHud: 'Показать панель',
    slotCopy: {
      wapres_imagine: {
        title: '1. Фото вице-президента в парламенте',
        caption:
          'Вице-президент сидит в зале заседаний, словно воображая грядущие события.',
        quote: '«Если бы кресла парламента говорили, кто мечтал бы громче всех?»',
      },
      jokowi_clip: {
        title: '2. Клип Пака Джокови',
        caption: 'Резкая реплика в центре общественной полемики.',
        quote: '«Когда меня оскорбляют — я дам отпор... я всё ещё способен!»',
      },
      bahlil_clip: {
        title: '3. Клип Пака Бахлила',
        caption: 'Указывающий жест в сторону будущей повестки.',
        quote: '«Динда...» (указывая вперёд)',
      },
      wapres_return: {
        title: '4. Возврат к фото вице-президента',
        caption: 'Мысли возвращаются в зал перед открытием дверей класса.',
        quote: '«От парламентских раздумий — в честный разговор в классе.»',
      },
      classroom_opening: {
        title: '5. Открытие класса Come Back Stronger',
        caption: 'Переход в живой класс с книжными полками без скучных слайдов.',
        quote: '«Добро пожаловать в живую беседу без шаблонных презентаций.»',
      },
    },
  },
  zh: {
    appSubtitle: 'Pak Guru A Idan 轻松课堂 · Ainun Superbrain (30 AI)',
    navTrailer: '预告片',
    navClassroom: '轻松教室',
    navSuperbrain: 'Ainun 超脑',
    themeLight: '浅色冰蓝',
    themeDark: '深色',
    themeAuto: '自动',
    enterXr: '进入 XR',
    enterSim: '3D 模拟器',
    trailerBadge: '自动制作优先 · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      '内置自动动画、时长与转场，无需上传即可播放与导出；本地照片/视频仅作可选替换，且绝不强行裁剪原片时长。',
    trailerManualNoteTitle: '自动生成为主 · 本地素材可选覆盖',
    trailerManualNoteBody:
      '系统自动编排五幕动画、剧本与转场；若需替换副总统照片或佐科威/巴赫利尔视频，可使用“可选上传”，系统将自动识别并保留完整原片时长。',
    trailerOpenStudioBtn: '打开剧本与分镜工作室',
    trailerExportVideoBtn: '下载视频与剧本包',
    trailerPlay: '播放序列',
    trailerPause: '暂停',
    trailerNext: '下一片段',
    trailerPrev: '上一片段',
    trailerEnterClass: '进入教室',
    trailerStudioHeading: '自动序列制作与可选上传（5 幕）',
    trailerStudioHint:
      '自由调节每幕时长（秒）与转场效果，本地上传完全可选。',
    uploadSlotBtn: '可选上传',
    moveUpBtn: '上移',
    moveDownBtn: '下移',
    resetSequenceBtn: '恢复自动编排',
    statusProcedural: '自动动画',
    statusUploadedPhoto: '可选图片',
    statusUploadedVideo: '可选视频',
    durationLabel: '时长(秒)',
    naturalDurationTag: '保留原片时长',
    transitionLabel: '转场',
    totalDurationLabel: '总时长',
    transitionNames: {
      cut: '硬切 (Cut)',
      crossfade: '平滑叠化',
      slide: '侧滑切入',
      zoom: '推镜缩放',
    },
    classroomTitle: 'Pak Guru A Idan 轻松教室 — LYCEUM|IX',
    classroomSubtitle: '2D 半写实赛璐璐与表现力卡通吉祥物',
    prevBeat: '上一句',
    nextBeat: '继续对话',
    jumpClosing: '跳至结语',
    restartClass: '重头开始',
    resetDefaultEpisode: '默认主线',
    customEpisodeBadge: '工作室新剧本',
    askAinunPlaceholder: '向 Ainun Superbrain（30位AI专家）提问...',
    askAinunBtn: '询问 Ainun',
    expressionsBtn: '角色表情与画风规范',
    expressionsTitle: '视觉基准与角色表情变化卡',
    expressionsSubtitle:
      '2D 半写实人物与“小橙” Kristoper、“骷髅” Asep Sekelekton 吉祥物。点击表情即可在教室中实时切换。',
    superbrainTitle: 'Ainun Superbrain — 30 AI 与视频制作工作室',
    superbrainSubtitle:
      '主控核心 Ainun 统筹 30 位团队专属 AI 专家，包括负责财务与发薪的 Teteh Yoona。',
    matrixTabBtn: '30 AI 专家矩阵',
    studioTabBtn: '剧本与分镜工作室',
    studioTitle: '剧本、分镜与视频导出工作室',
    studioSubtitle:
      '生成“Kelas Santai Pak Guru A Idan”风格剧本，支持在线视频渲染下载与文本/JSON 分镜包分开导出。',
    studioTopicLabel: '本期讽刺议题',
    studioTopicPlaceholder: '输入议题或选择下方预设...',
    studioToneLabel: '表达风格',
    studioScenesLabel: '分镜幕数',
    studioGenerateBtn: '生成剧本与分镜',
    studioPlayInClassBtn: '在 3D 教室中上演',
    studioCopyPromptBtn: '复制提示词',
    studioCopiedLabel: '已复制',
    studioScriptHeading: '角色对话剧本',
    studioStoryboardHeading: '视觉分镜与制作提示词',
    videoDownloadHeading: '1. 视频下载（自动合成渲染）',
    videoDownloadSubtitle:
      '选择目标格式与分辨率，直接在浏览器中将自动序列与可选媒体合成为视频文件。',
    videoSourceLabel: '渲染范围',
    videoSourceTrailer: 'Come Back Stronger 预告（5 幕）',
    videoSourceCombined: '预告 + 完整课堂剧本',
    videoFormatLabel: '视频格式',
    videoResolutionLabel: '分辨率',
    videoRenderBtn: '下载视频',
    videoRenderingBtn: '正在渲染视频...',
    videoCancelBtn: '取消渲染',
    videoReadyLink: '重新下载已渲染视频',
    videoPreparingLabel: '正在准备素材与画布...',
    videoRenderingSceneLabel: '正在渲染场景',
    videoDoneLabel: '渲染完成，正在下载视频。',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) 由浏览器 MediaRecorder 原生支持，可输出 720p、1080p 与 4K。',
      mp4Native: '当前浏览器原生支持通过 MediaRecorder 编码 H.264/MP4。',
      mp4FallbackWebm:
        '技术说明：当前浏览器的 MediaRecorder 暂不支持原生封装 MP4，因此将导出高码率 .webm 母带文件（可用 FFmpeg 快速转封为 .mp4）。',
      movTranscodeNote:
        '技术说明：浏览器 MediaRecorder 无法原生封装 QuickTime (.mov / ProRes)，将导出浏览器母带流（.webm/.mp4）以便后续用 FFmpeg 转为 .mov。',
    },
    packageDownloadHeading: '2. 剧本、分镜与提示词包下载',
    packageDownloadSubtitle:
      '无需等待视频渲染，立即下载完整对话剧本、序列顺序、每幕时长、转场参数与分镜提示词。',
    downloadJsonBtn: '下载完整包 (.JSON)',
    downloadTxtBtn: '下载剧本与提示词 (.TXT)',
    specialistUploadBtn: '上传头像',
    specialistReplaceBtn: '更换头像',
    specialistResetBtn: '重置',
    specialistPlaceholderTag: '徽章占位',
    specialistCustomTag: '自定义头像',
    toneLabels: {
      satir_santai: '轻松课堂讽刺',
      kritis_data: '预算与数据锐评',
      komedi_waspada: '喜剧反讽与警醒',
    },
    searchPlaceholder: '搜索专家、领域或团队成员...',
    filterAll: '全部 (30)',
    filterOrchestrator: '总控核心',
    filterFinance: '财务与发薪',
    filterCivic: '公民与讽刺',
    filterMedia: '媒体与修辞',
    filterTech: '技术与 XR',
    filterField: '调研与行动',
    totalSpecialistsLabel: '在线专家',
    assignedToLabel: '协作对象',
    hideHud: '收起面板',
    showHud: '展开面板',
    slotCopy: {
      wapres_imagine: {
        title: '1. 副总统坐在议会厅照片',
        caption: '副总统静坐议会席间，仿佛正在构想接下来的风云变幻。',
        quote: '“如果议会座椅会说话，谁的思绪飘得最远？”',
      },
      jokowi_clip: {
        title: '2. 佐科威（Pak Jokowi）片段',
        caption: '舆论漩涡中的强硬回应原声。',
        quote: '“被人羞辱我必反击……我依然撑得住！”',
      },
      bahlil_clip: {
        title: '3. 巴赫利尔（Pak Bahlil）片段',
        caption: '手指向前、气场十足的经典画面。',
        quote: '“Dinda……”（边说边向前指）',
      },
      wapres_return: {
        title: '4. 回到副总统静坐照片',
        caption: '画面收回议会坐姿，随后推开教室大门。',
        quote: '“从议会沉思，走进坦诚幽默的课堂现场。”',
      },
      classroom_opening: {
        title: '5. 轻松教室 Come Back Stronger 开场',
        caption: '切换至书架林立的轻松教室，拒绝枯燥 PPT。',
        quote: '“欢迎来到轻松对话课堂——这里不念枯燥 PPT。”',
      },
    },
  },
  ja: {
    appSubtitle: 'Pak Guru A Idan リラックス教室 · Ainun Superbrain (30 AI)',
    navTrailer: 'トレーラー',
    navClassroom: '教室トーク',
    navSuperbrain: 'Ainun 超脳',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeAuto: '自動',
    enterXr: 'XR 開始',
    enterSim: '3D シミュレータ',
    trailerBadge: '自動制作メイン · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      'アップロード不要で即再生・即動画化できる自動アニメーション＆トランジション構成。ローカル素材の追加は任意です。',
    trailerManualNoteTitle: '自動制作が主軸 · ローカル追加は任意',
    trailerManualNoteBody:
      '台本・尺・トランジション・アニメーションは自動で組まれます。写真や動画を手動で差し込む場合も、元のクリップ尺を強制カットせず自然に再生します。',
    trailerOpenStudioBtn: '台本＆絵コンテスタジオを開く',
    trailerExportVideoBtn: '動画＆台本パッケージ出力',
    trailerPlay: '連続再生',
    trailerPause: '一時停止',
    trailerNext: '次のクリップ',
    trailerPrev: '前のクリップ',
    trailerEnterClass: '教室へ入る',
    trailerStudioHeading: '自動シーケンス制作＆任意アップロード（5幕）',
    trailerStudioHint:
      '各シーンの秒数とトランジションを自由に調整できます。メディア追加は任意です。',
    uploadSlotBtn: '任意アップロード',
    moveUpBtn: '上へ',
    moveDownBtn: '下へ',
    resetSequenceBtn: '自動順に戻す',
    statusProcedural: '自動アニメ',
    statusUploadedPhoto: '任意写真',
    statusUploadedVideo: '任意動画',
    durationLabel: '秒数 (s)',
    naturalDurationTag: '元の再生時間',
    transitionLabel: 'トランジション',
    totalDurationLabel: '合計時間',
    transitionNames: {
      cut: 'カット (Cut)',
      crossfade: 'クロスフェード',
      slide: 'スライド',
      zoom: 'ズームイン',
    },
    classroomTitle: 'Pak Guru A Idan リラックス教室 — LYCEUM|IX',
    classroomSubtitle: '2D セルシェーディング＆表現豊かなマスコット',
    prevBeat: '前へ',
    nextBeat: '次へ',
    jumpClosing: 'エンディングへ',
    restartClass: '最初から',
    resetDefaultEpisode: '通常エピソード',
    customEpisodeBadge: 'スタジオ台本',
    askAinunPlaceholder: 'Ainun Superbrain（30体のAI専門家）に質問...',
    askAinunBtn: 'Ainunに聞く',
    expressionsBtn: '表情＆スタイルガイド',
    expressionsTitle: 'ビジュアル基準＆キャラクター表情カード',
    expressionsSubtitle:
      '2Dセミリアル（Pak Guru A Idan、Ainun、Teteh Yoona）＆カートゥーンマスコット（Si Oren、Si Tengkorak）。クリックで表情を確認できます。',
    superbrainTitle: 'Ainun Superbrain — 30 AI ＆ 制作スタジオ',
    superbrainSubtitle:
      '統括AI Ainunが財務・給与担当のTeteh Yoonaを含む30の専門AIを連携。',
    matrixTabBtn: '30 AI 専門家マトリクス',
    studioTabBtn: '台本＆絵コンテスタジオ',
    studioTitle: '台本・絵コンテ＆動画書き出しスタジオ',
    studioSubtitle:
      '「Kelas Santai Pak Guru A Idan」基準で台本生成、ブラウザ動画書き出し、台本パッケージ出力を分離して実行できます。',
    studioTopicLabel: '風刺エピソードのテーマ',
    studioTopicPlaceholder: 'テーマを入力するか下から選択...',
    studioToneLabel: 'トーン',
    studioScenesLabel: 'シーン数',
    studioGenerateBtn: '台本＆絵コンテを生成',
    studioPlayInClassBtn: '教室で再生する',
    studioCopyPromptBtn: 'プロンプトをコピー',
    studioCopiedLabel: 'コピー済',
    studioScriptHeading: 'キャラクター対話台本',
    studioStoryboardHeading: '絵コンテ＆制作プロンプト',
    videoDownloadHeading: '1. 動画ダウンロード（自動レンダリング）',
    videoDownloadSubtitle:
      '形式と解像度を選び、自動シーケンスや任意アップロード素材をブラウザ上で直接レンダリングします。',
    videoSourceLabel: '出力範囲',
    videoSourceTrailer: 'Come Back Stronger 予告（5幕）',
    videoSourceCombined: '予告＋本編教室エピソード',
    videoFormatLabel: '形式',
    videoResolutionLabel: '解像度',
    videoRenderBtn: '動画をダウンロード',
    videoRenderingBtn: 'レンダリング中...',
    videoCancelBtn: '中止',
    videoReadyLink: '書き出し動画を再ダウンロード',
    videoPreparingLabel: 'メディアとキャンバスを準備中...',
    videoRenderingSceneLabel: 'シーン描画中',
    videoDoneLabel: '完了 — 動画をダウンロードします。',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8) はブラウザの MediaRecorder で720p・1080p・4Kを直接出力できます。',
      mp4Native:
        'このブラウザは MediaRecorder による H.264/MP4 エンコードをネイティブサポートしています。',
      mp4FallbackWebm:
        '技術注記：現在のブラウザの MediaRecorder は MP4 出力に未対応のため、高品質 .webm マスターとして書き出します（FFmpeg等で .mp4 変換可能）。',
      movTranscodeNote:
        '技術注記：ブラウザは QuickTime (.mov / ProRes) の直接出力に非対応のため、変換用マスター（.webm/.mp4）として保存されます。',
    },
    packageDownloadHeading: '2. 台本・絵コンテ・プロンプト出力',
    packageDownloadSubtitle:
      '動画レンダリング待ちなしで、セリフ台本・順番・秒数・トランジション・プロンプトを即時保存できます。',
    downloadJsonBtn: 'パッケージ出力 (.JSON)',
    downloadTxtBtn: '台本＆プロンプト (.TXT)',
    specialistUploadBtn: '画像を追加',
    specialistReplaceBtn: '画像変更',
    specialistResetBtn: 'リセット',
    specialistPlaceholderTag: 'バッジ表示',
    specialistCustomTag: 'カスタム画像',
    toneLabels: {
      satir_santai: 'リラックス教室風刺',
      kritis_data: 'データ・予算批判',
      komedi_waspada: 'コメディ＆警戒アラート',
    },
    searchPlaceholder: '専門家・分野・メンバーを検索...',
    filterAll: 'すべて (30)',
    filterOrchestrator: '統括AI',
    filterFinance: '財務・給与',
    filterCivic: '社会・風刺',
    filterMedia: 'メディア',
    filterTech: '技術・XR',
    filterField: '調査・現場',
    totalSpecialistsLabel: '稼働AI',
    assignedToLabel: '担当ペア',
    hideHud: 'パネルを隠す',
    showHud: 'パネルを表示',
    slotCopy: {
      wapres_imagine: {
        title: '1. 議会に座る副大統領の写真',
        caption: '議場で静かに腰掛け、これからの展開を思い描くようなワンシーン。',
        quote: '「議場の椅子が話せたら、誰が一番妄想していると言うだろう？」',
      },
      jokowi_clip: {
        title: '2. ジョコウィ氏のクリップ',
        caption: '議論の中で放たれた力強いフレーズ。',
        quote: '「侮辱されれば立ち向かう……まだ私はやれる！」',
      },
      bahlil_clip: {
        title: '3. バフリル氏のクリップ',
        caption: '前方を指差しながら語りかける特徴的なカット。',
        quote: '「ディンダ……」と前を指差す',
      },
      wapres_return: {
        title: '4. 副大統領の着席写真へ戻る',
        caption: '回想から再び議場へ戻り、教室の扉が開く。',
        quote: '「議場の空想から、本音の教室へ。」',
      },
      classroom_opening: {
        title: '5. Come Back Stronger 教室オープニング',
        caption: '本棚の並ぶリラックス教室へ転換。堅苦しいスライドなしで開幕。',
        quote: '「ようこそ、気楽に語り合う教室へ。」',
      },
    },
  },
  ko: {
    appSubtitle: 'Pak Guru A Idan 여유 교실 · Ainun Superbrain (30 AI)',
    navTrailer: '트레일러',
    navClassroom: '교실 대화',
    navSuperbrain: 'Ainun 슈퍼브레인',
    themeLight: '라이트',
    themeDark: '다크',
    themeAuto: '자동',
    enterXr: 'XR 시작',
    enterSim: '3D 시뮬레이터',
    trailerBadge: '자동 제작 우선 · COME BACK STRONGER',
    trailerTitle: 'Come Back Stronger',
    trailerSubtitle:
      '별도 업로드 없이 바로 재생·렌더링되는 자동 애니메이션 및 전환 시퀀스—로컬 파일 업로드는 선택 사항입니다.',
    trailerManualNoteTitle: '자동 제작 기본 · 선택적 로컬 업로드',
    trailerManualNoteBody:
      '시퀀스·길이·전환·스토리보드가 자동 구성됩니다. 사진/영상 업로드는 선택 사항이며, 업로드된 클립의 원본 길이를 강제로 자르지 않고 그대로 유지합니다.',
    trailerOpenStudioBtn: '대본 & 스토리보드 스튜디오 열기',
    trailerExportVideoBtn: '비디오 & 대본 패키지 다운로드',
    trailerPlay: '시퀀스 재생',
    trailerPause: '일시정지',
    trailerNext: '다음 클립',
    trailerPrev: '이전 클립',
    trailerEnterClass: '교실로 입장',
    trailerStudioHeading: '자동 시퀀스 제작 & 선택적 업로드 (5단계)',
    trailerStudioHint:
      '각 구간의 재생 시간(초)과 전환 효과를 조절하세요. 미디어 업로드는 선택 사항입니다.',
    uploadSlotBtn: '선택 업로드',
    moveUpBtn: '위로',
    moveDownBtn: '아래로',
    resetSequenceBtn: '자동 순서 복원',
    statusProcedural: '자동 애니메이션',
    statusUploadedPhoto: '선택 사진',
    statusUploadedVideo: '선택 영상',
    durationLabel: '길이(초)',
    naturalDurationTag: '원본 클립 길이',
    transitionLabel: '전환',
    totalDurationLabel: '총 길이',
    transitionNames: {
      cut: '하드 컷 (Cut)',
      crossfade: '부드러운 크로스페이드',
      slide: '측면 슬라이드',
      zoom: '줌 인',
    },
    classroomTitle: 'Pak Guru A Idan 여유 교실 — LYCEUM|IX',
    classroomSubtitle: '2D 셀 셰이딩 일러스트 & 생동감 있는 마스코트',
    prevBeat: '이전',
    nextBeat: '다음',
    jumpClosing: '엔딩으로',
    restartClass: '처음부터',
    resetDefaultEpisode: '기본 에피소드',
    customEpisodeBadge: '스튜디오 대본',
    askAinunPlaceholder: 'Ainun Superbrain(30명의 AI 전문가)에게 질문...',
    askAinunBtn: 'Ainun 호출',
    expressionsBtn: '표정 & 스타일 가이드',
    expressionsTitle: '시각 기준 & 캐릭터 표정 카드',
    expressionsSubtitle:
      '2D 세미 리얼리즘(Pak Guru A Idan, Ainun, Teteh Yoona) & 카툰 마스코트(Si Oren, Si Tengkorak). 표정을 눌러 바로 미리 보세요.',
    superbrainTitle: 'Ainun Superbrain — 30 AI & 제작 스튜디오',
    superbrainSubtitle:
      '총괄 AI Ainun이 재무·급여 담당 Teteh Yoona를 포함한 30개 분야별 전문 AI를 조율합니다.',
    matrixTabBtn: '30 AI 전문가 매트릭스',
    studioTabBtn: '대본 & 스토리보드 스튜디오',
    studioTitle: '대본·스토리보드 & 비디오 내보내기 스튜디오',
    studioSubtitle:
      '"Kelas Santai Pak Guru A Idan" 기준으로 대본 생성, 브라우저 내 비디오 렌더링 다운로드, 대본/프롬프트 패키지 다운로드를 분리 제공합니다.',
    studioTopicLabel: '풍자 에피소드 주제',
    studioTopicPlaceholder: '주제를 입력하거나 아래 프리셋을 선택하세요...',
    studioToneLabel: '톤앤매너',
    studioScenesLabel: '장면 수',
    studioGenerateBtn: '대본 & 스토리보드 생성',
    studioPlayInClassBtn: '교실에서 바로 재생',
    studioCopyPromptBtn: '프롬프트 복사',
    studioCopiedLabel: '복사됨',
    studioScriptHeading: '캐릭터 대화 대본',
    studioStoryboardHeading: '스토리보드 & 영상 제작 프롬프트',
    videoDownloadHeading: '1. 비디오 다운로드 (자동 렌더링)',
    videoDownloadSubtitle:
      '포맷과 해상도를 선택해 자동 시퀀스 및 선택 업로드 미디어를 브라우저에서 바로 렌더링합니다.',
    videoSourceLabel: '렌더 범위',
    videoSourceTrailer: 'Come Back Stronger 트레일러 (5단계)',
    videoSourceCombined: '트레일러 + 교실 에피소드 전체',
    videoFormatLabel: '포맷',
    videoResolutionLabel: '해상도',
    videoRenderBtn: '비디오 다운로드',
    videoRenderingBtn: '렌더링 중...',
    videoCancelBtn: '취소',
    videoReadyLink: '렌더링된 파일 다시 다운로드',
    videoPreparingLabel: '미디어 및 캔버스 준비 중...',
    videoRenderingSceneLabel: '장면 렌더링 중',
    videoDoneLabel: '렌더링 완료 — 다운로드를 시작합니다.',
    videoNotes: {
      webmNative:
        'WebM (VP9/VP8)은 브라우저 MediaRecorder에서 720p, 1080p, 4K 인코딩을 직접 지원합니다.',
      mp4Native:
        '현재 브라우저는 MediaRecorder를 통한 H.264/MP4 네이티브 인코딩을 지원합니다.',
      mp4FallbackWebm:
        '기술 안내: 이 브라우저의 MediaRecorder는 네이티브 MP4 컨테이너를 지원하지 않아 고비트레이트 .webm 마스터로 저장됩니다 (FFmpeg 등으로 .mp4 변환 가능).',
      movTranscodeNote:
        '기술 안내: 브라우저는 QuickTime(.mov / ProRes) 직접 패키징을 지원하지 않아 후처리용 마스터 스트림(.webm/.mp4)으로 다운로드됩니다.',
    },
    packageDownloadHeading: '2. 대본·스토리보드·프롬프트 패키지 다운로드',
    packageDownloadSubtitle:
      '비디오 렌더링 없이 즉시 저장: 대화 대본, 시퀀스 순서, 길이, 전환 설정, 장면별 시각 프롬프트 포함.',
    downloadJsonBtn: '전체 패키지 (.JSON)',
    downloadTxtBtn: '대본 & 프롬프트 (.TXT)',
    specialistUploadBtn: '사진 업로드',
    specialistReplaceBtn: '사진 교체',
    specialistResetBtn: '초기화',
    specialistPlaceholderTag: '배지 플레이스홀더',
    specialistCustomTag: '사용자 사진',
    toneLabels: {
      satir_santai: '여유로운 교실 풍자',
      kritis_data: '데이터·예산 비평',
      komedi_waspada: '코미디 & 경계 경고',
    },
    searchPlaceholder: '전문가, 분야 또는 팀원 검색...',
    filterAll: '전체 (30)',
    filterOrchestrator: '총괄 오케스트레이터',
    filterFinance: '재무·급여',
    filterCivic: '시민·풍자',
    filterMedia: '미디어·수사',
    filterTech: '기술·XR',
    filterField: '현장·리서치',
    totalSpecialistsLabel: '활성 전문가',
    assignedToLabel: '협업 대상',
    hideHud: '패널 숨기기',
    showHud: '패널 보기',
    slotCopy: {
      wapres_imagine: {
        title: '1. 의회에 앉아 있는 부통령 사진',
        caption: '의회 좌석에 조용히 앉아 앞으로 벌어질 일을 상상하는 듯한 장면.',
        quote: '“의회 의자가 말을 할 수 있다면, 누가 가장 크게 상상에 빠졌을까?”',
      },
      jokowi_clip: {
        title: '2. 조코위(Pak Jokowi) 클립',
        caption: '거센 논쟁 속에서 나온 단호한 발언 컷.',
        quote: '“모욕당하면 맞설 것이다… 나는 아직 건재하다!”',
      },
      bahlil_clip: {
        title: '3. 바흘릴(Pak Bahlil) 클립',
        caption: '앞을 가리키며 외치는 특유의 제스처.',
        quote: '“딘다…” (앞을 가리키며)',
      },
      wapres_return: {
        title: '4. 다시 앉아 있는 부통령 사진으로',
        caption: '상상이 끝나고 교실 문이 열리기 직전 의회 좌석으로 돌아옵니다.',
        quote: '“의회의 상상을 뒤로하고, 솔직한 교실로 들어갑니다.”',
      },
      classroom_opening: {
        title: '5. Come Back Stronger 교실 오프닝',
        caption: '책장이 가득한 자유 교실로 전환! 딱딱한 슬라이드 없이 대화가 시작됩니다.',
        quote: '“형식적인 회의가 아닌 진짜 대화의 교실에 오신 걸 환영합니다.”',
      },
    },
  },
};

 // Arabic is a complete, key-safe locale bundle. Untranslated long-form copy
 // inherits the reviewed English source until dedicated Arabic copy is approved.
 export const UI_TRANSLATIONS: Record<LanguageCode, UITextBundle> = {
   ...BASE_UI_TRANSLATIONS,
   ar: {
     ...BASE_UI_TRANSLATIONS.en,
     appSubtitle: 'فصل ممتع مع الأستاذ أيدان · العقل الفائق عينون (30 خبيرًا)',
     navTrailer: 'المقدمة',
     navClassroom: 'الفصل الدراسي',
     navSuperbrain: 'العقل الفائق عينون',
     themeLight: 'فاتح',
     themeDark: 'داكن',
     themeAuto: 'تلقائي',
     enterXr: 'الدخول إلى الواقع الممتد',
     enterSim: 'محاكاة ثلاثية الأبعاد',
     trailerTitle: 'عد أقوى',
     classroomTitle: 'الفصل الدراسي',
     classroomSubtitle: 'تعلّم وتبادل الأفكار في فصل تفاعلي',
     superbrainTitle: 'العقل الفائق عينون',
     superbrainSubtitle: 'تنسيق الخبراء والذكاء الاصطناعي',
     studioTitle: 'استوديو النصوص والقصص المصورة',
     studioGenerateBtn: 'إنشاء النص والقصة المصورة',
     studioPlayInClassBtn: 'تشغيل في الفصل',
     searchPlaceholder: 'ابحث عن خبير أو مجال أو عضو فريق...',
     hideHud: 'إخفاء اللوحة',
     showHud: 'إظهار اللوحة',
   },
 };