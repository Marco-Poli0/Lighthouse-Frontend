import { GenericGetOptions } from "@/utils/fetchOptions";
import { SkillLevelData } from "@/components-types";
import { getAllWorkroleData } from "@/api/user";

const { LH_BACKEND_URL } = process.env;

export const getWorkroleMasteryAverage = async (
  userId: string,
  workroleId: string
) => {
  "use server";

  return (await getAllWorkroleData(userId, workroleId)).workrole_mastery_level;
};

export const getUserSkillDataUntracked = async (
  userId: string,
  workroleId: string
) => {
  "use server";

  const userSkillsData = await fetch(
    `${LH_BACKEND_URL}/api/user/get_skills_by_workrole_id/${userId}?workrole_id=${workroleId}`,
    GenericGetOptions
  );
  const userSkills = (await userSkillsData.json()) as SkillLevelData[];

  return userSkills;
};

export const searchSkills = async (
  userId: string,
  query: string,
  workroleId?: string,
  limit?: number
) => {
  const skillSearchData = await fetch(
    `${LH_BACKEND_URL}/api/search/skill/${encodeURIComponent(
      userId
    )}?skill_area=${encodeURIComponent(
      workroleId || ""
    )}&query=${encodeURIComponent(query)}`,
    GenericGetOptions
  );
  const jSkillData = (await skillSearchData.json()) as SkillLevelData[];

  return jSkillData;
};
