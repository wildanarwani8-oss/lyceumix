import type {CharacterId} from '../types';
import {ASEP_WACANA_SVG, KOGORO_MOURI_SVG} from './characterSpecs';

import pakIdanPortrait from '../assets/images/pak_idan_celshaded_1796191840492.jpg';
import kristoperSiOrenPortrait from '../assets/images/kristoper_si_oren_1796191840917.jpg';
import asepSekelektonPortrait from '../assets/images/asep_sekelekton_mascot_1796191842323.jpg';
import ainunPortrait from '../assets/images/ainun_ai_portrait_1796191841681.jpg';
import tetehYoonaPortrait from '../assets/images/teteh_yoona_portrait_1796191843419.jpg';
import classroomBookshelfBackdrop from '../assets/images/kelas_santai_bookshelves_1796191842468.jpg';

export const CLASSROOM_BACKDROP_SRC: string = classroomBookshelfBackdrop;

export const CHARACTER_PORTRAIT_URLS: Record<CharacterId, string> = {
  pak_idan: pakIdanPortrait,
  kristoper_asnawi: kristoperSiOrenPortrait,
  asep_sekelekton: asepSekelektonPortrait,
  ainun: ainunPortrait,
  teteh_yoona: tetehYoonaPortrait,
  asep_wacana: ASEP_WACANA_SVG,
  kogoro_mouri: KOGORO_MOURI_SVG,
};
