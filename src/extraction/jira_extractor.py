import json
from datetime import datetime, timedelta
from pathlib import Path
import random


def extract_jira_events():
    """Generate mock Jira developer activity events."""

    events = []

    event_types = [
        "task_created",
        "task_updated",
        "status_changed",
        "comment_added",
    ]

    statuses = [
        "To Do",
        "In Progress",
        "In Review",
        "Done",
    ]

    for i in range(10):
        event = {
            "event_id": f"JR{i + 1:03}",
            "source": "jira",
            "developer_id": "DEV001",
            "event_type": random.choice(event_types),
            "issue_id": f"COGNI-{i + 1}",
            "status": random.choice(statuses),
            "timestamp": (
                datetime.now() - timedelta(minutes=i * 20)
            ).isoformat(),
        }

        events.append(event)

    return events


def save_events(events):
    output_dir = Path("data/raw")
    output_dir.mkdir(parents=True, exist_ok=True)

    output_file = output_dir / "jira_events.json"

    with output_file.open("w", encoding="utf-8") as file:
        json.dump(events, file, indent=4)

    print(f"Successfully saved {len(events)} Jira events.")
    print(f"Output file: {output_file}")


if __name__ == "__main__":
    jira_events = extract_jira_events()
    save_events(jira_events)
