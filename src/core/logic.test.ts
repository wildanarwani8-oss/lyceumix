import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isCoolBluishWhite,
  parseInitialAutostart,
  resolveTheme,
  SUPPORTED_LANGUAGES,
  THEME_PALETTES,
} from './state';
import {UI_TRANSLATIONS} from '../data/translations';
import {
  AI_SPECIALISTS,
  consultAinunSuperbrain,
  filterSpecialists,
} from '../data/specialists';
import {
  assignSlotMedia,
  clearSlotMedia,
  computeTotalSequenceDuration,
  createDefaultTrailerSlots,
  reorderTrailerSlot,
  updateSlotDuration,
  updateSlotTransition,
} from '../data/trailerSequence';
import {CHARACTERS, DIALOGUE_BEATS} from '../data/dialogueScript';
import {
  CHARACTER_VISUAL_SPECS,
  EXPRESSION_LABELS,
  EXPRESSION_ORDER,
  VISUAL_STYLE_PALETTE,
} from '../data/characterSpecs';
import {PRIMARY_CHARACTER_PRODUCTION} from '../data/characterProduction';
import {
  generateSatiricalEpisode,
  STUDIO_TOPIC_PRESETS,
} from '../data/studioGenerator';
import {
  assessFormatSupport,
  buildExportPackageData,
  formatExportPackageTxt,
  getResolutionDimensions,
} from '../data/exportPackage';

test('supports all 8 required languages with complete UI, export, and trailer copy', () => {
  const expected = ['id', 'su', 'en', 'ar', 'ru', 'zh', 'ja', 'ko'];
  assert.deepEqual(
    SUPPORTED_LANGUAGES.map((l) => l.code),
    expected,
  );
  for (const code of expected) {
    const bundle = UI_TRANSLATIONS[code as keyof typeof UI_TRANSLATIONS];
    assert.ok(bundle.trailerTitle.length > 0);
    assert.ok(bundle.trailerManualNoteTitle.length > 0);
    assert.ok(bundle.slotCopy.wapres_imagine.title.length > 0);
    assert.ok(bundle.slotCopy.jokowi_clip.quote.length > 0);
    assert.ok(bundle.slotCopy.bahlil_clip.quote.length > 0);
    assert.ok(bundle.studioGenerateBtn.length > 0);
    assert.ok(bundle.videoDownloadHeading.length > 0);
    assert.ok(bundle.packageDownloadHeading.length > 0);
    assert.ok(bundle.downloadJsonBtn.length > 0);
    assert.ok(bundle.downloadTxtBtn.length > 0);
    assert.ok(bundle.specialistUploadBtn.length > 0);
    assert.ok(bundle.videoNotes.movTranscodeNote.length > 0);
    assert.ok(bundle.transitionNames.crossfade.length > 0);
  }
});

test('light theme uses cool bluish-white (not warm yellow) and resolves auto mode', () => {
  assert.equal(isCoolBluishWhite(THEME_PALETTES.light.bgPrimary), true);
  assert.equal(isCoolBluishWhite(THEME_PALETTES.light.bgSurface), true);
  assert.equal(isCoolBluishWhite('#FFFDF0'), false);
  assert.equal(resolveTheme('auto', true), 'dark');
  assert.equal(resolveTheme('auto', false), 'light');
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
});

test('Ainun Superbrain includes 30 AI specialists with Ainun and Teteh Yoona', () => {
  assert.equal(AI_SPECIALISTS.length, 30);
  const ainun = AI_SPECIALISTS.find((s) => s.name === 'Ainun');
  const yoona = AI_SPECIALISTS.find((s) => s.name === 'Teteh Yoona');
  assert.ok(ainun && ainun.division === 'orchestrator');
  assert.ok(yoona && yoona.division === 'finance');
  assert.equal(filterSpecialists(AI_SPECIALISTS, 'all', '').length, 30);
  assert.ok(filterSpecialists(AI_SPECIALISTS, 'finance', 'gajian').length >= 1);

  const consult = consultAinunSuperbrain('cek gajian tim', 'id');
  assert.ok(consult.specialistsUsed.includes('Ainun'));
  assert.ok(consult.specialistsUsed.includes('Teteh Yoona'));
});

