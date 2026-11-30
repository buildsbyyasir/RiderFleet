import { resolveAction } from "./workflow";
describe("workflow actions", () => {
  it("maps valid actions to a status", () => { expect(resolveAction(Object.keys({"assign": "assigned", "pickup": "picked_up", "dispatch": "in_transit", "deliver": "delivered", "fail": "failed"})[0])).toBe(Object.values({"assign": "assigned", "pickup": "picked_up", "dispatch": "in_transit", "deliver": "delivered", "fail": "failed"})[0]); });
  it("rejects unsupported actions", () => { expect(() => resolveAction("not-a-real-action")).toThrow("Unsupported workflow action"); });
});
