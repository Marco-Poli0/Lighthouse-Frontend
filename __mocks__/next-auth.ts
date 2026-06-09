// Mock for next-auth module used in tests
const NextAuth = jest.fn(() => ({
  auth: jest.fn().mockResolvedValue({
    user: {
      id: "test-user-id",
      name: "Test User",
      role: "user",
    },
  }),
  handlers: {
    GET: jest.fn(),
    POST: jest.fn(),
  },
  signIn: jest.fn(),
  signOut: jest.fn(),
}));

export default NextAuth;
