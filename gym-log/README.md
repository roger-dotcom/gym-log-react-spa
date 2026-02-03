# Examination B – Gym Log (React SPA)

## Beskrivning
Gym Log är en enkel React-baserad Single Page Application (SPA) där användaren kan se träningsövningar och lägga till egna övningar. Appen är byggd med React och Vite och använder React Router för navigation mellan olika sidor utan att sidan laddas om.

Appen använder Reacts grundläggande hooks för state och datahämtning.

## Starta projektet
För att starta projektet lokalt:

1. Installera beroenden:
   npm install

2. Starta utvecklingsservern:
   npm run dev

3. Öppna webbläsaren och gå till:
   http://localhost:5173

## G - Uppfyllda krav;
- Appen är en Single Page Application
- React Router används för client-side routing
- Fyra routes finns implementerade:
  - `/` (Home)
  - `/add` (Lägg till övning)
  - `/about` (Om appen)
  - `*` (NotFound för ogiltiga URL:er)
- Navigation sker via NavLink
- Appen är uppdelad i flera komponenter
- WorkoutCard tar emot data via props
- useState används för formulär och listor
- Användaren kan lägga till nya övningar
- Data hämtas från ett externt API med fetch
- useEffect används för datahämtning
- Loading state och enkel felhantering visas

## VG – Tekniska val och reflektion:
Jag valde att dela upp projektet i mapparna pages och components för att hålla ordning i koden. I pages ligger sidorna som används i routing, till exempel Home, Add och About. I components ligger mindre delar som kan återanvändas, som WorkoutCard och Nav. Det gör projektet lättare att läsa och enklare att bygga vidare på.

Jag använder React Router för att göra appen till en Single Page Application. Det betyder att sidan inte laddas om när man klickar runt, utan bara innehållet ändras. Det gör appen snabbare och ger en bättre känsla för användaren.

Komponenterna är uppdelade så att varje del har ett tydligt ansvar. WorkoutCard används både när data hämtas från API:t på startsidan och när användaren lägger till egna övningar. Data skickas till komponenten med props, vilket gör att samma komponent kan användas på flera ställen.

State hanteras med useState för formulär, listor och felmeddelanden. För att hämta data används useEffect tillsammans med fetch. Jag valde API:t JSONPlaceholder eftersom det är enkelt att använda, gratis och passar bra för att öva på datahämtning utan egen backend.

  


