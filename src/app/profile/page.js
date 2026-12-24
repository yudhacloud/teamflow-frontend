"use client";

import { AppShell } from "@/components/app-shell";

export default function ProfilePage() {
  return (
    <AppShell title="Profile">
      <div className="page-heading">
        <div><h1>My profile</h1><p>Manage your personal account details.</p></div>
      </div>
      <div className="profile-layout">
        <section className="panel profile-card">
          <span className="avatar">JD</span>
          <h2>John Doe</h2>
          <p>john.doe@teamflow.app</p>
          <span className="badge">MEMBER</span>
        </section>
        <section className="panel">
          <div className="panel-head"><h2>Account information</h2></div>
          <form className="profile-form">
            <div className="form-grid">
              <div className="form-field"><label htmlFor="name">Full name</label><input id="name" className="input" defaultValue="John Doe"/></div>
              <div className="form-field"><label htmlFor="email">Email address</label><input id="email" className="input" type="email" defaultValue="john.doe@teamflow.app"/></div>
              <div className="form-field full"><label htmlFor="role">Role</label><input id="role" className="input" defaultValue="MEMBER" disabled/></div>
            </div>
            <div className="form-actions"><button type="button" className="button secondary">Cancel</button><button type="button" className="button">Save changes</button></div>
          </form>
        </section>
      </div>
    </AppShell>
  );
}
