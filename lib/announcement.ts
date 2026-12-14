// The standing announcement pill in the hero. Shown when no live event pill
// takes the slot, and only until `until`, so it cannot go stale.
export const ANNOUNCEMENT = {
  label: "New",
  text: "The Execution Quality Scorecard: what did last month's trading cost you?",
  cta: "Learn more",
  href: "/atlas-tca#scorecard",
  until: Date.parse("2027-03-31T00:00:00-04:00"),
};

export function isAnnouncementLive(now = Date.now()) {
  return now < ANNOUNCEMENT.until;
}
