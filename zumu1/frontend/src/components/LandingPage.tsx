import React from 'react';

interface LandingPageProps {
  onSelectPatient: () => void;
  onSelectDoctor: () => void;
}

export default function LandingPage({ onSelectPatient, onSelectDoctor }: LandingPageProps) {
  return (
    <div className="portal-landing">
      <style>{`
        .portal-landing{min-height:calc(100vh - 110px);display:flex;align-items:center;justify-content:center;padding:36px 0 56px}
        .portal-wrap{width:100%;max-width:920px;text-align:center}
        .portal-eyebrow{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border);border-radius:999px;padding:7px 13px;color:var(--muted);font-size:13px;background:var(--card)}
        .portal-title{font-size:clamp(30px,5vw,48px);line-height:1.12;letter-spacing:-1.4px;margin:20px 0 12px;color:var(--text)}
        .portal-subtitle{max-width:610px;margin:0 auto;color:var(--muted);font-size:16px;line-height:1.7}
        .portal-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin:42px auto 0;text-align:left}
        .portal-card{border:1px solid var(--border);background:var(--card);border-radius:22px;padding:28px;box-shadow:0 12px 35px #1018280d;display:flex;flex-direction:column;min-height:280px;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
        .portal-card:hover{transform:translateY(-5px);box-shadow:0 18px 42px #10182816;border-color:#8da9d6}
        .portal-icon{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:27px;margin-bottom:22px}
        .portal-card h2{font-size:22px;margin:0 0 9px;color:var(--text)}
        .portal-card p{color:var(--muted);line-height:1.6;margin:0 0 22px;flex:1;font-size:14px}
        .portal-action{border:0;border-radius:11px;padding:13px 16px;font-size:15px;font-weight:700;cursor:pointer;color:white;background:#2457a6;text-align:center}
        .portal-action.doctor{background:#14765f}
        .portal-action:focus-visible{outline:3px solid #8bb7ff;outline-offset:3px}
        .portal-footnote{margin-top:24px;color:var(--muted);font-size:12px}
        @media(max-width:640px){.portal-grid{grid-template-columns:1fr;margin-top:30px}.portal-card{min-height:245px;padding:23px}.portal-landing{padding-top:24px}}
      `}</style>
      <div className="portal-wrap">
        <div className="portal-eyebrow"><span>✚</span> SMART HEALTH MONITORING</div>
        <h1 className="portal-title">Your health, connected.</h1>
        <p className="portal-subtitle">Choose the portal that matches your role to securely access health monitoring, patient information and reports.</p>
        <div className="portal-grid">
          <section className="portal-card">
            <div className="portal-icon" style={{background:'#e8f0ff',color:'#2457a6'}}>♡</div>
            <h2>Patient Portal</h2>
            <p>Record your vital signs, follow your health trends and review your personal health reports.</p>
            <button className="portal-action" onClick={onSelectPatient}>Continue as Patient <span aria-hidden="true">→</span></button>
          </section>
          <section className="portal-card">
            <div className="portal-icon" style={{background:'#e5f5ef',color:'#14765f'}}>⚕</div>
            <h2>Doctor Portal</h2>
            <p>Sign in to review assigned patient information, monitor readings and access health reports.</p>
            <button className="portal-action doctor" onClick={onSelectDoctor}>Continue as Doctor <span aria-hidden="true">→</span></button>
          </section>
        </div>
        <div className="portal-footnote">For authorized users only. Patient and doctor access are verified separately.</div>
      </div>
    </div>
  );
}
