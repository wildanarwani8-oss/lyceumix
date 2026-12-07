import assert from 'node:assert/strict';
import test from 'node:test';
import {SUPPORTED_LANGUAGES} from '../core/state';
import {CHARACTER_VISUAL_SPECS, EXPRESSION_LABELS} from './characterSpecs';
import {DIALOGUE_BEATS} from './dialogueScript';
import {AI_SPECIALISTS} from './specialists';
import {STUDIO_TOPIC_PRESETS} from './studioGenerator';
import {UI_TRANSLATIONS} from './translations';

const EXPECTED = ['id', 'su', 'en', 'ar', 'ru', 'zh', 'ja', 'ko'].sort();

test('LYCEUM exposes the additive eight-language set', () => {
  assert.deepEqual(SUPPORTED_LANGUAGES.map((language) => language.code).sort(), EXPECTED);
  assert.deepEqual(Object.keys(UI_TRANSLATIONS).sort(), EXPECTED);
});

test('every UI locale has the same complete key coverage as English', () => {
  const englishKeys = Object.keys(UI_TRANSLATIONS.en).sort();
  for (const language of EXPECTED) {
    assert.deepEqual(Object.keys(UI_TRANSLATIONS[language as keyof typeof UI_TRANSLATIONS]).sort(), englishKeys, language);
  }
});

test('character, dialogue, specialist, and studio content maps include Arabic fallback coverage', () => {
  for (const spec of Object.values(CHARACTER_VISUAL_SPECS)) {
    assert.ok(spec.artStyle.ar);
    assert.ok(spec.costumeNotes.ar);
    for (const captions of Object.values(spec.expressionCaptions)) assert.ok(captions.ar);
  }
  for (const labels of Object.values(EXPRESSION_LABELS)) assert.ok(labels.ar);
  for (const beat of DIALOGUE_BEATS) {
    assert.ok(beat.line.ar);
    assert.ok(beat.topicTag.ar);
    for (const choice of beat.choices ?? []) {
      assert.ok(choice.label.ar);
      assert.ok(choice.replyText.ar);
    }
  }
  for (const specialist of AI_SPECIALISTS) {
    assert.ok(specialist.role.ar);
    assert.ok(specialist.specialtySummary.ar);
  }
  for (const preset of STUDIO_TOPIC_PRESETS) assert.ok(preset.label.ar);
});
