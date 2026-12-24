import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Icon } from "@/components/icons";

export default function ProjectDetailPage() {
  const tasks = [
    ["Dashboard redesign", "In Progress", "progress", "Dec 28"],
    ["Build component library", "Done", "done", "Dec 22"],
    ["API authentication", "In Review", "review", "Dec 29"],
  ];

  return (
    <AppShell title="Project details">
      <div className="page-heading">
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
            <span className="project-logo" style={{ background:"#5577d8" }}>W</span>
            <span className="badge progress">Active</span>
          </div>
          <h1>Website Redesign</h1>
          <p>Rebuilding the marketing website and design system.</p>
        </div>
        <button className="button secondary">Edit project</button>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <section className="panel">
            <div className="panel-head"><h2>Project tasks</h2><Link href="/tasks" className="text-link">Open board</Link></div>
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>Task</th><th>Status</th><th>Due date</th></tr></thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task[0]}>
                      <td><Link href="/tasks/1" className="task-name">{task[0]}</Link></td>
                      <td><span className={`badge ${task[2]}`}>{task[1]}</span></td>
                      <td className="muted">{task[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="detail-side">
          <section className="panel">
            <div className="panel-head"><h2>Overview</h2></div>
            <div className="field-list">
              <div className="field-row"><span>Progress</span><strong>68%</strong></div>
              <div className="field-row"><span>Tasks</span><strong>12</strong></div>
              <div className="field-row"><span>Due date</span><strong>Jan 12</strong></div>
            </div>
          </section>
          <section className="panel">
            <div className="panel-head"><h2>Members</h2><button className="text-link" style={{border:0,background:"none",cursor:"pointer"}}>Manage</button></div>
            <div className="field-list">
              {[["JD","John Doe","Owner"],["AM","Ayu Maharani","Member"],["SK","Sandi Kurnia","Member"]].map((member) => (
                <div className="field-row" key={member[0]}>
                  <div className="member-row"><span className="avatar">{member[0]}</span><strong>{member[1]}</strong></div>
                  <span>{member[2]}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
