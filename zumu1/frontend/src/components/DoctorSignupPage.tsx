import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

interface Props { onBack: () => void; onSubmitted: () => void; }

export default function DoctorSignupPage({ onBack, onSubmitted }: Props) {
  const [form, setForm] = useState({ fullName:'', email:'', registrationNumber:'', specialization:'', clinic:'', username:'', password:'', confirmPassword:'' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const update = (key: keyof typeof form, value: string) => setForm(old => ({...old, [key]:value}));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) { setMessage('Password must contain at least 8 characters.'); return; }
    if (form.password !== form.confirmPassword) { setMessage('Passwords do not match.'); return; }
    setLoading(true); setMessage('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/doctor-application`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({fullName:form.fullName,email:form.email,registrationNumber:form.registrationNumber,specialization:form.specialization,clinic:form.clinic,username:form.username,password:form.password})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) { setMessage(data.detail || 'Unable to submit your application.'); return; }
      setMessage(data.message || 'Your application has been submitted and is pending administrator approval.');
      setForm({fullName:'',email:'',registrationNumber:'',specialization:'',clinic:'',username:'',password:'',confirmPassword:''});
    } catch { setMessage('Could not connect to the server. Check that the backend is running.'); }
    finally { setLoading(false); }
  };

  const inputStyle: React.CSSProperties = {width:'100%',padding:'12px 14px',borderRadius:10,border:'1px solid var(--border)',background:'var(--bg)',color:'var(--text)',fontSize:14,boxSizing:'border-box'};
  return <div style={{minHeight:'75vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px 0'}}>
    <div className="ui-card glass" style={{width:'100%',maxWidth:560}}>
      <div className="ui-card-content">
        <button type="button" className="ui-btn btn-secondary" onClick={onBack}>← Back to doctor sign in</button>
        <div style={{textAlign:'center',margin:'20px 0 24px'}}><div style={{fontSize:30}}>⚕</div><h1 style={{fontSize:25,margin:'8px 0'}}>Doctor Registration</h1><p className="muted" style={{margin:0}}>Submit your professional details for administrator review.</p></div>
        <form onSubmit={submit} style={{display:'grid',gap:13}}>
          <input style={inputStyle} placeholder="Full name" value={form.fullName} onChange={e=>update('fullName',e.target.value)} required />
          <input style={inputStyle} type="email" placeholder="Professional email" value={form.email} onChange={e=>update('email',e.target.value)} required />
          <input style={inputStyle} placeholder="Medical registration number" value={form.registrationNumber} onChange={e=>update('registrationNumber',e.target.value)} required />
          <input style={inputStyle} placeholder="Specialization" value={form.specialization} onChange={e=>update('specialization',e.target.value)} required />
          <input style={inputStyle} placeholder="Hospital / Clinic (optional)" value={form.clinic} onChange={e=>update('clinic',e.target.value)} />
          <input style={inputStyle} placeholder="Choose username" value={form.username} onChange={e=>update('username',e.target.value)} minLength={3} required />
          <input style={inputStyle} type="password" placeholder="Password (minimum 8 characters)" value={form.password} onChange={e=>update('password',e.target.value)} minLength={8} required />
          <input style={inputStyle} type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required />
          <button className="ui-btn" type="submit" disabled={loading} style={{padding:13,fontWeight:700}}>{loading ? 'Submitting…' : 'Submit doctor application'}</button>
        </form>
        {message && <div role="status" style={{marginTop:16,padding:12,borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)',lineHeight:1.5}}>{message}</div>}
        <p className="muted" style={{fontSize:12,lineHeight:1.5,marginBottom:0}}>Doctor accounts cannot sign in until an administrator approves the application.</p>
      </div>
    </div>
  </div>;
}
