"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Icon } from "@/components/icons";

export default function TaskDetailPage() {
  const [comment, setComment] = useState("");
  return (
    <AppShell title="Task details">
      <div className="page-heading">
        <div>
          <div style={{display:"flex",gap:8,marginBottom:10}}><span className="badge category">Design</span><span className="badge progress">In Progress</span></div>
          <h1>Dashboard redesign</h1>
          <p>Website Redesign · TASK-24</p>
        </div>
        <div style={{display:"flex",gap:8}}><button className="button secondary">Edit task</button><button className="button" style={{width:40,padding:0}}>•••</button></div>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <section className="panel">
            <div className="panel-head"><h2>Description</h2></div>
            <div className="detail-body">
              <p>Redesign the dashboard overview with simpler analytics cards, clearer project progress, and a more consistent task table. Prepare states for desktop and mobile layouts.</p>
            </div>
          </section>
          <section className="panel">
            <div className="panel-head"><h2>Comments <span className="badge">3</span></h2></div>
            {[
              ["AM","Ayu Maharani","10:24","The first layout looks clean. I added notes for the mobile table state."],
              ["JD","John Doe","11:08","Thanks. I will update the cards and share an updated version this afternoon."],
            ].map((item) => (
              <div className="comment" key={item[1]}>
                <span className="avatar">{item[0]}</span>
                <div className="comment-body"><div className="comment-head"><strong>{item[1]}</strong><span>{item[2]}</span></div><p>{item[3]}</p></div>
              </div>
            ))}
            <div className="comment-form">
              <span className="avatar">JD</span>
              <input className="input" value={comment} onChange={(event)=>setComment(event.target.value)} placeholder="Write a comment..." aria-label="Komentar"/>
              <button className="button" aria-label="Kirim komentar"><Icon name="arrow" size={17}/></button>
            </div>
          </section>
        </div>
        <aside className="detail-side">
          <section className="panel">
            <div className="panel-head"><h2>Details</h2></div>
            <div className="field-list">
              <div className="field-row"><span>Project</span><Link href="/projects/1" className="text-link">Website Redesign</Link></div>
              <div className="field-row"><span>Status</span><span className="badge progress">In Progress</span></div>
              <div className="field-row"><span>Due date</span><strong>Dec 28, 2026</strong></div>
              <div className="field-row"><span>Priority</span><strong>High</strong></div>
            </div>
          </section>
          <section className="panel">
            <div className="panel-head"><h2>Assignees</h2><button className="text-link" style={{border:0,background:"none",cursor:"pointer"}}>Manage</button></div>
            <div className="field-list">
              {[["JD","John Doe"],["AM","Ayu Maharani"]].map((member) => (
                <div className="field-row" key={member[0]}><div className="member-row"><span className="avatar">{member[0]}</span><strong>{member[1]}</strong></div></div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
