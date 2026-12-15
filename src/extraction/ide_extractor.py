import json
from datetime import datetime, timedelta
from pathlib import Path
import random


def extract_ide_events():
    """Generate mock IDE developer activity events."""

    events = []

    event_types = [
        "file_opened",
        "code_edit",
        "file_saved",
        "debugging",
        "terminal_command",
    ]

    languages = [
        "Python",
        "JavaScript",
        "SQL",
    ]

    for i in range(10):
        event = {
            "event_id": f"IDE{i + 1:03}",
            "source": "vscode",
            "developer_id": "DEV001",
            "event_type": random.choice(event_types),
            "language": random.choice(languages),
            "timestamp": (
                datetime.now() - timedelta(minutes=i * 5)
            ).isoformat(),
        }

        events.append(event)

    return events


def save_events(events):
    output_dir = Path("data/raw")
    output_dir.mkdir(parents=True, exist_ok=True)

    output_file = output_dir / "ide_events.json"

    with output_file.open("w", encoding="utf-8") as file:
        json.dump(events, file, indent=4)

    print(f"Successfully saved {len(events)} IDE events.")
    print(f"Output file: {output_file}")


if __name__ == "__main__":
    ide_events = extract_ide_events()
    save_events(ide_events)
