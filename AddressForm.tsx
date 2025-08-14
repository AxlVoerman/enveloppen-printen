
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function AddressForm({ onSaved }: { onSaved: () => void }) {
  const [name, setName] = useState('');
  const [street, setStreet] = useState('');
  const [postal, setPostal] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Nederland');

  const save = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const lines = [name, street, `${postal} ${city}`, country].filter(Boolean).join('\n');
    await supabase.from('addresses').insert({ user_id: user.id, name, street, postal, city, country, lines });
    setName(''); setStreet(''); setPostal(''); setCity(''); setCountry('Nederland');
    onSaved();
  };

  return (
    <div style={{padding:16, border:'1px solid #eee', borderRadius:12}}>
      <h3>Adres toevoegen</h3>
      <input placeholder="Naam" value={name} onChange={e=>setName(e.target.value)} style={{display:'block', width:'100%', padding:8, margin:'6px 0'}} />
      <input placeholder="Straat + nr" value={street} onChange={e=>setStreet(e.target.value)} style={{display:'block', width:'100%', padding:8, margin:'6px 0'}} />
      <div style={{display:'flex', gap:8}}>
        <input placeholder="Postcode" value={postal} onChange={e=>setPostal(e.target.value)} style={{flex:1, padding:8}} />
        <input placeholder="Plaats" value={city} onChange={e=>setCity(e.target.value)} style={{flex:2, padding:8}} />
      </div>
      <input placeholder="Land" value={country} onChange={e=>setCountry(e.target.value)} style={{display:'block', width:'100%', padding:8, margin:'6px 0'}} />
      <button onClick={save}>Opslaan</button>
    </div>
  )
}
