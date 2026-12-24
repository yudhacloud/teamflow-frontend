import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Icon } from "@/components/icons";

const stats = [
  { label: "Active Projects", value: "4", note: "Across 3 teams", icon: "folder" },
  { label: "Assigned Tasks", value: "12", note: "5 due this week", icon: "tasks" },
  { label: "In Progress", value: "7", note: "3 need attention", icon: "clock" },
  { label: "Completed", value: "24", note: "+6 this month", icon: "check" },
];

const tasks = [
  ["Dashboard redesign", "Website Redesign", "In Progress", "progress", "Dec 28"],
  ["API authentication", "Mobile App", "In Review", "review", "Dec 29"],
  ["Update empty states", "Website Redesign", "To Do", "todo", "Jan 02"],
  ["Prepare design handoff", "Brand Refresh", "Done", "done", "Dec 24"],
];

export default function Home() {
  return (
    <AppShell title="Dashboard">
      <div className="page-heading">
        <div>
          <h1>Good morning, John</h1>
          <p>Here is what is happening with your projects today.</p>
        </div>
        <Link href="/tasks" className="button"><Icon name="plus" size={17}/> New task</Link>
      </div>

      <section className="stat-grid" aria-label="Ringkasan tugas">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className="stat-head">
              <span>{stat.label}</span>
              <span className="stat-icon"><Icon name={stat.icon} size={18}/></span>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-note">{stat.note}</div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-head">
            <h2>Recent tasks</h2>
            <Link href="/tasks" className="text-link">View all</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Task</th><th>Project</th><th>Status</th><th>Due</th></tr></thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task[0]}>
                    <td><Link className="task-name" href="/tasks/1">{task[0]}</Link></td>
                    <td className="muted">{task[1]}</td>
                    <td><span className={`badge ${task[3]}`}>{task[2]}</span></td>
                    <td className="muted">{task[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Active projects</h2>
            <Link href="/projects" className="text-link">View all</Link>
          </div>
          <div className="project-list">
            {[
              ["Website Redesign", "6 tasks", "#5577d8", "W"],
              ["Mobile App", "4 tasks", "#19a77a", "M"],
              ["Brand Refresh", "2 tasks", "#a06bdc", "B"],
            ].map((project) => (
              <Link href="/projects/1" className="project-row" key={project[0]}>
                <span className="project-logo" style={{ background: project[2] }}>{project[3]}</span>
                <span className="project-row-info"><strong>{project[0]}</strong><span>{project[1]} remaining</span></span>
                <Icon name="arrow" size={16}/>
              </Link>
            ))}
          </div>
        </article>
      </section>
    </AppShell>
  );
}
