import { downloadWeb2CommunityManagerDocx } from "./Web2CommunityManager/layout";
import { downloadTeacherEliteDocx } from "./TeacherElite/teacherEliteDocx";
import { downloadCleanProfessionalDocx } from "./CleanProfessional/cleanProfessionalDocx";
import { downloadMinimalAccentDocx } from "./MinimalAccent/minimalAccentDocx";
import { downloadElegantClassicDocx } from "./ElegantClassic/elegantClassicDocx";
import { downloadMedicalEliteDocx } from "./MedicalElite/medicalEliteDocx";
import { downloadEngineerEliteDocx } from "./EngineerElite/engineerEliteDocx";
import { downloadSoftTechDocx } from "./SoftTech/softTechDocx";
import { downloadDataEliteDocx } from "./DataElite/dataEliteDocx";
import { downloadEngineerPrimeDocx } from "./EngineerPrime/engineerPrimeDocx";
import { downloadAviationProDocx } from "./AviationPro/aviationProDocx";
import { downloadBankJobDocx } from "./BankJob/bankJobDocx";

const downloaders = {
  Web2CommunityManagerPhoto: data => downloadWeb2CommunityManagerDocx(data, "Web2-Community-Manager-With-Photo.docx"),
  Web2CommunityManager: downloadWeb2CommunityManagerDocx,
  Web3SeniorCommunityManager: data => downloadWeb2CommunityManagerDocx(data, 'Web3-Senior-Community-Manager.docx'),
  TeacherElite: downloadTeacherEliteDocx,
  CleanProfessional: downloadCleanProfessionalDocx,
  MinimalAccent: downloadMinimalAccentDocx,
  ElegantClassic: downloadElegantClassicDocx,
  MedicalElite: downloadMedicalEliteDocx,
  EngineerElite: downloadEngineerEliteDocx,
  SoftTech: downloadSoftTechDocx,
  DataElite: downloadDataEliteDocx,
  EngineerPrime: downloadEngineerPrimeDocx,
  AviationPro: downloadAviationProDocx,
  BankJob: downloadBankJobDocx,
};

export const downloadTemplateDocx = (templateId, resumeData) => {
  const downloader = downloaders[templateId];
  if (!downloader) return null;
  return downloader(resumeData);
};
