/** Exact source keys only; Skill_Rectifier has no established skill identity. */
export const hsinSkillIconPaths: Readonly<Record<string, string>> = {
  'heartward-by-moon': './assets/characters/5star/Hsin/Skill_Heartward_by_Moon.png',
  'nexus-alight': './assets/characters/5star/Hsin/Skill_Nexus_Alight.png',
  'forms-turn-heart-abides': './assets/characters/5star/Hsin/Skill_Forms_Turn%2C_Heart_Abides.png',
  'glance-on-a-whim': './assets/characters/5star/Hsin/Skill_Glance_on_a_Whim.png',
  'herself-a-thousand-lanterns': './assets/characters/5star/Hsin/Skill_Herself_a_Thousand_Lanterns.png',
  'tides-of-succession': './assets/characters/5star/Hsin/Skill_Tides_of_Succession.png',
  'gleaning-simple-joys': './assets/characters/5star/Hsin/Skill_Gleaning_Simple_Joys.png',
};
const modules = import.meta.glob<string>('./assets/characters/5star/Hsin/**/*.{png,webp,jpg,jpeg}', {
  eager: true,
  import: 'default',
});
export const getHsinSkillIcon = (id: string): string | undefined => modules[hsinSkillIconPaths[id]];
export const hsinSkillAssetDiagnostics = {
  missing: Object.entries(hsinSkillIconPaths).filter(([, path]) => !modules[path]).map(([id]) => id),
  unmapped: Object.keys(modules).filter(path => !Object.values(hsinSkillIconPaths).includes(path)),
};
if (import.meta.env.DEV && hsinSkillAssetDiagnostics.missing.length) {
  console.warn('[character references] Missing Hsin skill artwork', hsinSkillAssetDiagnostics.missing);
}

/** Never reuse Hsin artwork for another character or virtual form. */
export const getCharacterSkillIcon = (characterId: string, skillId: string): string | undefined =>
  characterId === 'hsin' ? getHsinSkillIcon(skillId) : undefined;
