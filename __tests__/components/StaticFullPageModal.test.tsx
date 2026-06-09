import React from "react";
import { render, screen } from "@testing-library/react";
import StaticFullPageModal from "../../components/StaticFullPageModal/StaticFullPageModal";

describe("SignInModal", () => {
  it("should correctly render with default props", () => {
    const { container } = render(
      <StaticFullPageModal>
        <div>ModalContent</div>
      </StaticFullPageModal>
    );

    const modalContainer = container.getElementsByClassName(
      "flex h-screen flex-col justify-center items-center sm:px-12 sm:py-6 p-0 "
    )[0];
    const modal = container.getElementsByClassName(
      "flex flex-col bg-white justify-center px-12 py-8 min-w-96 lg:w-4/12 md:w-8/12 sm:h-auto sm:rounded-xl w-full h-full"
    )[0];

    expect(modalContainer).toBeInTheDocument();
    expect(modal).toBeInTheDocument();
    screen.getByText("ModalContent");
  });

  it("should correctly render custom background image", () => {
    const { container } = render(
      <StaticFullPageModal backgroundImage="bg-white">
        <div>ModalContent</div>
      </StaticFullPageModal>
    );

    const modalContainer = container.getElementsByClassName(
      "flex h-screen flex-col justify-center items-center sm:px-12 sm:py-6 p-0 bg-white"
    )[0];

    expect(modalContainer).toBeInTheDocument();
  });
});
