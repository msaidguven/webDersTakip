import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  SuaybScene01Opening,
  SuaybScene02Map,
  SuaybScene03TradeCenter,
  SuaybScene04BeliefShift,
  SuaybScene05Cheating,
} from './Scene01To05';
import {
  SuaybScene06TawhidCall,
  SuaybScene07JusticeScale,
  SuaybScene08SocialOrder,
  SuaybScene09Mutaffifin,
  SuaybScene10DailyHonesty,
} from './Scene06To10';
import {
  SuaybScene11Reaction,
  SuaybScene12Mockery,
  SuaybScene13AncestorsClaim,
  SuaybScene14Islah,
  SuaybScene15HatibTitle,
} from './Scene11To15';
import {
  SuaybScene16Threats,
  SuaybScene17PastNations,
  SuaybScene18Summary,
  SuaybScene19Evaluation,
} from './Scene16To19';

export const HZ_SUAYB_SCENE_COMPONENTS: Record<string, React.ComponentType<PreviewSceneProps>> = {
  'iki-terazi-iki-sonuc': SuaybScene01Opening,
  'hz-suayb-ve-medyen': SuaybScene02Map,
  'medyen-ticaret-merkezi': SuaybScene03TradeCenter,
  'medyen-inanc-durumu': SuaybScene04BeliefShift,
  'ticarette-hile-ve-adaletsizlik': SuaybScene05Cheating,
  'hz-suayb-tevhit-cagrisi': SuaybScene06TawhidCall,
  'olcu-ve-tartida-adalet': SuaybScene07JusticeScale,
  'yeryuzunde-bozgunculuk-yapmamak': SuaybScene08SocialOrder,
  'mutaffifin-suresi-ve-hile': SuaybScene09Mutaffifin,
  'gunluk-hayatta-ticari-durustluk': SuaybScene10DailyHonesty,
  'medyen-halkinin-tepkisi': SuaybScene11Reaction,
  'alay-ve-inkarcilarin-tutumu': SuaybScene12Mockery,
  'atalarin-gelenegi-ve-mallar': SuaybScene13AncestorsClaim,
  'toplumsal-islah-ve-sabir': SuaybScene14Islah,
  'hatibul-enbiya-unvani': SuaybScene15HatibTitle,
  'taslama-ve-surgun-tehditleri': SuaybScene16Threats,
  'gecmis-kavimler-ve-medyenin-sonu': SuaybScene17PastNations,
  'konu-ozeti-hz-suaybin-mucadelesi': SuaybScene18Summary,
  'adim-adim-kontrol-ve-kapanis': SuaybScene19Evaluation,
};
