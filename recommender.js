const PREFERENCE_FIELDS = ["preferred_color", "preferred_size", "preferred_seats", "preferred_drive_type"];

function knnMatch(a, b) {
  let gap = 0;
  PREFERENCE_FIELDS.forEach((field) => {
    if (a[field] !== b[field]) gap += (a[field] === "Any" || b[field] === "Any") ? 0.5 : 1;
  });
  gap += a.typical_trip_purpose === b.typical_trip_purpose ? 0 : 1;
  gap += Math.min(1, Math.abs(a.hourly_budget_eur - b.hourly_budget_eur) / 40);
  gap += Math.min(1, Math.abs(a.stars_collected - b.stars_collected) / 120);
  return 1 - gap / 7;
}

function knnScores(model, profile, vehicleIds) {
  const neighbors = model.users
    .map((user) => ({ user, match: knnMatch(profile, user) }))
    .sort((a, b) => b.match - a.match || (a.user.username < b.user.username ? -1 : 1))
    .slice(0, model.K);
  const scores = {};
  vehicleIds.forEach((id) => {
    let pull = 0, weight = 0, voters = 0, booked = 0;
    neighbors.forEach(({ user, match }) => {
      const vote = user.interactions[id];
      if (vote === undefined) return;
      pull += match * vote; weight += match; voters += 1; booked += vote;
    });
    scores[id] = { score: weight > 0 ? pull / weight : model.overall_booked_rate, voters, booked };
  });
  return scores;
}
