
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

type Address = {
  id: number;
  lines: string;
};

export default function AddressList() {
  const [items, setItems] = useState<Address[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [format, setFormat] = useState<'20x14.5' | '15.5x15.5'>('20x14.5');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase.from('addresses').select('id, lines').eq('user_id', user.id).order('id', { ascending: false });
    setItems(data || []);
  };

  useEffect(() => { load(); }, []);

  const toggle = (id:number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  };

  const del = async (id:number) => {
    await supabase.from('addresses').delete().eq('id', id);
    await load();
  };

  const generate = async () => {
    setLoading(true);
    const selected = items.filter(i => selectedIds.includes(i.id));
    const addresses = (selected.length ? selected : items).map(i => i.lines);
    const res = await fetch('/api/generate-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ addresses, format })
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'envelopes.pdf';
    a.click();
    URL.revokeObjectURL(url);
    setLoading(false);
  };

  return (
    <div style={{marginTop:16}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <label>Formaat:</label>
          <select value={format} onChange={e=>setFormat(e.target.value as any)}>
            <option value="20x14.5">20 × 14,5 cm</option>
            <option value="15.5x15.5">15,5 × 15,5 cm</option>
          </select>
        </div>
        <button onClick={generate} disabled={loading}>{loading ? 'Bezig...' : 'PDF genereren (geselecteerd of alles)'}</button>
      </div>
      <ul style={{listStyle:'none', padding:0, margin:0}}>
        {items.map(item => (
          <li key={item.id} style={{display:'flex', gap:12, alignItems:'center', border:'1px solid #eee', borderRadius:8, padding:12, marginBottom:8}}>
            <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={()=>toggle(item.id)} />
            <pre style={{margin:0, whiteSpace:'pre-wrap', flex:1}}>{item.lines}</pre>
            <button onClick={()=>del(item.id)}>Verwijderen</button>
          </li>
        ))}
        {items.length === 0 && <p>Nog geen adressen. Voeg er eerst een toe.</p>}
      </ul>
    </div>
  );
}
