export const transitions: Record<string, string> = {
  "assign": "assigned",
  "pickup": "picked_up",
  "dispatch": "in_transit",
  "deliver": "delivered",
  "fail": "failed"
};
export function resolveAction(action: string): string {
  const next = transitions[action];
  if (!next) throw new Error(`Unsupported workflow action: ${action}`);
  return next;
}
