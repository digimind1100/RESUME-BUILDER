import { downloadResumeDocx } from "../resumeDocx";
export const downloadEngineerEliteDocx = (data) => downloadResumeDocx(data, { templateId: "EngineerElite", accent: "263238", sidebar: "E7EAEB", photo: true });
