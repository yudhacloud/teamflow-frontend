"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";

export default function RegisterPage() {
  const [visible, setVisible] = useState(false);
  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link href="/" className="brand"><span className="brand-mark"><Icon name="check" size={18}/></span>TeamFlow</Link>
        <div className="auth-copy">
          <h1>A clearer way to move work forward.</h1>
          <p>Create an account and start organizing projects with your team.</p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Create account</h2>
          <p>Join your workspace as a TeamFlow member.</p>
          <form className="auth-form">
            <div className="form-field"><label htmlFor="name">Full name</label><input id="name" className="input" placeholder="John Doe"/></div>
            <div className="form-field"><label htmlFor="email">Email address</label><input id="email" className="input" type="email" placeholder="you@company.com"/></div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input id="password" className="input" type={visible ? "text" : "password"} placeholder="Minimum 8 characters"/>
                <button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}>{visible ? "◉" : "◎"}</button>
              </div>
            </div>
            <Link href="/login" className="button">Create account</Link>
          </form>
          <div className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></div>
        </div>
      </section>
    </main>
  );
}
