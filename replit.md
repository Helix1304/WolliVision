# wolli.ai - KI-Marketing Platform Clone

Ein pixelgenauer 1:1 Klon der KI-Marketingplattform wolli.ai mit vollständiger Authentifizierung und simulierten KI-Tools.

## Projekt-Übersicht

Diese Anwendung ist eine Full-Stack-Implementierung einer KI-Marketing-Plattform mit:
- **Öffentliche Landingpage** mit mintgrüner Hero-Sektion
- **Authentifizierung** über Replit Auth
- **Geschütztes Dashboard** mit 3-Spalten-Layout
- **5 KI-Tools** mit simulierter Funktionalität
- **PostgreSQL Datenbank** für Persistenz

## Design-Spezifikationen

### Farbpalette
- **Primary (#000033)**: Dunkelblau/Schwarz für Haupt-CTAs und Header
- **Secondary (#00CC99)**: Türkis/Grün für interaktive Elemente
- **Hero Mint (#E0FFE0)**: Helles Mintgrün für Landingpage Hero
- **Quick-Start Lavender (#E6E0FF)**: Helles Lavendel für Quick-Start Seite
- **Text**: Schwarz (#000000) und Grau (#333333)

### Typografie
- **Schriftart**: Inter (Google Fonts)
- **H1**: text-6xl, font-extrabold (800)
- **H2**: text-4xl, font-bold (700)
- **Body**: text-xl, font-normal (400)

## Architektur

### Frontend (React + Tailwind CSS)
```
client/src/
├── components/
│   ├── Header.tsx          # Globale Navigation
│   └── tools/              # KI-Tool Komponenten
│       ├── SocialMediaHero.tsx
│       ├── BlogGenerator.tsx
│       ├── EmailGenerator.tsx
│       ├── BrandManager.tsx
│       └── SiliconSampling.tsx
├── pages/
│   ├── Landing.tsx         # Öffentliche Landingpage
│   ├── QuickStart.tsx      # Quick-Start Guide
│   ├── Features.tsx        # Features-Übersicht
│   ├── Pricing.tsx         # Preisübersicht
│   └── Dashboard.tsx       # Geschütztes Dashboard (3-Spalten)
└── hooks/
    └── useAuth.ts          # Authentifizierungs-Hook
```

### Backend (Express + PostgreSQL)
```
server/
├── db.ts                   # Datenbankverbindung (Neon)
├── replitAuth.ts           # Replit Auth Setup
├── storage.ts              # DatabaseStorage Implementierung
└── routes.ts               # API-Endpunkte
```

### Datenbank-Schema
```typescript
tables:
- sessions        # Session-Speicher (Replit Auth)
- users          # Benutzer (id, email, firstName, lastName, profileImageUrl)
- brands         # Marken (id, userId, name, primaryColor, logoUrl)
- generatedContent # Generierter Content (id, userId, toolType, input, output)
```

## Kern-Features

### 1. Landingpage (/)
- Mintgrüne Hero-Sektion mit Hauptüberschrift
- 8 Feature-Karten mit Icons
- CTA-Buttons für Login und Bestellung
- Responsive Design

### 2. Dashboard (/app/dashboard)
**3-Spalten-Layout**:
- **Links** (w-16): Icon-Navigation mit Sidebar
- **Mitte** (w-80): Tool-Auswahl mit Kategorie-Tabs
- **Rechts** (flex-1): Arbeitsbereich für ausgewähltes Tool

**Kategorie-Tabs**:
- Kampagnen, Performance, E-Mail, Content, Social Media

### 3. KI-Tools (Simuliert)

#### Social Media Hero
- Eingabe: Thema, Plattform (Instagram/Facebook/LinkedIn), Tonfall
- Ausgabe: Simulierter Social Media Post mit Hashtags
- 2-Sekunden Lade-Animation

#### Blog Artikel Generator
- Eingabe: Keyword, Länge (Slider), SEO-Keywords (Tags)
- Ausgabe: Strukturierter Markdown-Artikel mit H2-Überschriften
- Export-Funktion

#### HTML E-Mail Generator
- Eingabe: E-Mail-Typ (Newsletter/Produkt-Launch/Reaktivierung), Produkt-URL
- Ausgabe: Responsive HTML-E-Mail-Code
- Copy-to-Clipboard Funktion

#### Marken & Produkte
- Eingabe: Markenname, Logo-Upload (Platzhalter), Primärfarbe (Color-Picker)
- Persistente Anzeige gespeicherter Marken
- Speichern in Datenbank

#### Silicon Sampling
- Eingabe: Marketing-Idee (Textarea)
- Ausgabe: 
  - Potenzial-Bewertung (Sehr hoch/Hoch/Mittel)
  - Zielgruppen-Resonanz (Prozent mit Progress-Bar)
  - Empfehlung (Actionable Advice)

### 4. Authentifizierung
- **Replit Auth** Integration (Google, GitHub, Email)
- Session-Management mit PostgreSQL
- Geschützte Routen (/app/dashboard)
- Automatic Redirect bei Unauthorized

## API-Endpunkte

### Auth
- `GET /api/auth/user` - Aktuellen Benutzer abrufen
- `GET /api/login` - Login-Flow starten
- `GET /api/logout` - Logout durchführen

### Brands
- `GET /api/brands` - Alle Marken des Benutzers
- `POST /api/brands` - Neue Marke erstellen

### Content
- `POST /api/generate` - Content generieren (toolType, input)
- `GET /api/content` - Alle generierten Inhalte des Benutzers

## Entwicklung

### Setup
```bash
npm install
npm run dev
```

### Datenbank-Migration
```bash
npm run db:push
```

### Umgebungsvariablen
- `DATABASE_URL` - PostgreSQL Connection String
- `SESSION_SECRET` - Session Encryption Key
- `REPLIT_DOMAINS` - Allowed Domains für Auth
- `REPL_ID` - Replit App ID

## Spezielle Features

### Focus-Effekte (Design-Anforderung)
- **E-Mail-Inputs**: `focus:ring-2 focus:ring-yellow-400` (Gelb)
- **Passwort-Inputs**: `focus:ring-2 focus:ring-purple-500` (Violett)

### Interaktionen
- Hover-Elevate für Cards und Buttons
- Active-Elevate-2 für CTAs
- 2-Sekunden Loading-Spinner bei Content-Generierung
- Smooth Transitions

## Technologie-Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Wouter
- **Backend**: Express, Node.js
- **Datenbank**: PostgreSQL (Neon)
- **Auth**: Replit Auth (OpenID Connect)
- **ORM**: Drizzle ORM
- **UI Components**: Shadcn UI (Radix UI)
- **Icons**: Lucide React
- **State Management**: TanStack Query

## Status

✅ Vollständig implementierte Features:
- Alle 5 öffentlichen Seiten
- Replit Auth Integration
- 3-Spalten-Dashboard
- Alle 5 KI-Tools mit Simulation
- Datenbank-Persistenz
- Responsive Design

## Architektur-Entscheidungen

1. **Simulated AI**: Tools generieren Content lokal statt echte AI-API-Calls
2. **Database Storage**: Alle generierten Inhalte werden persistent gespeichert
3. **Color System**: Custom Tailwind Colors für exakte Brand-Farben
4. **3-Column Layout**: Maximale Übersichtlichkeit im Dashboard
5. **Category Tabs**: Gruppierung der Tools für bessere UX

## Zukünftige Erweiterungen

- Integration echter AI-APIs (OpenAI)
- Bild-Generierung für Social Media Posts
- Echtzeit-Kollaboration
- Export-Funktionen (PDF, DOCX)
- Analytics Dashboard
- A/B-Testing Features
