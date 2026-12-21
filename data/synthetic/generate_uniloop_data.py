import csv
import math
import random
import statistics
from collections import Counter
from pathlib import Path


SEED = 2026
NUM_USERS = 2000
NUM_ROWS = 10000

COLORS = ["White", "Black", "Silver", "Red", "Blue", "Green"]
SIZES = ["Compact", "Medium", "Large/SUV"]
SEATS = [2, 4, 5, 7]
DRIVE_TYPES = ["Automatic", "Manual", "Electric", "Any"]

FLEET = [
    ("UL001", "Fiat 500e", "White", "Compact", 4, "Automatic", "Electric", 12, 0),
    ("UL002", "Mini Cooper", "Red", "Compact", 2, "Manual", "Petrol", 14, 0),
    ("UL003", "Toyota Yaris", "Blue", "Compact", 5, "Automatic", "Hybrid", 13, 0),
    ("UL004", "Opel Corsa", "Silver", "Compact", 5, "Manual", "Petrol", 11, 0),
    ("UL005", "Hyundai i10", "Green", "Compact", 4, "Manual", "Petrol", 9, 0),
    ("UL006", "Peugeot 208", "Black", "Compact", 5, "Automatic", "Petrol", 12, 0),
    ("UL007", "Renault Clio", "White", "Compact", 5, "Manual", "Petrol", 10, 0),
    ("UL008", "Volkswagen Polo", "Silver", "Medium", 5, "Manual", "Petrol", 13, 0),
    ("UL009", "SEAT Ibiza", "Blue", "Medium", 5, "Automatic", "Petrol", 13, 0),
    ("UL010", "Nissan Micra", "Red", "Compact", 5, "Manual", "Petrol", 10, 0),
    ("UL011", "Kia Rio", "Green", "Medium", 5, "Automatic", "Hybrid", 15, 0),
    ("UL012", "Skoda Fabia", "Black", "Medium", 5, "Manual", "Petrol", 12, 0),
    ("UL013", "Citroen C3", "White", "Compact", 5, "Automatic", "Petrol", 12, 0),
    ("UL014", "Toyota Corolla", "Silver", "Medium", 5, "Automatic", "Hybrid", 16, 0),
    ("UL015", "Ford Fiesta", "Blue", "Compact", 5, "Manual", "Petrol", 11, 0),
    ("UL016", "Dacia Sandero", "Red", "Compact", 5, "Manual", "Petrol", 9, 0),
    ("UL017", "Dacia Duster", "Silver", "Large/SUV", 5, "Manual", "Petrol", 16, 0),
    ("UL018", "Toyota Corolla Cross", "Green", "Large/SUV", 5, "Automatic", "Hybrid", 19, 0),
    ("UL019", "Skoda Kodiaq", "Black", "Large/SUV", 7, "Automatic", "Petrol", 24, 0),
    ("UL020", "Peugeot 5008", "Blue", "Large/SUV", 7, "Automatic", "Hybrid", 22, 0),
    ("UL021", "Renault Zoe", "Green", "Compact", 4, "Automatic", "Electric", 14, 0),
    ("UL022", "MG4 Electric", "Red", "Medium", 5, "Automatic", "Electric", 18, 20),
    ("UL023", "Volkswagen Golf", "White", "Medium", 5, "Automatic", "Hybrid", 17, 20),
    ("UL024", "BMW 1 Series", "Black", "Medium", 5, "Automatic", "Petrol", 20, 20),
    ("UL025", "Hyundai Kona", "Silver", "Large/SUV", 5, "Automatic", "Electric", 21, 35),
    ("UL026", "Volvo XC40", "White", "Large/SUV", 5, "Automatic", "Hybrid", 27, 35),
    ("UL027", "Audi A3", "Blue", "Medium", 5, "Automatic", "Petrol", 23, 35),
    ("UL028", "Mercedes-Benz A-Class", "Red", "Medium", 5, "Automatic", "Petrol", 25, 35),
    ("UL029", "Nissan Leaf", "Green", "Medium", 5, "Automatic", "Electric", 18, 35),
    ("UL030", "Tesla Model 3", "White", "Medium", 5, "Automatic", "Electric", 30, 50),
    ("UL031", "BMW iX1", "Black", "Large/SUV", 5, "Automatic", "Electric", 32, 50),
    ("UL032", "Mercedes-Benz GLA", "Silver", "Large/SUV", 5, "Automatic", "Hybrid", 29, 50),
    ("UL033", "Audi Q5", "Blue", "Large/SUV", 5, "Automatic", "Hybrid", 31, 50),
    ("UL034", "Kia EV6", "Red", "Large/SUV", 5, "Automatic", "Electric", 28, 50),
    ("UL035", "Ford Kuga", "Green", "Large/SUV", 5, "Automatic", "Hybrid", 27, 50),
    ("UL036", "Tesla Model Y", "Black", "Large/SUV", 5, "Automatic", "Electric", 34, 70),
    ("UL037", "BMW X3", "White", "Large/SUV", 5, "Automatic", "Petrol", 33, 70),
    ("UL038", "Audi Q7", "Silver", "Large/SUV", 7, "Automatic", "Hybrid", 38, 70),
    ("UL039", "Volvo XC90", "Blue", "Large/SUV", 7, "Automatic", "Hybrid", 36, 70),
    ("UL040", "Mercedes-Benz EQE SUV", "Red", "Large/SUV", 5, "Automatic", "Electric", 40, 70),
]

