import React from "react";
import SignInModal from "../../components/SignInModal/SignInModal";
import { render, screen } from "@testing-library/react";

jest.mock(
  "../../components/StaticFullPageModal/StaticFullPageModal",
  () =>
    ({ children }: { children: React.ReactNode }) =>
      <div data-testid="static-full-page-modal">{children}</div>
);

describe("SignInModal", () => {
  it("should correctly render with default props", () => {
    const { container } = render(<SignInModal />);

    const headerContainer = container.getElementsByClassName(
      "sm:mx-auto sm:w-full sm:max-w-sm"
    )[0];
    const formContainer = container.getElementsByClassName(
      "mt-10 sm:mx-auto sm:w-full sm:max-w-sm"
    )[0];
    const forms = container.getElementsByTagName("form");
    const forgotPassword = screen.getByText("Forgot password?");
    const signInButton = screen.getByText("Sign in", { exact: true });
    const cacSignInButton = screen.getByText("Sign in with CAC");
    const signUpButton = screen.getByText("Sign Up");

    expect(screen.getByTestId("static-full-page-modal")).toBeInTheDocument();
    expect(headerContainer).toBeInTheDocument();
    expect(screen.getByAltText("BESKAR")).toBeInTheDocument();
    expect(screen.getByText("Sign in to your account")).toBeInTheDocument();

    expect(formContainer).toBeInTheDocument();
    expect(forms).toHaveLength(1);
    expect(forms[0]).toHaveProperty("action", "http://localhost/auth/signin");
    expect(forms[0]).toHaveProperty("method", "post");
    expect(screen.getByText("Email address")).toBeInTheDocument();
    expect(screen.getByText("Password")).toBeInTheDocument();
    expect(forgotPassword).toBeInTheDocument();
    expect(forgotPassword).toHaveProperty(
      "href",
      "http://localhost/auth/forgot-password"
    );

    expect(signInButton).toBeInTheDocument();
    expect(signInButton).toHaveProperty("type", "submit");
    expect(cacSignInButton).toBeInTheDocument();
    // expect(cacSignInButton).toHaveClass("CacSignIn_button");
    expect(cacSignInButton).toHaveProperty(
      "href",
      "http://localhost/auth/login-cac"
    );

    expect(signUpButton).toBeInTheDocument();
    expect(signUpButton).toHaveProperty("href", "http://localhost/auth/signup");
  });
});
