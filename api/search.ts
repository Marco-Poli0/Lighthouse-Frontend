import { GenericGetOptions } from "./fetchOptions";
import { normalizeApiResponse } from "@/utils/normalizeApiResponse";
import { MasteryLevel } from "../components/types";
const { LH_BACKEND_URL } = process.env;

export type Certification = { cert_name: string | null };

export type TeamMemberData = {
  user_id: string;
  user_name: string;
  teams: { team_id: number; team_name: string }[];
  skills: {
    skill_name: string;
    skill_mastery_level: MasteryLevel;
  }[];
  workroles: { workrole_id: number; workrole_name: string }[];
  certifications: Certification[];
  profileImage?: string;
};

export const searchLeadership = async (
  userId: string,
  query: string,
  teamId?: number,
  limit?: number
) => {
  const leadershipData = await fetch(
    `${LH_BACKEND_URL}/api/search/leadership/${encodeURIComponent(
      userId
    )}?rows_to_return=${encodeURIComponent(
      limit || ""
    )}&teamId=${encodeURIComponent(teamId || "")}&query=${encodeURIComponent(
      query
    )}`,
    GenericGetOptions
  );

  const jLeadershipData: TeamMemberData[] = await leadershipData.json();

  const sortedLeadershipData = normalizeApiResponse<TeamMemberData>(
    jLeadershipData,
    "user_name"
  );

  return sortedLeadershipData;
};
