import React from 'react';
import CommunityManagerEditor from '../Web2CommunityManager/Web2CommunityManager';
import { defaultData } from './data';
import './Web3SeniorCommunityManager.css';
const identity = data => data;
export default function Web3SeniorCommunityManager() {
  return <CommunityManagerEditor templateId="Web3SeniorCommunityManager" defaultData={defaultData} upgradeTemplateData={identity} fileName="Web3-Senior-Community-Manager" />;
}
