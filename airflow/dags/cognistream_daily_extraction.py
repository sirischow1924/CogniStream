import os
from datetime import datetime
from pathlib import Path
import subprocess
import sys

from airflow.sdk import dag, task

PROJECT_ROOT = Path(__file__).resolve().parents[2]

def run_extractor(script_name):
    script_path = PROJECT_ROOT / "src" / "extraction" / script_name

    subprocess.run(
        [sys.executable, str(script_path)],
        cwd=str(PROJECT_ROOT),
        check=True
    )

@dag(
    dag_id="cognistream_daily_extraction",
    schedule="@daily",
    start_date=datetime(2026, 12, 15),
    catchup=False,
    tags=["cognistream", "data-extraction"],
)
def cognistream_daily_extraction():

    @task
    def extract_github():
        run_extractor("github_extractor.py")

    @task
    def extract_slack():
        run_extractor("slack_extractor.py")

    @task
    def extract_jira():
        run_extractor("jira_extractor.py")

    @task
    def extract_ide():
        run_extractor("ide_extractor.py")

    extract_github()
    extract_slack()
    extract_jira()
    extract_ide()

cognistream_daily_extraction()
