import {
  workroles,
  deleteWorkrole,
  searchWorkroles,
  getWorkroleById,
  getWorkroleMembers,
  updateWorkrolePopulation,
  createWorkrole,
} from "@/api/workroles";
import { auth } from "auth";

jest.mock("auth");

const mockAuth = auth as jest.Mock;

const mockWorkroleData = [
  { id: 1, name: "Software Engineer", skills: [] },
  { id: 2, name: "Data Analyst", skills: [] },
];

global.fetch = jest.fn();

describe("workroles API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default: auth returns a valid user
    mockAuth.mockResolvedValue({
      user: {
        id: "test-user-id",
        name: "Test User",
        role: "user",
      },
    });
  });

  describe("workroles", () => {
    it("fetches workroles with correct URL and returns data", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockWorkroleData),
      });

      const result = await workroles("user123", "engineer", "role456");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/search/skill/user123"),
        expect.objectContaining({
          method: "GET",
          headers: { "Content-Type": "application/json" },
        })
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("skill_area=role456"),
        expect.anything()
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("query=engineer"),
        expect.anything()
      );
      expect(result).toEqual(mockWorkroleData);
    });

    it("encodes URL parameters correctly", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce([]),
      });

      await workroles("user with spaces", "query&special", "role/id");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("user%20with%20spaces"),
        expect.anything()
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("query%26special"),
        expect.anything()
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("role%2Fid"),
        expect.anything()
      );
    });

    it("handles empty workroleId", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce([]),
      });

      await workroles("user123", "query", "");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("skill_area="),
        expect.anything()
      );
    });
  });

  describe("searchWorkroles", () => {
    it("fetches workroles with query parameter", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockWorkroleData),
      });

      const result = await searchWorkroles("engineer");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/test-user-id?query=engineer"),
        expect.anything()
      );
      expect(result).toEqual(mockWorkroleData);
    });

    it("fetches all workroles when query is empty", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockWorkroleData),
      });

      const result = await searchWorkroles("");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringMatching(/\/api\/workroles\/test-user-id$/),
        expect.anything()
      );
      expect(result).toEqual(mockWorkroleData);
    });

    it("returns empty array when no userId", async () => {
      mockAuth.mockResolvedValueOnce(null);

      const result = await searchWorkroles("engineer");

      expect(global.fetch).not.toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("getWorkroleById", () => {
    it("fetches workrole by ID", async () => {
      const mockWorkrole = { workrole_id: "123", workrole_name: "Engineer" };
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockWorkrole),
      });

      const result = await getWorkroleById("123");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/test-user-id/123"),
        expect.anything()
      );
      expect(result).toEqual(mockWorkrole);
    });

    it("encodes workroleId in URL", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce({}),
      });

      await getWorkroleById("role/with/slashes");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("role%2Fwith%2Fslashes"),
        expect.anything()
      );
    });

    it("returns null when no userId", async () => {
      mockAuth.mockResolvedValueOnce(null);

      const result = await getWorkroleById("123");

      expect(global.fetch).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });

  describe("getWorkroleMembers", () => {
    it("fetches members for a workrole", async () => {
      const mockMembers = [
        { user_id: "1", user_name: "John" },
        { user_id: "2", user_name: "Jane" },
      ];
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockMembers),
      });

      const result = await getWorkroleMembers("123");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/test-user-id/123/members"),
        expect.anything()
      );
      expect(result).toEqual(mockMembers);
    });

    it("returns empty array when no userId", async () => {
      mockAuth.mockResolvedValueOnce(null);

      const result = await getWorkroleMembers("123");

      expect(global.fetch).not.toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe("updateWorkrolePopulation", () => {
    it("sends POST request to update workrole members", async () => {
      const mockResponse = { success: true };
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: jest.fn().mockResolvedValueOnce(mockResponse),
      });

      const memberIds = ["user1", "user2", "user3"];
      const result = await updateWorkrolePopulation("workrole123", memberIds);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining(
          "/api/workroles/test-user-id/update_population?workrole_id=workrole123"
        ),
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(memberIds),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it("returns null when no userId", async () => {
      mockAuth.mockResolvedValueOnce(null);

      const result = await updateWorkrolePopulation("workrole123", ["user1"]);

      expect(global.fetch).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });

  describe("createWorkrole", () => {
    it("sends POST request to create workrole", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
      });

      await createWorkrole("user123", 1, "New Workrole", 456);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/createworkrole/user123"),
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        })
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("division_id=1"),
        expect.anything()
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("workrole_name=New%20Workrole"),
        expect.anything()
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("workrole_id=456"),
        expect.anything()
      );
    });
  });

  describe("deleteWorkrole", () => {
    it("sends POST request to delete workrole", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
      });

      await deleteWorkrole(123);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/test-user-id/deleteWorkrole/123"),
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        })
      );
    });

    it("encodes workroleId in URL", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
      });

      await deleteWorkrole(456);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/api/workroles/test-user-id/deleteWorkrole/456"),
        expect.anything()
      );
    });

    it("returns early when no userId", async () => {
      mockAuth.mockResolvedValueOnce(null);

      await deleteWorkrole(123);

      expect(global.fetch).not.toHaveBeenCalled();
    });
  });
});
