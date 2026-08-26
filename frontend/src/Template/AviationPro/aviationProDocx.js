import { downloadResumeDocx } from "../resumeDocx";
export const downloadAviationProDocx = (data) => downloadResumeDocx(data, { templateId: "AviationPro", accent: "163A63", sidebar: "E5ECF4", photo: true });
