import { downloadResumeDocx } from "../resumeDocx";
export const downloadEngineerPrimeDocx = (data) => downloadResumeDocx(data, { templateId: "EngineerPrime", accent: "D46B2C", sidebar: "F7E9DF", photo: true });
