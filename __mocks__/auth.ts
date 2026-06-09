// Mock for auth module used in tests
export const auth = jest.fn().mockResolvedValue({
  user: {
    id: "test-user-id",
    name: "Test User",
    role: "user",
  },
});