test('Come Back Stronger trailer sequence preserves natural uploaded duration without forced clipping and updates transitions', () => {
  const initial = createDefaultTrailerSlots();
  assert.deepEqual(
    initial.map((s) => s.role),
    [
      'wapres_imagine',
      'jokowi_clip',
      'bahlil_clip',
      'wapres_return',
      'classroom_opening',
    ],
  );
  assert.equal(computeTotalSequenceDuration(initial), 18);

  const reordered = reorderTrailerSlot(initial, 1, 'down');
  assert.equal(reordered[1].role, 'bahlil_clip');
  assert.equal(reordered[2].role, 'jokowi_clip');
  assert.equal(reordered[1].order, 2);

  // Uploaded video with 14.6s natural length must NOT be truncated down to default 3.8s
  const withVideo = assignSlotMedia(
    reordered,
    'slot-jokowi-clip',
    'video',
    'blob:jokowi',
    'jokowi-full.mp4',
    14.6,
  );
  const jokowiSlot = withVideo.find((s) => s.id === 'slot-jokowi-clip')!;
  assert.equal(jokowiSlot.mediaKind, 'video');
  assert.equal(jokowiSlot.naturalDurationSec, 14.6);
  assert.equal(jokowiSlot.durationSec, 14.6);

  const editedDuration = updateSlotDuration(withVideo, 'slot-wapres-imagine', 9.5);
  assert.equal(editedDuration[0].durationSec, 9.5);

  const editedTrans = updateSlotTransition(
    editedDuration,
    'slot-wapres-imagine',
    'slide',
  );
  assert.equal(editedTrans[0].transition, 'slide');

  const cleared = clearSlotMedia(editedTrans, 'slot-jokowi-clip');
  const clearedJokowi = cleared.find((s) => s.id === 'slot-jokowi-clip')!;
  assert.equal(clearedJokowi.mediaKind, 'procedural');
  assert.equal(clearedJokowi.naturalDurationSec, undefined);
});

test('separated export helpers resolve 720p/1080p/4K, assess browser codecs honestly, and package JSON/TXT', () => {
  assert.deepEqual(
    {
      w: getResolutionDimensions('720p').width,
      h: getResolutionDimensions('720p').height,
    },
    {w: 1280, h: 720},
  );
  assert.deepEqual(
    {
      w: getResolutionDimensions('1080p').width,
      h: getResolutionDimensions('1080p').height,
    },
    {w: 1920, h: 1080},
  );
  assert.deepEqual(
    {
      w: getResolutionDimensions('4k').width,
      h: getResolutionDimensions('4k').height,
    },
    {w: 3840, h: 2160},
  );

  // Native WebM support
  const webmRes = assessFormatSupport('webm', (m) => m.includes('webm'));
  assert.equal(webmRes.actualExtension, 'webm');
  assert.equal(webmRes.isExactContainerMatch, true);
  assert.equal(webmRes.noteKey, 'webmNative');

  // MP4 fallback to WebM when browser lacks H.264 MediaRecorder support
  const mp4Fallback = assessFormatSupport('mp4', (m) => m.includes('webm'));
  assert.equal(mp4Fallback.actualExtension, 'webm');
  assert.equal(mp4Fallback.isExactContainerMatch, false);
  assert.equal(mp4Fallback.noteKey, 'mp4FallbackWebm');

  // MP4 native when browser supports it
  const mp4Native = assessFormatSupport('mp4', () => true);
  assert.equal(mp4Native.actualExtension, 'mp4');
  assert.equal(mp4Native.isExactContainerMatch, true);
  assert.equal(mp4Native.noteKey, 'mp4Native');

  // MOV honest transcode explanation
  const movSupport = assessFormatSupport('mov', (m) => m.includes('webm'));
  assert.equal(movSupport.isExactContainerMatch, false);
  assert.equal(movSupport.noteKey, 'movTranscodeNote');

  const slots = updateSlotTransition(
    createDefaultTrailerSlots(),
    'slot-wapres-imagine',
    'zoom',
  );
  const ep = generateSatiricalEpisode({
    topic: STUDIO_TOPIC_PRESETS[0].label.id,
    tone: 'satir_santai',
    sceneCount: 6,
    language: 'id',
  });
  const pkg = buildExportPackageData({
    slots,
    episode: ep,
    language: 'id',
    exportedAtIso: '2026-12-01T00:00:00.000Z',
  });
  assert.equal(pkg.trailerSequence.slots.length, 5);
  assert.equal(pkg.trailerSequence.slots[0].transition, 'zoom');
  assert.equal(pkg.episode.dialogueScript.length, 6);
  assert.equal(pkg.episode.storyboardPrompts.length, 6);

  const txt = formatExportPackageTxt(pkg);
  assert.match(txt, /Come Back Stronger/);
  assert.match(txt, /Transition: ZOOM/);
  assert.match(txt, /Pak Guru A Idan/);
  assert.match(txt, /Waspadalah, waspadalah!/i);
});

