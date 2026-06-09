import joinClasses from "@/hooks/JoinClasses";

describe("joinClasses", () => {
  it("joins an array of strings with a space", () => {
    const input = ["class1", "class2", "class3"];
    const result = joinClasses(input);
    expect(result).toBe("class1 class2 class3");
  });
});