LOCATIONS = [
    "AUEB - Athinas", "AUEB - Evelpidon", "NTUA - Zografou", "NKUA - Ilissia",
    "Panteion - Kallithea", "UNIPI - Piraeus", "Harokopio - Kallithea",
    "Exarchia", "Pagrati", "Nea Smyrni", "Kypseli", "Kolonaki",
    "Zografou", "Kallithea", "Piraeus", "Gazi",
]

GREEK_FIRST_NAMES = [
    "Nikos", "Elena", "Giorgos", "Maria", "Kostas", "Anna", "Panagiotis",
    "Eleni", "Dimitris", "Sofia", "Thanos", "Katerina", "Ioanna", "Alexandros",
    "Christina", "Stavros", "Vasilis", "Georgia", "Andreas", "Evangelia",
]
GREEK_LAST_NAMES = [
    "Papadopoulos", "Georgiou", "Dimitriou", "Nikolaou", "Andreou",
    "Karagianni", "Ioannou", "Konstantinou", "Papagiannis", "Alexandrou",
    "Markou", "Pappa", "Vasileiou", "Antoniou", "Makris", "Ralli",
]
INTERNATIONAL_FIRST_NAMES = [
    "Sofia", "Lucas", "Maya", "Ahmed", "Emma", "Mateo", "Olivia", "Nadia",
    "Daniel", "Lea", "Noah", "Camila", "Hugo", "Aya", "Liam", "Ines",
]
INTERNATIONAL_LAST_NAMES = [
    "Rossi", "Martin", "Cohen", "Hassan", "Johnson", "Garcia", "Brown",
    "Petrova", "Kim", "Muller", "Schneider", "Silva", "Ivanova", "Nguyen",
    "Dubois", "Baker",
]

PURPOSES = ["Campus commute", "Group outing", "Errands/Shopping", "Weekend trip"]


def choose(rng, values, weights=None):
    return rng.choices(values, weights=weights, k=1)[0]


def sigmoid(value):
    if value >= 0:
        return 1 / (1 + math.exp(-value))
    exp_value = math.exp(value)
    return exp_value / (1 + exp_value)


def make_fleet_row(vehicle):
    vehicle_id, model, color, size, seats, transmission, fuel, price, required_stars = vehicle
    return {
        "vehicle_id": vehicle_id,
        "model": model,
        "color": color,
        "size": size,
        "seats": seats,
        "transmission": transmission,
        "fuel_type": fuel,
        "hourly_price_eur": price,
        "stars_required": required_stars,
    }


def write_fleet(path):
    with path.open("w", newline="", encoding="utf-8") as handle:
        fieldnames = ["vehicle_id", "model", "color", "size", "seats", "transmission", "fuel_type", "hourly_price_eur", "stars_required"]
        writer = csv.DictWriter(handle, fieldnames=fieldnames, lineterminator="\n")
        writer.writeheader()
        writer.writerows(make_fleet_row(vehicle) for vehicle in FLEET)


