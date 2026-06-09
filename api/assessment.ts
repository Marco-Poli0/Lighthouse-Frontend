import { GenericGetOptions, GenericPostOptions } from "./fetchOptions";
const { LH_BACKEND_URL } = process.env;

export type Question = {
  question_id: number;
  fk_assessment_id: number;
  fk_skill_id: number;
  skill_name?: string;
  question_text: string;
};

export type QuestionAnswer = {
  question_id: number;
  answer_text: string;
  answer_weight: number;
};

export type UserAnswer = {
  AttemptId: number;
  QuestionId: number;
  AnswerWeight: number;
};

export const getQuestionsByWorkroleId = async (
  userId: string,
  workroleId: string
) => {
  const questions = await fetch(
    `${LH_BACKEND_URL}/api/assessment/get_questions/${encodeURIComponent(
      userId
    )}?workrole_id=${encodeURIComponent(workroleId)}`,
    GenericGetOptions
  );
  const questionsJ: Question[] = await questions.json();
  return questionsJ;
};

export const getQuestionsAnswersByWorkroleId = async (
  userId: string,
  workroleId: string
) => {
  const qas = await fetch(
    `${LH_BACKEND_URL}/api/assessment/get_questions_answers/${encodeURIComponent(
      userId
    )}?workrole_id=${encodeURIComponent(workroleId)}`,
    GenericGetOptions
  );
  const qasJ: QuestionAnswer[] = await qas.json();
  return qasJ;
};

export const getUserAnswersByWorkroleId = async (
  userId: string,
  workroleId: string
) => {
  const response = await fetch(
    `${LH_BACKEND_URL}/api/assessment/get_user_answers/${encodeURIComponent(
      userId
    )}?workrole_id=${encodeURIComponent(workroleId)}`,
    {
      ...GenericGetOptions,
      cache: "no-store",
    }
  );
  const userAnswers: UserAnswer[] | null = await response.json();
  return userAnswers ?? [];
};

export const saveUserAssessmentAnswers = async (
  userId: string,
  workroleId: string,
  answers: Record<string, number>
) => {
  const qas = await fetch(
    `${LH_BACKEND_URL}/api/assessment/upload_answers/${encodeURIComponent(
      userId
    )}?workrole_id=${encodeURIComponent(workroleId)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(answers),
    }
  );
  const qasJ: QuestionAnswer[] = await qas.json();
  return qasJ;
};
