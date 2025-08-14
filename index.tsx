
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import LoginForm from '../components/LoginForm';
import AddressForm from '../components/AddressForm';
import AddressList from '../components/AddressList';

export default function Home() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!session) return <LoginForm onLogin={()=>{}} />

  const signOut = async () => {
    await supabase.auth.signOut();
  }

  return (
    <div style={{maxWidth:900, margin:'2rem auto', padding:16}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Envelop Adresprinter</h1>
        <button onClick={signOut}>Uitloggen</button>
      </div>
      <p>Bewaar adressen en genereer een PDF met gecentreerde adressen voor het afdrukken van enveloppen.</p>
      <AddressForm onSaved={()=>{}} />
      <AddressList />
    </div>
  );
}
