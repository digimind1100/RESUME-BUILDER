import { defaultData } from '../../src/Template/Web2CommunityManager/data.js';
import { previousContent } from '../../src/Template/Web2CommunityManager/previousContent.js';

// Reproduction of the reported mixed saved state, not a copy of a user's browser record.
export function staleCandidate() {
  const saved=structuredClone(defaultData);
  saved._web2LayoutVersion=2;
  saved._web2ContentVersion=1;
  saved.experience=saved.experience.map((job,i)=>i<4?{...structuredClone(previousContent.experience[i]),savedField:'legacy editor'}:job);
  return saved;
}
