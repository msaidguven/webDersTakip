import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  SevrScene01Opening,
  SevrScene02SanRemo,
  SevrScene03TevfikPasa,
  SevrScene04MilneLine,
  SevrScene05SaltanatSurasi,
  SevrScene06SevrSigning,
} from './Scene01To06';
import {
  SevrScene07Partition,
  SevrScene08Straits,
  SevrScene09ArmyFinance,
  SevrScene10Capitulations,
  SevrScene11Evaluation,
  SevrScene12LegalIntro,
} from './Scene07To12';
import {
  SevrScene13MebusanClosure,
  SevrScene14LegalInvalidity,
  SevrScene15TbmmRejection,
  SevrScene16TraitorResolution,
  SevrScene17RasihEfendi,
  SevrScene18MustafaKemal,
} from './Scene13To18';
import {
  SevrScene19NationalImpact,
  SevrScene20SummaryPrep,
  SevrScene21SummaryLegal,
  SevrScene22SolvedQuestion,
  SevrScene23Closing,
} from './Scene19To23';

export const SEVR_ANTLASMASI_VE_TEPKILER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'sevr-opening-question': SevrScene01Opening,
  'san-remo-conference': SevrScene02SanRemo,
  'tevfik-pasha-rejection': SevrScene03TevfikPasa,
  'milne-line-occupation': SevrScene04MilneLine,
  'saltanat-surasi': SevrScene05SaltanatSurasi,
  'sevr-signing': SevrScene06SevrSigning,
  'sevr-territorial-partition': SevrScene07Partition,
  'sevr-straits-control': SevrScene08Straits,
  'sevr-army-finance': SevrScene09ArmyFinance,
  'sevr-capitulations': SevrScene10Capitulations,
  'sevr-sovereignty-evaluation': SevrScene11Evaluation,
  'legal-validity-introduction': SevrScene12LegalIntro,
  'mebusan-closure': SevrScene13MebusanClosure,
  'sevr-legal-invalidity': SevrScene14LegalInvalidity,
  'tbmm-rejection': SevrScene15TbmmRejection,
  'tbmm-traitor-resolution': SevrScene16TraitorResolution,
  'rasih-efendi-reaction': SevrScene17RasihEfendi,
  'mustafa-kemal-national-reaction': SevrScene18MustafaKemal,
  'sevr-national-struggle-impact': SevrScene19NationalImpact,
  'summary-preparation-signing': SevrScene20SummaryPrep,
  'summary-legal-reactions': SevrScene21SummaryLegal,
  'solved-question-sevr': SevrScene22SolvedQuestion,
  'closing-reflection': SevrScene23Closing,
};
