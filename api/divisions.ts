import { GenericGetOptions } from "./fetchOptions";

const { LH_BACKEND_URL } = process.env;

export type Division = {
  division_id: number;
  division_name: string;
};

export const getAllDivisions = async (): Promise<Division[]> => {
  const response = await fetch(
    `${LH_BACKEND_URL}/api/division/get_all_divisions`,
    GenericGetOptions
  );

  if (!response.ok) {
    console.error("Failed to fetch divisions");
    return [];
  }

  const divisions: Division[] = await response.json();
  return divisions;
};
