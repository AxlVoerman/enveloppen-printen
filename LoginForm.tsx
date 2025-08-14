
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = async () => {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setError(error.message);
    else onLogin();
    setLoading(false);
  };

  const signin = async () => {
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else onLogin();
    setLoading(false);
  };

  return (
    <div style={{maxWidth: 420, margin: '4rem auto', padding: 24, border: '1px solid #eee', borderRadius: 12}}>
      <h2>Inloggen / Registreren</h2>
      <label>E-mail</label>
      <input value={email} onChange={e => setEmail(e.target.value)} style={{width:'100%', padding:8, marginBottom:12}} />
      <label>Wachtwoord</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{width:'100%', padding:8, marginBottom:12}} />
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <div style={{display:'flex', gap:12}}>
        <button onClick={signin} disabled={loading}>Inloggen</button>
        <button onClick={signup} disabled={loading}>Registreren</button>
      </div>
    </div>
  );
}