def make_users(rng):
    users = []
    for index in range(NUM_USERS):
        age = choose(rng, list(range(18, 29)), [12, 13, 14, 15, 14, 12, 11, 9, 8, 7, 5])
        if rng.random() < 0.05:
            age = rng.randint(29, 32)
        if rng.random() < 0.17:
            stars = 0
        else:
            stars = min(120, int(rng.betavariate(2.2, 2.0) * 121))
        purpose = choose(rng, PURPOSES, [36, 19, 27, 18])
        preferred_seats = choose(rng, [*SEATS, "Any"], [10, 16, 48, 14, 12])
        if purpose == "Group outing":
            preferred_seats = choose(rng, [5, 7, "Any"], [42, 43, 15])

        preferred_color = choose(rng, [*COLORS, "Any"], [16, 14, 14, 10, 14, 10, 22])
        preferred_size = choose(rng, [*SIZES, "Any"], [34, 28, 13, 25])
        preferred_drive = choose(rng, ["Automatic", "Manual", "Electric", "Any"], [47, 21, 17, 15])

        budget = rng.gauss(18 + stars / 120 * 8, 7)
        if stars >= 70:
            budget += rng.uniform(2, 7)
        budget = round(min(48, max(8, budget)), 2)
        if rng.random() < 0.6:
            name = f"{choose(rng, GREEK_FIRST_NAMES)} {choose(rng, GREEK_LAST_NAMES)}"
        else:
            name = f"{choose(rng, INTERNATIONAL_FIRST_NAMES)} {choose(rng, INTERNATIONAL_LAST_NAMES)}"
        users.append({
            "username": f"student{index + 1:04d}",
            "age": age,
            "name": name,
            "home_campus_location": choose(rng, LOCATIONS),
            "stars_collected": stars,
            "hourly_budget_eur": budget,
            "typical_trip_purpose": purpose,
            "preferred_color": preferred_color,
            "preferred_size": preferred_size,
            "preferred_seats": preferred_seats,
            "preferred_drive_type": preferred_drive,
        })
    return users


def vehicle_drive_match(vehicle, preferred_drive):
    if preferred_drive == "Any":
        return True
    if preferred_drive == "Electric":
        return vehicle["fuel_type"] == "Electric"
    return vehicle["transmission"] == preferred_drive


def preference_utility(user, vehicle):
    score = 0.0
    if user["preferred_color"] != "Any" and vehicle["color"] == user["preferred_color"]:
        score += 1.25
    elif user["preferred_color"] != "Any":
        score -= 0.15
    if user["preferred_size"] != "Any" and vehicle["size"] == user["preferred_size"]:
        score += 1.2
    elif user["preferred_size"] != "Any":
        score -= 0.12
    if user["preferred_seats"] != "Any" and vehicle["seats"] == user["preferred_seats"]:
        score += 1.45
    elif user["preferred_seats"] != "Any":
        score -= 0.18
    if vehicle_drive_match(vehicle, user["preferred_drive_type"]):
        if user["preferred_drive_type"] != "Any":
            score += 1.35
    else:
        score -= 0.55

    if vehicle["hourly_price_eur"] <= user["hourly_budget_eur"]:
        score += 0.75
    else:
        excess = (vehicle["hourly_price_eur"] - user["hourly_budget_eur"]) / 5
        score -= min(2.5, excess * 0.95)

    if user["typical_trip_purpose"] == "Group outing" and vehicle["seats"] >= 5:
        score += 0.95
    if user["typical_trip_purpose"] == "Group outing" and vehicle["size"] == "Large/SUV":
        score += 0.55
    if user["typical_trip_purpose"] == "Campus commute" and vehicle["size"] == "Compact":
        score += 0.35
    if user["typical_trip_purpose"] == "Weekend trip" and vehicle["size"] == "Large/SUV":
        score += 0.45
    if user["typical_trip_purpose"] == "Errands/Shopping" and vehicle["size"] in ("Compact", "Medium"):
        score += 0.25

    return score


def softmax_sample(rng, weights):
    maximum = max(weights)
    exp_weights = [math.exp(weight - maximum) for weight in weights]
    total = sum(exp_weights)
    draw = rng.random() * total
    cumulative = 0
    for index, weight in enumerate(exp_weights):
        cumulative += weight
        if draw <= cumulative:
            return index
    return len(exp_weights) - 1


