# 🚀 Quick Start Guide - Evită Amenzi MVP

## 📋 Cerințe preliminare

1. **Node.js 18+** - [Download aici](https://nodejs.org/)
2. **PostgreSQL** - [Download aici](https://www.postgresql.org/download/)
3. **Git** (opțional) - [Download aici](https://git-scm.com/)

## ⚡ Setup rapid (Windows)

### 1. Instalează Node.js
```bash
# Opțiunea 1: Download manual
# Mergi la https://nodejs.org/ și descarcă versiunea LTS

# Opțiunea 2: Cu winget
winget install OpenJS.NodeJS

# Opțiunea 3: Cu Chocolatey
choco install nodejs
```

### 2. Verifică instalarea
```bash
node --version
npm --version
```

### 3. Instalează dependențele
```bash
npm install
```

### 4. Configurează baza de date
Creează un fișier `.env.local` în rădăcina proiectului:

```env
# Database - înlocuiește cu credențialele tale
DATABASE_URL="postgresql://username:password@localhost:5432/evit_amenzi_mvp"

# NextAuth - generează un secret nou
NEXTAUTH_SECRET="your-super-secret-key-here-make-it-long-and-random"
NEXTAUTH_URL="http://localhost:3000"
```

### 5. Creează baza de date
```bash
# Generează Prisma client
npm run db:generate

# Creează tabelele în baza de date
npm run db:push
```

### 6. Pornește aplicația
```bash
npm run dev
```

Aplicația va fi disponibilă la: **http://localhost:3000**

## 🎯 Prima utilizare

1. **Creează cont** - Mergi la `/auth/register`
2. **Conectează-te** - Folosește credențialele create
3. **Adaugă vehicul** - Din dashboard, apasă "Adaugă vehicul"
4. **Adaugă documente** - Pentru fiecare vehicul, adaugă RCA, ITP, Rovinietă

## 🔧 Scripturi utile

```bash
# Dezvoltare
npm run dev

# Build pentru producție
npm run build

# Pornește producția
npm start

# Verifică codul
npm run lint

# Deschide Prisma Studio (vizualizare DB)
npm run db:studio
```

## 🐛 Rezolvarea problemelor

### Node.js nu este recunoscut
- Repornește terminalul după instalare
- Verifică PATH-ul în variabilele de mediu

### Eroare la conectarea la baza de date
- Verifică că PostgreSQL rulează
- Verifică credențialele din `.env.local`
- Asigură-te că baza de date există

### Eroare la npm install
- Șterge `node_modules` și `package-lock.json`
- Rulează `npm install` din nou

## 📱 Funcționalități

- ✅ **Autentificare** - Înregistrare și conectare
- ✅ **Vehicule** - Adăugare și gestionare
- ✅ **Documente** - RCA, ITP, Rovinietă
- ✅ **Dashboard** - Vizualizare status cu coduri de culoare
- ✅ **Notificări** - Console logs pentru documente expirate

## 🎨 Interfață

- **Responsive design** - Funcționează pe desktop și mobile
- **Tema modernă** - Gradiente și umbre elegante
- **Coduri de culoare** - Verde (valid), Galben (30 zile), Roșu (15 zile)
- **Animații** - Tranziții smooth și loading states

## 🔮 Următorii pași

1. **Notificări email** - Integrare cu servicii de email
2. **SMS** - Notificări prin SMS
3. **Upload documente** - Încărcare fișiere
4. **Plăți** - Integrare cu gateway-uri de plată
5. **API public** - Endpoint-uri pentru aplicații mobile

---

**Succes! 🎉** Aplicația ta Evită Amenzi MVP este gata de utilizare!
