import breakUserName from "@/utils/breakUserName";

describe("breakUserName", () => {

  it("formats first and last name", () => {
    expect(breakUserName("Luke Skywalker")).toBe("Skywalker, Luke");
  });

  it("returns username when only one name exists", () => {
    expect(breakUserName("Cher")).toBe("Cher");
  });

  it("returns null for empty username", () => {
    expect(breakUserName("")).toBeNull();
  });

  it("handles whitespace-only username", () => {
    expect(breakUserName("   ")).toBe("   ");
  });

  it("handles usernames with more than two names", () => {
    expect(breakUserName("Luke Obi Skywalker")).toBe("Obi, Luke");
  });
  it("returns null when username is undefined", () => {
  expect(breakUserName(undefined as unknown as string)).toBeNull();
});
it("handles leading whitespace with two names", () => {
  expect(breakUserName("  Luke Skywalker")).toBe("Skywalker, Luke");
});
it("handles multiple spaces between names", () => {
  expect(breakUserName("Luke     Skywalker")).toBe("Skywalker, Luke");
});
it("handles name with trailing spaces and no last name", () => {
  expect(breakUserName("Luke   ")).toBe("Luke   ");
});
it("handles exactly two names with extra trailing whitespace", () => {
  expect(breakUserName("Luke Skywalker   ")).toBe("Skywalker, Luke");
});
it("handles undefined username safely", () => {
  expect(breakUserName(undefined as unknown as string)).toBeNull();
});

it("handles username with only spaces after trim", () => {
  expect(breakUserName("      ")).toBe("      ");
});
it("handles two names with extra spaces", () => {
  expect(breakUserName("  Luke   Skywalker  ")).toBe("Skywalker, Luke");
});
it("handles username with only spaces after trim", () => {
  expect(breakUserName("     ")).toBe("     ");
});
it("handles undefined username", () => {
  expect(breakUserName(undefined as unknown as string)).toBeNull();
});


});