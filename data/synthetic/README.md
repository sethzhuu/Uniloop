# UniLoop Athens Synthetic Dataset

This directory contains a reproducible synthetic dataset for a car-selection
recommender.

- `uniloop_fleet.csv`: 40-vehicle fleet reference table.
- `uniloop_synthetic_interactions.csv`: 10,000 student/vehicle show interactions.
- `generate_uniloop_data.py`: deterministic generator (seed 2026).

Run the generator from the repository root:

```bash
python3 data/synthetic/generate_uniloop_data.py
```

The interaction table contains a `booked` target (1 for booked, 0 for skipped).
Vehicles are sampled only when `stars_required <= stars_collected`, and the
showing process is weighted toward preferences and budget. The label process
also uses those attributes plus mild randomness. Re-running the generator
produces the same files.

The generator creates 10,000 interactions with a unique
`(username, vehicle_id)` pair in every row (no duplicate or conflicting
pair labels). Approximately 17% of users are brand-new 0-star users, and
0-star cars cover at least half of the fleet. This includes 0-star Electric
coverage: `UL001`/Fiat 500e and `UL021`/Renault Zoe provide starter Electric
options, and all Electric vehicles use Automatic transmission.

For model training, treat `preferred_seats` as categorical: it contains
numeric seat counts as well as `"Any"`, so it should not be passed as a
continuous numeric feature without an appropriate encoding.
