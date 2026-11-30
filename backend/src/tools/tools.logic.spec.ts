import { runDomainTool } from "./tools.logic";

describe("RiderFleet business logic", () => {
  it("returns a valid result for the demo input", () => {
    const result = runDomainTool("cod_reconciliation", {expectedCash:1000,collectedCash:950,expenses:50,assignedDeliveries:10,deliveredCount:9});
    expect(result).toBeDefined();
  });

  it("rejects invalid input", () => {
    expect(runDomainTool("cod_reconciliation",{expectedCash:1000,collectedCash:950,expenses:50,assignedDeliveries:10,deliveredCount:11})).toThrow();
  });

  it("rejects unknown tool keys", () => {
    expect(() => runDomainTool("unknown_tool", {})).toThrow("Unknown tool.");
  });
});
