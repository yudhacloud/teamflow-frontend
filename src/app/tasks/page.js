"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Icon } from "@/components/icons";

const columns = [
  { name: "To Do", key: "todo", tasks: [
    { title: "Update empty states", project: "Website Redesign", category: "Design", due: "Jan 02", avatars: ["JD","AM"] },
    { title: "Write release notes", project: "Mobile App", category: "Content", due: "Jan 05", avatars: ["SK"] },
  ] },
  { name: "In Progress", key: "progress", tasks: [
    { title: "Dashboard redesign", project: "Website Redesign", category: "Design", due: "Dec 28", avatars: ["JD","RC"] },
    { title: "Connect analytics events", project: "Analytics", category: "Development", due: "Jan 03", avatars: ["JD"] },
  ] },
  { name: "In Review", key: "review", tasks: [
    { title: "API authentication", project: "Mobile App", category: "Development", due: "Dec 29", avatars: ["AM","JD"] },
  ] },
  { name: "Done", key: "done", tasks: [
    { title: "Prepare design handoff", project: "Brand Refresh", category: "Design", due: "Dec 24", avatars: ["JD","LM"] },
  ] },
];

export default function TasksPage() {
  const [query, setQuery] = useState("");
  return (
    <AppShell title="My Tasks">
      <div className="page-heading">
        <div><h1>My tasks</h1><p>Track and update the work assigned to you.</p></div>
        <button className="button"><Icon name="plus" size={17}/> New task</button>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={17}/>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks..." aria-label="Cari task"/>
        </div>
        <select className="select" defaultValue="all" aria-label="Filter project"><option value="all">All projects</option><option>Website Redesign</option><option>Mobile App</option></select>
        <select className="select" defaultValue="me" aria-label="Filter assignee"><option value="me">Assigned to me</option><option>All assignees</option></select>
      </div>
      <section className="kanban" aria-label="Task board">
        {columns.map((column) => {
          const visibleTasks = column.tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase()));
          return (
            <div className="kanban-column" key={column.key}>
              <div className="kanban-column-head"><span>{column.name}</span><span className="kanban-count">{visibleTasks.length}</span></div>
              {visibleTasks.map((task) => (
                <Link href="/tasks/1" className="task-card" key={task.title}>
                  <span className="badge category">{task.category}</span>
                  <h3>{task.title}</h3>
                  <div className="task-card-meta"><span>{task.project}</span></div>
                  <div className="task-card-footer">
                    <div className="member-stack">{task.avatars.map((avatar) => <span className="avatar" key={avatar}>{avatar}</span>)}</div>
                    <span style={{display:"flex",alignItems:"center",gap:5,color:"#8791a2"}}><Icon name="clock" size={14}/>{task.due}</span>
                  </div>
                </Link>
              ))}
            </div>
          );
        })}
      </section>
    </AppShell>
  );
}
