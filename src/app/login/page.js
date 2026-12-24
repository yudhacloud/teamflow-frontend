"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";

export default function LoginPage() {
  const [visible, setVisible] = useState(false);
  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link href="/" className="brand"><span className="brand-mark"><Icon name="check" size={18}/></span>TeamFlow</Link>
        <div className="auth-copy">
          <h1>Plan better. Work together.</h1>
          <p>One calm workspace for projects, tasks, and the people moving work forward.</p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Welcome back</h2>
          <p>Sign in to continue to your workspace.</p>
          <form className="auth-form">
            <div className="form-field"><label htmlFor="email">Email address</label><input id="email" className="input" type="email" placeholder="you@company.com"/></div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input id="password" className="input" type={visible ? "text" : "password"} placeholder="Enter your password"/>
                <button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}>{visible ? "◉" : "◎"}</button>
              </div>
            </div>
            <Link href="/" className="button">Sign in</Link>
          </form>
          <div className="auth-switch">New to TeamFlow? <Link href="/register">Create account</Link></div>
        </div>
      </section>
    </main>
  );
}
