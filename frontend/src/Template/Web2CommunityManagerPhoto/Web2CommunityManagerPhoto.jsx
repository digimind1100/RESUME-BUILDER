import React from 'react';
import CommunityManagerEditor from '../Web2CommunityManager/Web2CommunityManager';
import { defaultData } from './data';
import './Web2CommunityManagerPhoto.css';
const identity = data => data;
export default function Web2CommunityManagerPhoto() {
  return <CommunityManagerEditor templateId="Web2CommunityManagerPhoto" defaultData={defaultData} upgradeTemplateData={identity} fileName="Web2-Community-Manager-With-Photo" />;
}
