import React, { useEffect, useState } from 'react';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import LandingPage from './components/LandingPage';
import DoctorSignupPage from './components/DoctorSignupPage';
import AdminDatabaseModal from './components/AdminDatabaseModal';

const StyleTag: React.FC = () => (
  <style>{`
    :root{--bg:#f7f8fb;--card:#ffffffcc;--border:#e6e8ef;--text:#1f2430;--muted:#6c7393;--green:#d4edda;--green-b:#c3e6cb;--green-text:#155724;--yellow:#fff3cd;--yellow-b:#ffeeba;--yellow-text:#856404;--red:#f8d7da;--red-b:#f5c6cb;--red-text:#721c24;--btn:#121826;--btn-text:#fff}
    [data-theme="dark"]{--bg:#0f1219;--card:#1a1f2bcc;--border:#2a3142;--text:#e9edf5;--muted:#a3a9bd;--btn:#e9edf5;--btn-text:#121826;--green:#1e4620;--green-b:#28a745;--green-text:#fff;--yellow:#4a3800;--yellow-b:#ffc107;--yellow-text:#fff;--red:#5c1f1f;--red-b:#dc3545;--red-text:#fff}
    body{margin:0;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial;color:var(--text);background:var(--bg)}
    .container{max-width:1100px;margin:0 auto;padding:0 16px}.app-shell{min-height:100vh}
    .app-header{position:sticky;top:0;z-index:10;background:var(--bg);border-bottom:1px solid var(--border)}
    .header-inner{display:flex;align-items:center;justify-content:space-between;padding:12px 0}.brand{display:flex;align-items:center;gap:10px}
    .brand-logo{width:28px;height:28px;border-radius:8px;background:#ff7b7b;display:flex;align-items:center;justify-content:center;color:#fff}
    .brand-text{font-weight:700}.header-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    .ui-btn{padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--btn);color:var(--btn-text);cursor:pointer}
    .btn-secondary{background:transparent;color:var(--text)}.ui-card{border:1px solid var(--border);border-radius:16px;background:var(--card);box-shadow:0 8px 24px #0f121913}
    .glass{backdrop-filter:saturate(140%) blur(10px)}.ui-card-content{padding:16px}.muted{color:var(--muted)}
    .title{font-weight:700}.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
    .badge{padding:6px 10px;border-radius:999px;border:1px solid;display:inline-block;font-weight:700}
    .badge-green{background:var(--green);border-color:var(--green-b);color:var(--green-text)}.badge-yellow{background:var(--yellow);border-color:var(--yellow-b);color:var(--yellow-text)}.badge-red{background:var(--red);border-color:var(--red-b);color:var(--red-text)}
    .kpi .kpi-top{display:flex;align-items:center;justify-content:space-between}.kpi .kpi-icon{font-size:20px}.kpi .kpi-value{font-size:22px;font-weight:700;margin-top:6px}
    .list{display:flex;flex-direction:column;gap:8px}.list-row{display:flex;align-items:center;justify-content:space-between;padding:10px;border:1px dashed var(--border);border-radius:12px}
    table{width:100%;border-collapse:collapse}th,td{padding:10px;border-bottom:1px solid var(--border);text-align:left}
  `}</style>
);

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
  } catch { return null; }
}

type Portal = 'patient' | 'doctor' | null;
type AuthView = 'login' | 'patient-signup' | 'doctor-signup';

export default function App() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('token') ?? '');
  const [role, setRole] = useState<string>(() => localStorage.getItem('role') ?? '');
  const [patientId, setPatientId] = useState<string>(() => localStorage.getItem('patientId') ?? '');
  const [fullName, setFullName] = useState<string>(() => localStorage.getItem('fullName') ?? '');
  const [dark, setDark] = useState(false);
  const [portal, setPortal] = useState<Portal>(null);
  const [authView, setAuthView] = useState<AuthView>('login');
  const [showDbModal, setShowDbModal] = useState(false);

  useEffect(() => { document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light'); }, [dark]);

  useEffect(() => {
    if (token) {
      const decoded = parseJwt(token);
      if (decoded) {
        if (!role && decoded.role) { setRole(decoded.role); localStorage.setItem('role', decoded.role); }
        if (!patientId && decoded.patientId) { setPatientId(decoded.patientId); localStorage.setItem('patientId', decoded.patientId); }
        if (!fullName && decoded.fullName) { setFullName(decoded.fullName); localStorage.setItem('fullName', decoded.fullName); }
      }
    }
  }, [token, role, patientId, fullName]);

  const handleLogin = (tok: string, r: string, pid: string, fname: string) => {
    if (portal && r !== portal) {
      alert(`This is a ${r} account. Please use the ${r} portal.`);
      return;
    }
    if (r === 'admin') {
      alert('Administrator access is managed locally using the backend admin tools.');
      return;
    }
    setToken(tok); localStorage.setItem('token', tok);
    setRole(r); localStorage.setItem('role', r);
    setPatientId(pid); localStorage.setItem('patientId', pid);
    setFullName(fname); localStorage.setItem('fullName', fname);
  };

  const logout = () => {
    setToken(''); setRole(''); setPatientId(''); setFullName('');
    ['token','role','patientId','fullName'].forEach(k => localStorage.removeItem(k));
    setPortal(null); setAuthView('login');
  };

  const returnHome = () => { setPortal(null); setAuthView('login'); };

  return <div className="app-shell">
    <StyleTag />
    <header className="app-header"><div className="container header-inner">
      <div className="brand"><div className="brand-logo">❤</div><div className="brand-text">Smart Health Monitoring</div></div>
      <div className="header-actions">
        {(role === 'doctor' || role === 'admin') && token && <button className="ui-btn btn-secondary" onClick={() => setShowDbModal(true)}>📊 Database</button>}
        <button className="ui-btn" onClick={() => setDark(d => !d)}>{dark ? '☀ Light' : '🌙 Dark'}</button>
        {!token && portal && <button className="ui-btn btn-secondary" onClick={returnHome}>← Choose portal</button>}
        {token && <><span className="muted">{fullName || role || 'User'}</span><button className="ui-btn btn-secondary" onClick={logout}>Logout</button></>}
      </div>
    </div></header>
    <AdminDatabaseModal isOpen={showDbModal} onClose={() => setShowDbModal(false)} token={token} />
    <main className="container" style={{padding:'24px 16px'}}>
      {!token ? (!portal ? <LandingPage onSelectPatient={() => {setPortal('patient');setAuthView('login');}} onSelectDoctor={() => {setPortal('doctor');setAuthView('login');}} /> :
        authView === 'patient-signup' ? <SignupPage onSignup={handleLogin} onSwitch={() => setAuthView('login')} /> :
        authView === 'doctor-signup' ? <DoctorSignupPage onBack={() => setAuthView('login')} onSubmitted={() => setAuthView('login')} /> :
        <LoginPage portalRole={portal} onLogin={handleLogin} onSwitch={() => setAuthView(portal === 'patient' ? 'patient-signup' : 'doctor-signup')} />
      ) : role === 'patient' ? <PatientDashboard token={token} patientId={patientId || ''} /> :
        role === 'doctor' ? <DoctorDashboard token={token} /> :
        <div className="ui-card" style={{padding:24}}>This account role does not have a dashboard in this application.</div>}
    </main>
  </div>;
}
