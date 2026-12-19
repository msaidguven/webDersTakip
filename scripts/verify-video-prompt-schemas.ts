import { getPromptSceneCatalog } from '../app/studio/prompts/videoPromptTemplate';

const subjects = ['Bilişim Teknolojileri ve Yazılım', 'Fen Bilimleri', 'T.C. İnkılap Tarihi ve Atatürkçülük'];
for (const lesson of subjects) {
  const catalog = getPromptSceneCatalog(lesson);
  console.log(JSON.stringify({ lesson, zodValidatedConfigs: catalog.scenes.length, excluded: catalog.excluded.map(({ id }) => id) }));
}
