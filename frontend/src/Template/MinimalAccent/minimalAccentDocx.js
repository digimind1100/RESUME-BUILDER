import { downloadResumeDocx } from "../resumeDocx";
export const downloadMinimalAccentDocx = (data) => downloadResumeDocx(data, { templateId: "MinimalAccent", accent: "176B87", sidebar: "DCEEF2", photo: true });
