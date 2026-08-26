import { downloadResumeDocx } from "../resumeDocx";
export const downloadElegantClassicDocx = (data) => downloadResumeDocx(data, { templateId: "ElegantClassic", accent: "8A6D3B", sidebar: "F2EDE3", photo: true });
