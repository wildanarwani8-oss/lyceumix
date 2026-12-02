import type {CharacterExpression, CharacterId} from '../types';

export type CharacterPoseId = 'open_gesture' | 'rally_point' | 'warning_finger';

export interface CharacterProductionSpec {
  id: CharacterId;
  assetFileName: string;
  pose: {
    id: CharacterPoseId;
    description: string;
    baseRotationZ: number;
    speakingTilt: number;
    speakingLift: number;
  };
  layers: readonly ['portrait', 'expression_badge', 'nameplate', 'contact_shadow', 'active_halo'];
  expressions: readonly CharacterExpression[];
  animation: {
    idleBobHz: number;
    speakingBobHz: number;
    expressionPulseSec: number;
  };
  qc: {
    visualAssetPresent: boolean;
    fiveExpressionsMapped: boolean;
    poseMapped: boolean;
    layersMapped: boolean;
    animationMapped: boolean;
  };
}

/**
 * Production manifest for the three approved lead characters.
 * Portrait files remain the source of truth; this manifest adds the
 * integration contract for pose, expression, layer order, and motion.
 */
export const PRIMARY_CHARACTER_PRODUCTION: Record<
  'pak_idan' | 'kristoper_asnawi' | 'asep_sekelekton',
  CharacterProductionSpec
> = {
  pak_idan: {
    id: 'pak_idan',
    assetFileName: 'pak_idan_celshaded_1796191840492.jpg',
    pose: {
      id: 'open_gesture',
      description: 'Open, relaxed teaching gesture with flexible hands.',
      baseRotationZ: 0,
      speakingTilt: 0.032,
      speakingLift: 0.045,
    },
    layers: ['portrait', 'expression_badge', 'nameplate', 'contact_shadow', 'active_halo'],
    expressions: ['santai', 'satir', 'serius', 'kaget', 'waspada'],
    animation: {idleBobHz: 1.4, speakingBobHz: 4.8, expressionPulseSec: 0.45},
    qc: {
      visualAssetPresent: true,
      fiveExpressionsMapped: true,
      poseMapped: true,
      layersMapped: true,
      animationMapped: true,
    },
  },
  kristoper_asnawi: {
    id: 'kristoper_asnawi',
    assetFileName: 'kristoper_si_oren_1796191840917.jpg',
    pose: {
      id: 'rally_point',
      description: 'Energetic forward point for practical field action.',
      baseRotationZ: -0.018,
      speakingTilt: 0.045,
      speakingLift: 0.055,
    },
    layers: ['portrait', 'expression_badge', 'nameplate', 'contact_shadow', 'active_halo'],
    expressions: ['santai', 'satir', 'serius', 'kaget', 'waspada'],
    animation: {idleBobHz: 1.55, speakingBobHz: 5.2, expressionPulseSec: 0.42},
    qc: {
      visualAssetPresent: true,
      fiveExpressionsMapped: true,
      poseMapped: true,
      layersMapped: true,
      animationMapped: true,
    },
  },
  asep_sekelekton: {
    id: 'asep_sekelekton',
    assetFileName: 'asep_sekelekton_mascot_1796191842323.jpg',
    pose: {
      id: 'warning_finger',
      description: 'Signature raised-finger warning pose for the closing beat.',
      baseRotationZ: 0.018,
      speakingTilt: 0.038,
      speakingLift: 0.05,
    },
    layers: ['portrait', 'expression_badge', 'nameplate', 'contact_shadow', 'active_halo'],
    expressions: ['santai', 'satir', 'serius', 'kaget', 'waspada'],
    animation: {idleBobHz: 1.35, speakingBobHz: 4.5, expressionPulseSec: 0.48},
    qc: {
      visualAssetPresent: true,
      fiveExpressionsMapped: true,
      poseMapped: true,
      layersMapped: true,
      animationMapped: true,
    },
  },
};

export function isPrimaryCharacter(id: CharacterId): id is keyof typeof PRIMARY_CHARACTER_PRODUCTION {
  return id in PRIMARY_CHARACTER_PRODUCTION;
}
