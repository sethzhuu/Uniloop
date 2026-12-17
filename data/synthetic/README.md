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
