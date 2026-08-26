import { downloadResumeDocx } from "../resumeDocx";
export const downloadDataEliteDocx = (data) => downloadResumeDocx(data, { templateId: "DataElite", accent: "123B5D", sidebar: "E4EEF5", photo: true });
