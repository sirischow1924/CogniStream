
import {
  Card,
  Metric,
  Text,
  Flex,
  Grid,
  Badge,
  ProgressBar,
  AreaChart,
  BarChart,
  DonutChart,
} from "@tremor/react";

import {
  LayoutDashboard,
  Activity,
  Zap,
  Users,
  Settings,
  Bell,
  Search,
  Clock3,
  Code2,
  Brain,
  TrendingUp,
  Menu,
} from "lucide-react";

const flowData = [
  { time: "09 AM", Flow: 42, Interruptions: 25 },
  { time: "10 AM", Flow: 65, Interruptions: 18 },
  { time: "11 AM", Flow: 82, Interruptions: 12 },
  { time: "12 PM", Flow: 55, Interruptions: 30 },
  { time: "01 PM", Flow: 72, Interruptions: 15 },
  { time: "02 PM", Flow: 88, Interruptions: 8 },
  { time: "03 PM", Flow: 76, Interruptions: 19 },
  { time: "04 PM", Flow: 91, Interruptions: 6 },
];

const interruptionData = [
  { source: "Slack", interruptions: 42 },
  { source: "GitHub", interruptions: 25 },
  { source: "Jira", interruptions: 18 },
  { source: "Other", interruptions: 10 },
];

const sourceData = [
  { name: "Slack", value: 42 },
  { name: "GitHub", value: 25 },
  { name: "Jira", value: 18 },
  { name: "Other", value: 10 },
];

function Sidebar() {
  const links = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: Activity, label: "Flow Analytics" },
    { icon: Zap, label: "Interruptions" },
    { icon: Users, label: "Team Insights" },
    { icon: Clock3, label: "Activity Timeline" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Brain size={24} /></div>
        <div>
          <h2>CogniStream</h2>
          <span>DEVELOPER ANALYTICS</span>
        </div>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav>
        {links.map(({ icon: Icon, label, active }) => (
          <div key={label} className={`nav-link ${active ? "active" : ""}`}>
            <Icon size={19} />
            <span>{label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="status-dot" />
        <span>Analytics engine online</span>
      </div>
    </aside>
  );
}

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">
            <Menu size={21} />
            <strong>CogniStream</strong>
          </div>

          <div className="breadcrumb">
            Workspace / <span>Overview</span>
          </div>

          <div className="top-actions">
            <button className="icon-button"><Search size={19} /></button>
            <button className="icon-button"><Bell size={19} /></button>
            <div className="avatar">TA</div>
          </div>
        </header>

        <section className="dashboard">
          <div className="page-heading">
            <div>
              <p className="eyebrow">ENGINEERING INTELLIGENCE</p>
              <h1>Developer Flow Overview</h1>
              <p className="subtitle">
                Understand focus, interruptions and cognitive workload.
              </p>
            </div>

            <Badge color="emerald" size="lg">
              Analytics Preview
            </Badge>
          </div>

          <Grid numItemsSm={2} numItemsLg={4} className="gap-4 mt-7">
            <Card className="kpi-card">
              <Flex justifyContent="between" alignItems="center">
                <Text>Developer Flow Score</Text>
                <Brain size={19} />
              </Flex>
              <Metric>78/100</Metric>
              <Flex className="mt-3">
                <Badge color="emerald">+8.2%</Badge>
                <Text>vs previous period</Text>
              </Flex>
              <ProgressBar value={78} color="emerald" className="mt-3" />
            </Card>

            <Card className="kpi-card">
              <Flex justifyContent="between">
                <Text>Context Switching Tax</Text>
                <Zap size={19} />
              </Flex>
              <Metric>24%</Metric>
              <Flex className="mt-3">
                <Badge color="rose">Attention</Badge>
                <Text>estimated lost focus</Text>
              </Flex>
              <ProgressBar value={24} color="rose" className="mt-3" />
            </Card>

            <Card className="kpi-card">
              <Flex justifyContent="between">
                <Text>Deep Work Hours</Text>
                <Clock3 size={19} />
              </Flex>
              <Metric>5.4 hrs</Metric>
              <Flex className="mt-3">
                <Badge color="emerald">+12%</Badge>
                <Text>vs previous period</Text>
              </Flex>
              <ProgressBar value={68} color="blue" className="mt-3" />
            </Card>

            <Card className="kpi-card">
              <Flex justifyContent="between">
                <Text>Total Interruptions</Text>
                <Bell size={19} />
              </Flex>
              <Metric>95</Metric>
              <Flex className="mt-3">
                <Badge color="amber">Monitor</Badge>
                <Text>across sample team</Text>
              </Flex>
              <ProgressBar value={55} color="amber" className="mt-3" />
            </Card>
          </Grid>

          <div className="section-grid">
            <Card className="chart-card">
              <Flex justifyContent="between" alignItems="center">
                <div>
                  <Text>Flow State Throughout the Day</Text>
                  <Metric>78%</Metric>
                </div>
                <Badge color="blue">Today</Badge>
              </Flex>

              <AreaChart
                className="h-72 mt-5"
                data={flowData}
                index="time"
                categories={["Flow", "Interruptions"]}
                colors={["emerald", "rose"]}
                valueFormatter={(v) => `${v}%`}
                showLegend
                showAnimation
              />
            </Card>

            <Card className="chart-card">
              <Text>Interruption Sources</Text>
              <Metric>95 events</Metric>

              <DonutChart
                className="h-64 mt-5"
                data={sourceData}
                category="value"
                index="name"
                colors={["sky", "violet", "amber", "slate"]}
                showAnimation
              />
            </Card>
          </div>

          <Card className="chart-card mt-5">
            <Text>Interruption Analysis by Source</Text>
            <BarChart
              className="h-64 mt-5"
              data={interruptionData}
              index="source"
              categories={["interruptions"]}
              colors={["sky"]}
              showAnimation
              showLegend={false}
              yAxisWidth={40}
            />
          </Card>

          <div className="insight-card">
            <div className="insight-icon"><TrendingUp size={22} /></div>
            <div>
              <h3>Engineering Insight</h3>
              <p>
                Slack accounts for the largest share of interruptions
                in this illustrative dataset. Consider evaluating
                notification batching during focus sessions.
              </p>
            </div>
          </div>

          <footer>
            CogniStream · Developer Flow-State Analytics · Demo Dataset
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;

