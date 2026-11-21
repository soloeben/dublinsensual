/**
 * Every unconfirmed fact on the site carries a status, so nothing reads as more certain than it is.
 *  - confirmed: stated by the organisers (poster / written confirmation)
 *  - provisional: the current plan, may change
 *  - tbc: deliberately not announced yet
 */
export type Status = "confirmed" | "provisional" | "tbc";

export const statusLabel: Record<Status, string | null> = {
  confirmed: null,
  provisional: "Provisional",
  tbc: "To be announced",
};
