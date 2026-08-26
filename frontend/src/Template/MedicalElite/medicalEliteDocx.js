import { downloadResumeDocx } from "../resumeDocx";
export const downloadMedicalEliteDocx = (data) => downloadResumeDocx(data, { templateId: "MedicalElite", accent: "087E8B", sidebar: "DFF1F2", photo: true });
