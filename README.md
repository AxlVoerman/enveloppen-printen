
# Envelop Adresprinter (gratis webversie)

Een minimale, gratis te hosten Next.js-app met Supabase-auth en PDF-generatie via een serverless API.

## Deploy (snelste route)
1. Maak een nieuw project op **Vercel** en importeer deze map.
2. Maak een **Supabase** project (free tier).
3. Zet in Vercel bij **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = jouw Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = jouw Supabase anon key
4. Maak in Supabase de tabel met onderstaand SQL.
5. Deployen maar. Inloggen/registreren werkt direct; adressen worden per gebruiker opgeslagen.

## Database schema (Supabase)
```sql
create table if not exists public.addresses (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text,
  street text,
  postal text,
  city text,
  country text,
  lines text not null,
  created_at timestamp with time zone default now()
);
create index if not exists idx_addresses_user on public.addresses(user_id);
```

## Lokaal draaien
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Gebruik
- Log in of registreer een account.
- Voeg adressen toe via het formulier.
- Selecteer één of meerdere adressen (of laat alles leeg om alle adressen te pakken).
- Kies formaat: 20×14,5 cm of 15,5×15,5 cm.
- Klik **PDF genereren** → download start automatisch.
```

## Aanpassen
- Lettertypegrootte pas je aan in `pages/api/generate-pdf.ts` (variabele `fontSize`).
- Wil je een afzender/return-adres linksboven? Voeg in dezelfde API-route extra `drawText`-calls toe met vaste coördinaten.
- Batch-layout per vel kan ook; nu is het één envelop per pagina (aanbevolen).
