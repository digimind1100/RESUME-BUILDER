import { downloadResumeDocx } from "../resumeDocx";
export const downloadCleanProfessionalDocx = (data) => downloadResumeDocx(data, { templateId: "CleanProfessional", accent: "183B56", sidebar: "E8EEF2", photo: true });
