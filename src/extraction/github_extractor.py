import json
from datetime import datetime, timedelta
from pathlib import Path
import random


def extract_github_events():
    """Generate mock GitHub developer activity events."""

    events = []

    event_types = [
        "commit",
        "pull_request",
        "code_review",
    ]

    for i in range(10):
        event = {
            "event_id": f"GH{i + 1:03}",
            "source": "github",
            "developer_id": "DEV001",
            "event_type": random.choice(event_types),
            "repository": "CogniStream",
            "timestamp": (
                datetime.now() - timedelta(minutes=i * 15)
            ).isoformat(),
        }

        events.append(event)

    return events


def save_events(events):
    output_dir = Path("data/raw")
    output_dir.mkdir(parents=True, exist_ok=True)

    output_file = output_dir / "github_events.json"

    with output_file.open("w", encoding="utf-8") as file:
        json.dump(events, file, indent=4)

    print(f"Successfully saved {len(events)} GitHub events.")
    print(f"Output file: {output_file}")


if __name__ == "__main__":
    github_events = extract_github_events()
    save_events(github_events)