test('classroom dialogue uses Pak Guru A Idan, brief formal nameplate, required cast, and signature closing', () => {
  assert.equal(CHARACTERS.pak_idan.displayName, 'Pak Guru A Idan');
  assert.equal(
    CHARACTERS.pak_idan.formalNameplate,
    'Dr. Anak Kiri Demograzy, S. Pd. M. Phil.',
  );

  const firstBeat = DIALOGUE_BEATS[0];
  assert.equal(firstBeat.speaker, 'pak_idan');
  assert.equal(firstBeat.showBriefNameplate, true);

  const speakers = new Set(DIALOGUE_BEATS.map((b) => b.speaker));
  for (const required of [
    'pak_idan',
    'asep_wacana',
    'kogoro_mouri',
    'kristoper_asnawi',
    'asep_sekelekton',
    'ainun',
    'teteh_yoona',
  ] as const) {
    assert.ok(speakers.has(required), `Missing speaker: ${required}`);
  }

  const secondToLast = DIALOGUE_BEATS[DIALOGUE_BEATS.length - 2];
  const last = DIALOGUE_BEATS[DIALOGUE_BEATS.length - 1];
  assert.equal(secondToLast.speaker, 'pak_idan');
  assert.equal(secondToLast.isClosingSignature, true);
  assert.match(secondToLast.line.id.toLowerCase(), /gajian/);
  assert.equal(last.speaker, 'asep_sekelekton');
  assert.equal(last.isFinalWarning, true);
  assert.match(last.line.id.toLowerCase(), /waspadalah, waspadalah/);
});

test('character visual specs define 2D cel-shaded style, cartoon mascots, palette, and 5 expressions', () => {
  assert.match(CHARACTER_VISUAL_SPECS.pak_idan.artStyle.id, /2D Semi-Realistis/i);
  assert.equal(CHARACTER_VISUAL_SPECS.kristoper_asnawi.nickname, 'Si Oren');
  assert.equal(CHARACTER_VISUAL_SPECS.asep_sekelekton.nickname, 'Si Tengkorak');
  assert.equal(VISUAL_STYLE_PALETTE.length, 5);

  const languages = ['id', 'su', 'en', 'ru', 'zh', 'ja', 'ko'] as const;
  for (const expr of EXPRESSION_ORDER) {
    for (const lang of languages) {
      assert.ok(EXPRESSION_LABELS[expr][lang].length > 0);
      assert.ok(
        CHARACTER_VISUAL_SPECS.pak_idan.expressionCaptions[expr][lang].length > 0,
      );
    }
  }
});

test('primary character production manifest passes pose, layer, expression, and animation QC', () => {
  const primary = ['pak_idan', 'kristoper_asnawi', 'asep_sekelekton'] as const;
  const expectedLayers = [
    'portrait',
    'expression_badge',
    'nameplate',
    'contact_shadow',
    'active_halo',
  ];

  for (const id of primary) {
    const spec = PRIMARY_CHARACTER_PRODUCTION[id];
    assert.ok(spec.assetFileName.endsWith('.jpg'));
    assert.deepEqual(spec.layers, expectedLayers);
    assert.deepEqual(spec.expressions, EXPRESSION_ORDER);
    assert.ok(spec.pose.description.length > 0);
    assert.ok(spec.animation.idleBobHz > 0);
    assert.ok(spec.animation.speakingBobHz > spec.animation.idleBobHz);
    assert.ok(spec.animation.expressionPulseSec > 0);
    assert.deepEqual(spec.qc, {
      visualAssetPresent: true,
      fiveExpressionsMapped: true,
      poseMapped: true,
      layersMapped: true,
      animationMapped: true,
    });
  }
});

test('Script & Storyboard Studio generates anchored episodes with Pak Guru A Idan opening, gajian closing, and Sekelekton outro', () => {
  for (const sceneCount of [5, 6, 7] as const) {
    const ep = generateSatiricalEpisode({
      topic: STUDIO_TOPIC_PRESETS[0].label.id,
      tone: 'satir_santai',
      sceneCount,
      language: 'id',
    });
    assert.equal(ep.beats.length, sceneCount);
    assert.equal(ep.scenes.length, sceneCount);
    assert.equal(ep.beats[0].speaker, 'pak_idan');
    assert.equal(ep.beats[0].showBriefNameplate, true);
    assert.equal(ep.beats[ep.beats.length - 2].speaker, 'pak_idan');
    assert.equal(ep.beats[ep.beats.length - 2].isClosingSignature, true);
    assert.match(ep.beats[ep.beats.length - 2].line.id.toLowerCase(), /gajian/);
    assert.equal(ep.beats[ep.beats.length - 1].speaker, 'asep_sekelekton');
    assert.equal(ep.beats[ep.beats.length - 1].isFinalWarning, true);
    assert.match(
      ep.beats[ep.beats.length - 1].line.id.toLowerCase(),
      /waspadalah, waspadalah/,
    );
    assert.match(ep.scenes[0].visualPrompt, /Kelas Santai Pak Guru A Idan/);
  }
});

test('autostart query param parses cleanly', () => {
  assert.equal(parseInitialAutostart('?autostart=1'), true);
  assert.equal(parseInitialAutostart(''), false);
});
