import AssessmentPage from "../../app/dashboard/assessment/[workroleId]/page";
import { mockFetch } from "__tests__/__utils__/mock-functions/mockFetch";
import { render, screen, act, fireEvent } from "@testing-library/react";

jest.mock("@/api/assessment", () => ({
  getQuestionsByWorkroleId: jest.fn(() => mockQuestions),
  getQuestionsAnswersByWorkroleId: jest.fn(() => mockQuestionAnswers),
  getUserAnswersByWorkroleId: jest.fn(() => []),
  saveUserAssessmentAnswers: jest.fn().mockReturnThis(),
}));

let mockQuestions = [
  {
    question_id: 1,
    fk_assessment_id: 1,
    fk_skill_id: 1,
    skill_name: "gaming",
    question_text: "how gamer are you?",
  },
];
let mockQuestionAnswers = [
  { question_id: 1, answer_text: "youngling", answer_weight: 0 },
  { question_id: 1, answer_text: "padawan", answer_weight: 33 },
  { question_id: 1, answer_text: "knight", answer_weight: 66 },
  { question_id: 1, answer_text: "master", answer_weight: 100 },
];

mockFetch;

jest.mock("@/hooks/general", () => ({
  getUserId: jest.fn(() => mockUserId),
}));

jest.mock("next/cache", () => ({
  revalidatePath: jest.fn().mockReturnThis(),
}));

jest.mock("next/navigation", () => ({
  redirect: jest.fn().mockReturnThis(),
}));

let mockUserId: string | null = "UserId";

jest.mock("@/components", () => ({
  Page: (props: any) => mockPage(props),
  Button: () => <button type="submit">Submit</button>,
  RadioCardsList: ({ children }: any) => <div>{children}</div>,
}));

const mockPage = ({ children, backgroundImage, currentPage }: any) => (
  <div
    data-testid="page"
    data-background-image={backgroundImage}
    data-current-page={currentPage}
  >
    {children}
  </div>
);

const params = Promise.resolve({ workroleId: "web" });
describe("Take assessment page", () => {
  it("should render and run form action", async () => {
    await act(async () => {
      render(await AssessmentPage({ params }));
    });
    fireEvent.click(screen.getByText("Submit"));
    expect(
      screen.getByText(mockQuestions[0].question_text)
    ).toBeInTheDocument();
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });
});
