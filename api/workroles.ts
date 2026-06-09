"use server";

import { GenericGetOptions } from "@/utils/fetchOptions";
import { WorkroleData } from "@/components-types";
import { auth } from "auth";

const { LH_BACKEND_URL } = process.env;

export const workroles = async (
  userId: string,
  query: string,
  workroleId: string
) => {
  const workroleData = await fetch(
    `${LH_BACKEND_URL}/api/search/skill/${encodeURIComponent(
      userId
    )}?skill_area=${encodeURIComponent(
      workroleId || ""
    )}&query=${encodeURIComponent(query)}`,
    GenericGetOptions
  );
  const jWorkroleData = (await workroleData.json()) as WorkroleData[];

  return jWorkroleData;
};

export const searchWorkroles = async (query: string) => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return [];

  const url = query
    ? `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}?query=${encodeURIComponent(query)}`
    : `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}`;

  const response = await fetch(url, GenericGetOptions);
  const workroleData = (await response.json()) as WorkroleData[];

  return workroleData;
};

export const deleteWorkrole = async (workroleId: number) => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return;

  const res = await fetch(
    `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}/deleteWorkrole/${encodeURIComponent(
      workroleId
    )}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );
};

export type WorkroleDetails = {
  workrole_id: string;
  workrole_name: string;
};

export type WorkroleMember = {
  user_id: string;
  user_name: string;
};

export const getWorkroleById = async (workroleId: string) => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;

  const response = await fetch(
    `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}/${encodeURIComponent(workroleId)}`,
    GenericGetOptions
  );
  const workrole = (await response.json()) as WorkroleDetails;
  return workrole;
};

export const getWorkroleMembers = async (workroleId: string) => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return [];

  const response = await fetch(
    `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}/${encodeURIComponent(workroleId)}/members`,
    GenericGetOptions
  );
  const members = (await response.json()) as WorkroleMember[];
  return members;
};

export const updateWorkrolePopulation = async (
  workroleId: string,
  memberIds: string[]
) => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;

  const response = await fetch(
    `${LH_BACKEND_URL}/api/workroles/${encodeURIComponent(userId)}/update_population?workrole_id=${encodeURIComponent(
      workroleId
    )}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(memberIds),
    }
  );
  return response.json();
};

export const createWorkrole = async (
  userId: string,
  divisionId: number,
  workroleName: string,
  workroleId: number
) => {
  const newTeam = await fetch(
    `${LH_BACKEND_URL}/api/workroles/createworkrole/${encodeURIComponent(
      userId
    )}?division_id=${encodeURIComponent(
      divisionId
    )}&workrole_name=${encodeURIComponent(workroleName)}&workrole_id=${encodeURIComponent(
      workroleId
    )}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );
};
