import { downloadResumeDocx } from "../resumeDocx";
export const downloadTeacherEliteDocx = (data) => downloadResumeDocx(data, { templateId: "TeacherElite", accent: "17365D", sidebar: "EAF1F8", photo: true });
