import { GenericGetOptions } from "./fetchOptions";
import { normalizeApiResponse } from "@/utils/normalizeApiResponse";
const { LH_BACKEND_URL } = process.env;

export type SkillData = {
  skill_id: number;
  fk_workrole_id: string;
  skill_name: string;
};

export type teamSkillData = {
  skill_id:number;
  skill_name:string;
  team_id:number;
  fk_workrole_id:string;
}

export const getAllSkills = async () => {
  "use server";
  const skillData = await fetch(
    `${LH_BACKEND_URL}/api/skills/allSkills`,
    GenericGetOptions
  );
  const jSkillData: SkillData[] = await skillData.json();
  return jSkillData;
};

export const GetTeamSkillsById = async (team_id:number) => {
  "use server";
  const teamSkillData = await fetch(
    `${LH_BACKEND_URL}/api/skills/teamSkills/${encodeURIComponent(team_id)}`,
  );

    const jTeamSkillData: teamSkillData[] = await teamSkillData.json();
  
    const sortedTeamSkillData = normalizeApiResponse<teamSkillData>(
      jTeamSkillData,
      "skill_name"
    );
  
    return sortedTeamSkillData;
}