def generate_interactions(rng, users, fleet):
    rows = []
    seen_pairs = set()
    for _ in range(NUM_ROWS):
        user = None
        unlocked_unseen = None
        # 2,000 users and 40 vehicles provide ample room for 10,000 unique pairs.
        # Bound retries so sampling cannot loop indefinitely near capacity.
        for _attempt in range(5000):
            candidate_user = rng.choice(users)
            candidates = [
                vehicle for vehicle in fleet
                if vehicle["stars_required"] <= candidate_user["stars_collected"]
                and (candidate_user["username"], vehicle["vehicle_id"]) not in seen_pairs
            ]
            if candidates:
                user = candidate_user
                unlocked_unseen = candidates
                break
        if user is None:
            raise RuntimeError("Unable to find an unseen unlocked user/vehicle pair")

        if rng.random() < 0.25:
            vehicle = rng.choice(unlocked_unseen)
        else:
            weights = [
                preference_utility(user, vehicle)
                + (2.0 if vehicle["stars_required"] >= 70 else 0.0)
                + rng.uniform(-0.35, 0.35)
                for vehicle in unlocked_unseen
            ]
            vehicle = unlocked_unseen[softmax_sample(rng, weights)]
        seen_pairs.add((user["username"], vehicle["vehicle_id"]))

        utility = preference_utility(user, vehicle)
        utility += rng.uniform(-0.45, 0.45)
        utility -= 3.2
        booked = 1 if rng.random() < sigmoid(utility) else 0

        row = {**user}
        row.update({
            "vehicle_id": vehicle["vehicle_id"],
            "model": vehicle["model"],
            "vehicle_color": vehicle["color"],
            "vehicle_size": vehicle["size"],
            "vehicle_seats": vehicle["seats"],
            "vehicle_transmission": vehicle["transmission"],
            "vehicle_fuel_type": vehicle["fuel_type"],
            "hourly_price_eur": vehicle["hourly_price_eur"],
            "stars_required": vehicle["stars_required"],
            "booked": booked,
        })
        rows.append(row)
    return rows


def write_interactions(path, rows):
    fieldnames = [
        "username", "age", "name", "home_campus_location", "stars_collected",
        "hourly_budget_eur", "typical_trip_purpose", "preferred_color",
        "preferred_size", "preferred_seats", "preferred_drive_type",
        "vehicle_id", "model", "vehicle_color", "vehicle_size", "vehicle_seats",
        "vehicle_transmission", "vehicle_fuel_type", "hourly_price_eur",
        "stars_required", "booked",
    ]
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def validate(fleet):
    zero_star = [vehicle for vehicle in fleet if vehicle["stars_required"] == 0]
    assert len(zero_star) >= len(fleet) / 2
    coverage = {
        "colors": {vehicle["color"] for vehicle in zero_star},
        "sizes": {vehicle["size"] for vehicle in zero_star},
        "seats": {vehicle["seats"] for vehicle in zero_star},
        "transmissions": {vehicle["transmission"] for vehicle in zero_star},
        "electric": {vehicle["fuel_type"] for vehicle in zero_star},
    }
    assert set(COLORS) <= coverage["colors"]
    assert set(SIZES) <= coverage["sizes"]
    assert set(SEATS) <= coverage["seats"]
    assert {"Automatic", "Manual"} <= coverage["transmissions"]
    assert "Electric" in coverage["electric"]
    assert all(vehicle["fuel_type"] != "Electric" or vehicle["transmission"] == "Automatic" for vehicle in fleet)


def read_csv(path):
    with path.open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def missing_count(rows):
    return sum(
        value is None or str(value).strip() == ""
        for row in rows
        for value in row.values()
    )


def attribute_match(attribute, user_value, vehicle):
    if attribute == "budget":
        return float(vehicle["hourly_price_eur"]) <= float(user_value)
    if attribute == "seats":
        if user_value == "Any":
            return None
        return int(user_value) == int(vehicle["vehicle_seats"])
    if attribute == "drive_type":
        if user_value == "Any":
            return None
        if user_value == "Electric":
            return vehicle["vehicle_fuel_type"] == "Electric"
        return vehicle["vehicle_transmission"] == user_value
    preferred_column = "preferred_" + attribute
    vehicle_column = "vehicle_" + attribute
    if user_value == "Any":
        return None
    return user_value == vehicle[vehicle_column]


def match_mismatch_rate(rows, attribute):
    counts = {"match": [0, 0], "mismatch": [0, 0]}
    for row in rows:
        if attribute == "budget":
            preferred = row["hourly_budget_eur"]
        else:
            preferred = row["preferred_" + ("drive_type" if attribute == "drive_type" else attribute)]
        matched = attribute_match(attribute, preferred, row)
        if matched is None:
            continue
        bucket = "match" if matched else "mismatch"
        counts[bucket][0] += 1
        counts[bucket][1] += int(row["booked"])
    return counts


