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

const downloaders = {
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
};

export const downloadTemplateDocx = (templateId, resumeData) => {
  const downloader = downloaders[templateId];
  if (!downloader) return null;
  return downloader(resumeData);
};
