import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01LicenseHook,
  Scene02LicenseDefinition,
  Scene03CopyrightLicense,
  Scene04ProprietarySoftware,
  Scene05OpenSource,
} from './Scene01To05';
import {
  Scene06Freeware,
  Scene07Shareware,
  Scene08InAppPurchase,
  Scene09LicenseComparison,
  Scene10LicenseSimilarities,
} from './Scene06To10';
import {
  Scene11CrackDefinition,
  Scene12SoftwareSecurityRisks,
  Scene13TrustedDownloadPlatforms,
  Scene14DownloadVerification,
  Scene15AiEthics,
} from './Scene11To15';
import {
  Scene16ReflectionLicense,
  Scene17ReflectionFreewareOpenSource,
  Scene18ReflectionDailyExamples,
  Scene19ReflectionCrack,
  Scene20ReflectionDownloadCheck,
  Scene21LicenseSummary,
  Scene22FinalReflection,
} from './Scene16To22';

export const LISANS_TURLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'license-hook': Scene01LicenseHook,
  'license-definition': Scene02LicenseDefinition,
  'copyright-license': Scene03CopyrightLicense,
  'proprietary-software': Scene04ProprietarySoftware,
  'open-source': Scene05OpenSource,
  freeware: Scene06Freeware,
  shareware: Scene07Shareware,
  'in-app-purchase': Scene08InAppPurchase,
  'license-comparison': Scene09LicenseComparison,
  'license-similarities': Scene10LicenseSimilarities,
  'crack-definition': Scene11CrackDefinition,
  'software-security-risks': Scene12SoftwareSecurityRisks,
  'trusted-download-platforms': Scene13TrustedDownloadPlatforms,
  'download-verification': Scene14DownloadVerification,
  'ai-ethics': Scene15AiEthics,
  'reflection-license': Scene16ReflectionLicense,
  'reflection-freeware-open-source': Scene17ReflectionFreewareOpenSource,
  'reflection-daily-examples': Scene18ReflectionDailyExamples,
  'reflection-crack': Scene19ReflectionCrack,
  'reflection-download-check': Scene20ReflectionDownloadCheck,
  'license-summary': Scene21LicenseSummary,
  'final-reflection': Scene22FinalReflection,
};
