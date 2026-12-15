import json
from datetime import datetime, timedelta
from pathlib import Path
import random


def extract_slack_events():
    """Generate mock Slack developer activity events."""

    events = []

    event_types = [
        "message",
        "mention",
        "notification",
        "thread_reply",
    ]

    channels = [
        "engineering",
        "general",
        "code-reviews",
    ]

    for i in range(10):
        event = {
            "event_id": f"SL{i + 1:03}",
            "source": "slack",
            "developer_id": "DEV001",
            "event_type": random.choice(event_types),
            "channel": random.choice(channels),
            "timestamp": (
                datetime.now() - timedelta(minutes=i * 10)
            ).isoformat(),
        }

        events.append(event)

    return events


def save_events(events):
    output_dir = Path("data/raw")
    output_dir.mkdir(parents=True, exist_ok=True)

    output_file = output_dir / "slack_events.json"

    with output_file.open("w", encoding="utf-8") as file:
        json.dump(events, file, indent=4)

    print(f"Successfully saved {len(events)} Slack events.")
    print(f"Output file: {output_file}")


if __name__ == "__main__":
    slack_events = extract_slack_events()
    save_events(slack_events)
