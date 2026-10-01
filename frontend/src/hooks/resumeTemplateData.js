// Opt-in normalization runs after saved data overrides defaults, for both local and server loads.
export const identityResumeData = data => data;
export function resolveTemplateData(defaultData, savedData, normalize = identityResumeData) {
  return normalize(savedData ? { ...defaultData, ...savedData } : defaultData);
}
