import {
  Activity,
  Server,
  AlertTriangle,
  CheckCircle,
  Cpu,
  HardDrive
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "./Dashboard.css";

const data = [
  { time: "9 AM", cpu: 35 },
  { time: "10 AM", cpu: 45 },
  { time: "11 AM", cpu: 55 },
  { time: "12 PM", cpu: 40 },
  { time: "1 PM", cpu: 70 },
  { time: "2 PM", cpu: 60 }
];

function Dashboard() {
  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>OpsPulse AI</h2>

        <p>Overview</p>
        <p>Monitoring</p>
        <p>Prediction</p>
        <p>Anomalies</p>
        <p>Root Cause</p>
        <p>Recommendations</p>
        <p>Incidents</p>
        <p>Reports</p>
        <p>Settings</p>
      </aside>

      <main className="main-content">

        <h1>Dashboard Overview</h1>

        <p>Welcome to OpsPulse AI Monitoring System</p>

        <div className="cards">

          <div className="card">
            <Server />
            <h3>Total Systems</h3>
            <h2>12</h2>
          </div>

          <div className="card">
            <Activity />
            <h3>Active Incidents</h3>
            <h2>08</h2>
          </div>

          <div className="card">
            <AlertTriangle />
            <h3>Predicted Issues</h3>
            <h2>04</h2>
          </div>

          <div className="card">
            <CheckCircle />
            <h3>Resolved</h3>
            <h2>25</h2>
          </div>

        </div>

        <div className="chart-card">
          <h2>CPU Usage Monitoring</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="time" stroke="white" />
              <YAxis stroke="white" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#38bdf8"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
