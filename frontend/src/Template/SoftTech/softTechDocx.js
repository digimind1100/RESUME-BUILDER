import { downloadResumeDocx } from "../resumeDocx";
export const downloadSoftTechDocx = (data) => downloadResumeDocx(data, { templateId: "SoftTech", accent: "6257A5", sidebar: "ECE9F7", photo: true });
