
# CogniStream – Developer Flow-State & Cognitive Load Analytics

## Project Overview

CogniStream is a Data Analytics project designed to analyze developer workflow patterns, interruptions, context switching, and uninterrupted focus time.

Traditional productivity metrics such as lines of code and completed tickets do not fully explain developer productivity. CogniStream aims to provide deeper insights into developer focus and cognitive workload using data analytics and interactive visualizations.

## Project Objective

To develop an analytics platform that collects developer activity events, processes time-series data, identifies interruptions, and visualizes flow-state patterns through an interactive dashboard.

## Key Features

- Developer activity data collection from mock GitHub, Slack, Jira, and IDE sources.
- Automated data extraction using Apache Airflow.
- Data cleaning and transformation using Python and Polars.
- Time-series data storage using ClickHouse.
- Developer flow-state analysis.
- Context-switching and interruption analysis.
- Interactive dashboard using React and Tremor.
- Backend API integration using FastAPI.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Data extraction and analytics |
| Polars | Data processing |
| Apache Airflow | Workflow orchestration |
| ClickHouse | Time-series database |
| FastAPI | Backend API |
| React.js | Frontend development |
| Tremor | Dashboard visualization |
| Tailwind CSS | UI styling |
| Docker | Containerization |
| Git & GitHub | Version control |

## Project Architecture

```text
GitHub / Slack / Jira / IDE
             |
             v
      Data Extraction
           Python
             |
             v
       Apache Airflow
             |
             v
      Data Processing
        Python + Polars
             |
             v
         ClickHouse
             |
             v
       FastAPI Backend
             |
             v
      React + Tremor
         Dashboard
             |
             v
       Flow Analytics
```

## Project Structure

```text
CogniStream/
│
├── airflow/
│   └── dags/
│
├── backend/
│
├── data/
│   ├── raw/
│   └── processed/
│
├── docs/
│
├── frontend/
│   └── src/
│
├── reports/
│
├── src/
│   ├── extraction/
│   ├── processing/
│   └── analytics/
│
├── tests/
│
├── .gitignore
├── README.md
└── requirements.txt
```

## Planned Analytics

1. Total developer activity events.
2. Uninterrupted focus sessions.
3. Context-switching frequency.
4. Interruption sources.
5. Average focus duration.
6. Daily flow-state trends.
7. Cognitive workload indicators.

**Note:** Initial dashboard

# CogniStream

