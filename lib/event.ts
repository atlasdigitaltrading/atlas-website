// Time-boxed event presence. The banner and hero pill render only while the
// event is upcoming, then disappear on their own. The check runs in the
// browser (see useNow), so the page does not need a rebuild to drop them.
export const EVENT = {
  id: "webinar",
  name: "The Great Market Shift: What's Next for Trading in 2027",
  when: "Tuesday, December 15, 4:30 pm ET",
  short: "Tue Dec 15, 4:30 pm ET",
  cohost: "Sterling Trading Tech",
  register: "https://hubs.ly/Q04F6J4v0",
  // Off at 6 pm ET on the day, after the session ends.
  endsAt: Date.parse("2026-12-15T18:00:00-05:00"),
  image: "/events/sterling-webinar-2026-12-15.png",
};

export function isEventLive(now = Date.now()) {
  return now < EVENT.endsAt;
}
