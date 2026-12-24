"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Icon } from "@/components/icons";

const projects = [
  { id: 1, name: "Website Redesign", letter: "W", color: "#5577d8", description: "Rebuilding the marketing website and design system.", progress: 68, tasks: 12, members: ["JD","AM","SK"] },
  { id: 2, name: "Mobile App", letter: "M", color: "#19a77a", description: "New customer experience for iOS and Android.", progress: 42, tasks: 8, members: ["JD","RC"] },
  { id: 3, name: "Brand Refresh", letter: "B", color: "#a06bdc", description: "A modern identity for the TeamFlow brand.", progress: 81, tasks: 6, members: ["JD","AM","LM","RC"] },
  { id: 4, name: "Analytics Dashboard", letter: "A", color: "#df8a42", description: "Internal reporting tools and team insights.", progress: 35, tasks: 9, members: ["JD","SK"] },
];

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const visible = projects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <AppShell title="Projects">
      <div className="page-heading">
        <div><h1>Projects</h1><p>Manage the projects you are currently working on.</p></div>
        <button className="button"><Icon name="plus" size={17}/> New project</button>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={17}/>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects..." aria-label="Cari project"/>
        </div>
        <select className="select" defaultValue="all" aria-label="Filter status">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
        <button className="icon-button" aria-label="Filter"><Icon name="filter" size={17}/></button>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <Link href={`/projects/${project.id}`} className="project-card" key={project.id}>
            <div className="project-card-top">
              <span className="project-logo" style={{ background: project.color }}>{project.letter}</span>
              <button className="icon-button" aria-label="Opsi project" onClick={(event) => event.preventDefault()}>•••</button>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="progress-track"><span style={{ width: `${project.progress}%` }}/></div>
            <div className="project-meta">
              <div className="member-stack">
                {project.members.map((member, index) => <span className="avatar" key={member} style={{ background: ["#dce8ff","#fde2d2","#e7ddf7"][index % 3] }}>{member}</span>)}
              </div>
              <span className="muted">{project.tasks} tasks · {project.progress}%</span>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