def print_verification(fleet_path, interactions_path, fleet, rows):
    fleet_rows = read_csv(fleet_path)
    interaction_rows = read_csv(interactions_path)
    pair_counts = Counter((row["username"], row["vehicle_id"]) for row in interaction_rows)
    exact_counts = Counter(tuple(row.items()) for row in interaction_rows)
    conflicting_pairs = sum(
        len({row["booked"] for row in interaction_rows if (row["username"], row["vehicle_id"]) == pair}) > 1
        for pair in pair_counts
    )
    zero_star_rows = sum(int(row["stars_collected"]) == 0 for row in interaction_rows)
    star_violations = sum(
        int(row["stars_collected"]) < int(row["stars_required"])
        for row in interaction_rows
    )
    electric_fleet_bad = sum(
        row["fuel_type"] == "Electric" and row["transmission"] != "Automatic"
        for row in fleet_rows
    )
    electric_interaction_bad = sum(
        row["vehicle_fuel_type"] == "Electric" and row["vehicle_transmission"] != "Automatic"
        for row in interaction_rows
    )
    show_counts = Counter(row["vehicle_id"] for row in interaction_rows)
    booked_counts = Counter(
        row["vehicle_id"] for row in interaction_rows if int(row["booked"]) == 1
    )
    show_values = list(show_counts.values())
    booked_total = sum(int(row["booked"]) for row in interaction_rows)

    print("\nPost-generation verification summary")
    print(f"Fleet row count: {len(fleet_rows)} (expected 40)")
    print(f"Interaction row count: {len(interaction_rows)} (expected 10000)")
    print(f"Missing values: fleet={missing_count(fleet_rows)}, interactions={missing_count(interaction_rows)}")
    print(
        f"Unique (username, vehicle_id) pairs: {len(pair_counts)} "
        f"(duplicate pairs={len(interaction_rows) - len(pair_counts)}, "
        f"exact duplicate rows={sum(count - 1 for count in exact_counts.values())}, "
        f"conflicting label pairs={conflicting_pairs})"
    )
    print(
        f"Rows with stars_collected == 0: {zero_star_rows} "
        f"({zero_star_rows / len(interaction_rows):.2%})"
    )
    print(f"Star unlock violations: {star_violations}")
    print(
        f"Electric transmission violations: fleet={electric_fleet_bad}, "
        f"interactions={electric_interaction_bad}"
    )
    print(f"Overall booked: {booked_total} / {len(interaction_rows)} ({booked_total / len(interaction_rows):.2%})")
    print(
        f"Per-vehicle show counts: min={min(show_values)}, max={max(show_values)}, "
        f"median={statistics.median(show_values):g}"
    )
    zero_booking_vehicles = [vehicle_id for vehicle_id in show_counts if booked_counts[vehicle_id] == 0]
    print(
        f"Vehicles with zero bookings: {len(zero_booking_vehicles)} "
        f"({'none' if not zero_booking_vehicles else ', '.join(sorted(zero_booking_vehicles))})"
    )
    print("Booked rate by match/mismatch:")
    for attribute in ("color", "size", "seats", "drive_type", "budget"):
        counts = match_mismatch_rate(interaction_rows, attribute)
        for bucket in ("match", "mismatch"):
            total, booked = counts[bucket]
            rate = booked / total if total else 0
            print(f"  {attribute}: {bucket}={booked}/{total} ({rate:.2%})")


def main():
    rng = random.Random(SEED)
    output_dir = Path(__file__).resolve().parent
    fleet = [make_fleet_row(vehicle) for vehicle in FLEET]
    validate(fleet)
    users = make_users(rng)
    rows = generate_interactions(rng, users, fleet)

    fleet_path = output_dir / "uniloop_fleet.csv"
    interactions_path = output_dir / "uniloop_synthetic_interactions.csv"
    write_fleet(fleet_path)
    write_interactions(interactions_path, rows)
    print(f"Wrote {len(fleet)} fleet vehicles and {len(rows)} interactions.")
    print_verification(fleet_path, interactions_path, fleet, rows)


if __name__ == "__main__":
    main()
