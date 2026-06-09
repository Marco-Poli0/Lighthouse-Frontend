import { MasteryLevel } from "components/types";
import { GenericGetOptions, GenericPatchOptions } from "./fetchOptions";
const { LH_BACKEND_URL } = process.env;

export type User = {
  user_id: string;
  user_name: string;
  fk_division_id: number;
  user_role: string;
  user_profile_picture?: Base64URLString;
  profile_complete?: boolean;
};

export type UserWorkRoleData = {
  user_id: string;
  user_name: string;
  workrole_mastery_level: MasteryLevel;
  workrole_id: string;
  workrole_name: string;
};

export const getUserInfo = async (userId: string) => {
  const userData = await fetch(
    `${LH_BACKEND_URL}/api/user/get_user/${encodeURIComponent(userId)}`,
    GenericGetOptions
  );
  const user: User = await userData.json();

  return user;
};

export const updateUser = async (user: User) => {
  const updatedUserData = await fetch(
    `${LH_BACKEND_URL}/api/user/update`,
    GenericPatchOptions(JSON.stringify(user))
  );
  const updateUser: User = await updatedUserData.json();
  return updateUser;
};

export const uploadProfilePicture = async (userId: string, file: File) => {
  const formData = new FormData();
  formData.append("profile_picture", file);

  const updatedUserData = await fetch(
    `${LH_BACKEND_URL}/api/user/profile_picture/${encodeURIComponent(userId)}`,
    {
      method: "POST",
      body: formData,
    }
  );
  const updateUser: User = await updatedUserData.json();
  return updateUser;
};

export const getAllTrackedWorkroleData = async (
  userId: string,
  workroleId: string
) => {
  const userWorkroleData = await fetch(
    `${LH_BACKEND_URL}/api/user/get_workrole_data_by_workrole_id/${userId}?workrole_id=${workroleId}`,
    GenericGetOptions
  );
  const UserWorkRoleJson: UserWorkRoleData = await userWorkroleData.json();
  return UserWorkRoleJson;
};

export const getAllWorkroleData = async (
  userId: string,
  workroleId: string
) => {
  const userWorkroleData = await fetch(
    `${LH_BACKEND_URL}/api/user/get_workrole_data_by_workrole_id/${userId}?workrole_id=${workroleId}`,
    GenericGetOptions
  );
  const UserWorkRoleJson: UserWorkRoleData = await userWorkroleData.json();
  return UserWorkRoleJson;
};
