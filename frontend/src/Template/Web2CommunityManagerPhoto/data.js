import { defaultData as web2 } from '../Web2CommunityManager/data.js';
export const defaultData = {
  ...structuredClone(web2),
  hiddenSections: ['achievements', 'tools', 'certifications', 'additional'],
  profilePhotoEnabled: true,
  profilePhoto: '',
};
