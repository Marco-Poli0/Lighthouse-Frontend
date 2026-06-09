import { GenericGetOptions } from "./fetchOptions";
import { normalizeApiResponse } from "@/utils/normalizeApiResponse";
const { LH_BACKEND_URL } = process.env;

export type Certification = { cert_name: string | null };

export type TeamData = {
  team_id: number;
  team_name: string;
  required_certs: Certification[];
  team_skills: { skill_id: number; skill_name: string }[];
  team_members: { user_id: string; user_name: string }[];
};

export type TeamTableData = {
  ID: number;
  DivisionId: number;
  TeamName: string;
  TeamDesc: string;
};

export const searchTeams = async (
  userId: string,
  query: string,
  limit?: number
) => {
  const teamData = await fetch(
    `${LH_BACKEND_URL}/api/search/teams/${encodeURIComponent(
      userId
    )}?rows_to_return=${encodeURIComponent(
      limit || ""
    )}&query=${encodeURIComponent(query)}`,
    GenericGetOptions
  );

  const jTeamData: TeamData[] = await teamData.json();

  const sortedTeamData = normalizeApiResponse<TeamData>(jTeamData, "team_name");

  return sortedTeamData;
};

export const getTeamById = async (teamId: number) => {
  const teamData = await fetch(
    `${LH_BACKEND_URL}/api/team/get_team/${encodeURIComponent(teamId)}`
  );

  const jTeamData: TeamTableData[] = await teamData.json();

  const sortedTeamData = normalizeApiResponse<TeamTableData>(
    jTeamData,
    "TeamName"
  );

  return sortedTeamData;
};

export const createTeam = async (
  userId: string,
  divisionId: number,
  teamName: string,
  teamDescription: string,
  teamSkillIds: number[]
) => {
  const newTeam = await fetch(
    `${LH_BACKEND_URL}/api/team/create_team/${encodeURIComponent(
      userId
    )}?division_id=${encodeURIComponent(
      divisionId
    )}&team_name=${encodeURIComponent(teamName)}&team_desc=${encodeURIComponent(
      teamDescription
    )}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(teamSkillIds),
    }
  );
  const teamJson: TeamTableData = await newTeam.json();

  return teamJson;
};


export const updateTeamInfo = async (
  
  userId: string,
  team_id: number,
  teamName: string,
  teamDescription: string,
  teamSkillIds: number[],
  division_id: number
) => {
  const res = await fetch(
    `${LH_BACKEND_URL}/api/team/update_team/${encodeURIComponent(
      userId
    )}?division_id=${encodeURIComponent(
      division_id
    )}&team_name=${encodeURIComponent(teamName)}&team_desc=${encodeURIComponent(
      teamDescription
    )}&team_id=${encodeURIComponent(team_id)}`,
    
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(teamSkillIds),
    }
  );
  return (await res.json()) as TeamTableData;
};

export const updateTeamPopulation = async (
  userId: string,
  teamId: number,
  newMemberIds: string[]
) => {
  const newPopulation = await fetch(
    `${LH_BACKEND_URL}/api/team/update_population/${encodeURIComponent(
      userId
    )}?team_id=${encodeURIComponent(teamId)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(newMemberIds),
    }
  );
  const teamJson: TeamData = await newPopulation.json();
  return teamJson;
};

export const updateTeamSkills = async (
  teamId: number,
  userId: string,
  teamSkillIds: number[]
) => {
  const res = await fetch(
    `${LH_BACKEND_URL}/api/team/update_skills/${encodeURIComponent(
      userId
    )}?team_id=${encodeURIComponent(
      teamId)}`,
    
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(teamSkillIds),
    }
  );

}