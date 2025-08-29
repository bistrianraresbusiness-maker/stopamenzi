# Evită Amenzi MVP

O aplicație web pentru gestionarea documentelor vehiculelor și evitarea amenzilor prin notificări despre documente care expiră.

## 🚀 Caracteristici

- **Sistem de autentificare** - Înregistrare și conectare cu email + parolă
- **Gestionare vehicule** - Adăugare vehicule cu număr de înmatriculare și VIN
- **Gestionare documente** - Adăugare date de expirare pentru RCA, ITP, Rovinietă
- **Dashboard** - Vizualizare vehicule și status documente cu coduri de culoare
- **Sistem de notificări** - Verificare automată a documentelor care expiră (console logs pentru MVP)

## 🛠️ Tehnologii

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL cu Prisma ORM
- **Authentication**: NextAuth.js
- **Date handling**: date-fns

## 📋 Cerințe

- Node.js 18+ 
- PostgreSQL database
- npm sau yarn

## 🔧 Instalare

1. **Clonează repository-ul**
   ```bash
   git clone <repository-url>
   cd evit-amenzi-mvp
   ```

2. **Instalează dependențele**
   ```bash
   npm install
   ```

3. **Configurează variabilele de mediu**
   Creează un fișier `.env.local` în rădăcina proiectului:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/evit_amenzi_mvp"
   
   # NextAuth
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Configurează baza de date**
   ```bash
   # Generează Prisma client
   npm run db:generate
   
   # Creează tabelele în baza de date
   npm run db:push
   ```

5. **Pornește aplicația**
   ```bash
   npm run dev
   ```

Aplicația va fi disponibilă la `http://localhost:3000`

## 📊 Structura bazei de date

### Tabele

- **users** - Utilizatori (id, email, passwordHash, createdAt, updatedAt)
- **vehicles** - Vehicule (id, plateNumber, vin, userId, createdAt, updatedAt)
- **documents** - Documente (id, type, expiryDate, vehicleId, createdAt, updatedAt)

### Relații

- Un utilizator poate avea mai multe vehicule
- Un vehicul poate avea mai multe documente
- Documentele sunt de tip: RCA, ITP, ROVINIETA

## 🎯 Utilizare

1. **Înregistrare/Conectare**
   - Accesează `/auth/register` pentru a crea un cont nou
   - Accesează `/auth/login` pentru a te conecta

2. **Adăugare vehicule**
   - Din dashboard, apasă "Adaugă vehicul"
   - Completează numărul de înmatriculare (obligatoriu)
   - Opțional, adaugă VIN-ul

3. **Gestionare documente**
   - Din dashboard, apasă "Gestionare documente" pentru un vehicul
   - Adaugă documente (RCA, ITP, Rovinietă) cu data de expirare

4. **Vizualizare status**
   - Dashboard-ul arată statusul documentelor cu coduri de culoare:
     - 🟢 Verde: Valid (>30 zile)
     - 🟡 Galben: Expiră în 30 zile
     - 🔴 Roșu: Expiră în 15 zile sau a expirat

## 🔔 Sistem de notificări

Pentru MVP, sistemul de notificări funcționează prin console logs:

- Verifică documentele care expiră în următoarele 30 de zile
- Loghează în console pentru documentele care expiră în 15 zile sau mai puțin
- Simulează trimiterea de email-uri

Pentru a testa manual:
```bash
curl -X POST http://localhost:3000/api/reminders/check
```

## 🚀 Deployment

1. **Configurează baza de date de producție**
2. **Actualizează variabilele de mediu**
3. **Build și deploy**
   ```bash
   npm run build
   npm start
   ```

## 📝 Scripturi disponibile

- `npm run dev` - Pornește serverul de dezvoltare
- `npm run build` - Build pentru producție
- `npm run start` - Pornește serverul de producție
- `npm run lint` - Rulează ESLint
- `npm run db:generate` - Generează Prisma client
- `npm run db:push` - Sincronizează schema cu baza de date
- `npm run db:studio` - Deschide Prisma Studio

## 🔮 Funcționalități viitoare

- Notificări prin email
- Notificări prin SMS
- Upload documente
- Sistem de plăți
- Istoric documente
- Export date
- API public

## 📄 Licență

Acest proiect este pentru scop educațional și demonstrativ.
