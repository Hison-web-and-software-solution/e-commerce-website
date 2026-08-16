import { Mail, MessageCircle } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function AuthForm({ title, type, footer }) {
  const [form, setForm] = useState({});
  const [done, setDone] = useState('');
  const strength = useMemo(() => Math.min(100, ((form.password || '').length / 12) * 100), [form.password]);
  const submit = (e) => {
    e.preventDefault();
    if (type === 'register' && form.password !== form.confirm) return setDone('Passwords must match.');
    setDone(type === 'login' ? 'Demo login successful.' : 'Demo account created.');
  };
  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">Frontend-only</span>
        <h1>{title}</h1>
        {type === 'register' && <><Input label="Full name" k="name" form={form} setForm={setForm} /><Input label="Phone number" k="phone" form={form} setForm={setForm} /></>}
        <Input label="Email" k="email" type="email" form={form} setForm={setForm} />
        <Input label="Password" k="password" type="password" form={form} setForm={setForm} />
        {type === 'register' && <><Input label="Confirm password" k="confirm" type="password" form={form} setForm={setForm} /><div className="strength"><span style={{ width: `${strength}%` }} /></div><label className="check"><input type="checkbox" required /> I accept the terms and conditions</label></>}
        {type === 'login' && <label className="check"><input type="checkbox" /> Remember me <a href="#forgot">Forgot password?</a></label>}
        <button className="btn primary full">{type === 'login' ? 'Login' : 'Create account'}</button>
        <div className="social-login"><button type="button"><Mail /> Google</button><button type="button"><MessageCircle /> Social</button></div>
        {done && <p className="success-text">{done}</p>}
        {footer}
      </form>
    </section>
  );
}

function Input({ label, k, form, setForm, type = 'text' }) {
  return <label><span>{label}</span><input required type={type} value={form[k] || ''} onChange={(e) => setForm((x) => ({ ...x, [k]: e.target.value }))} /></label>;
}
