# ⚡ Workout Trainer & Fitness Tracker Web App

> Ein modernes, reaktionsschnelles und sicheres Fitness-Tracking-System mit Firebase Cloud-Synchronisation, 2FA-Sicherheit und mehrsprachiger Benutzeroberfläche (Deutsch & العربية).
> 
> **Live Demo:** [https://trainer-eff0e.web.app](https://trainer-eff0e.web.app) | [https://trainer-eff0e.firebaseapp.com](https://trainer-eff0e.firebaseapp.com)

---

## 🌟 Hauptfunktionen (Key Features)

- **🏋️‍♂️ 4-Tage-Split-Trainingsplan:** Speziell strukturierte Einheiten für Beine (*Legs*), Brust (*Chest*), Rücken (*Back*) und Arme/Griffkraft (*Arms*).
- **☁️ Automatische Echtzeit-Cloud-Synchronisation:** Nahtlose Speicherung von Gewichten, Sätzen, Notizen und individuellen Übungen in **Google Cloud Firestore**.
- **📱 Offline-First-Architektur:** Lokaler Speicher-Cache (`localStorage`) sorgt dafür, dass Trainingsdaten auch ohne Internetverbindung nie verloren gehen.
- **🔐 Direkte & sichere Authentifizierung:** Schneller, sicherer Login über Firebase Authentication ohne Reibungsverluste.
- **⏱️ Schwebender Pausen-Timer:** Anpassbare Pausenzeiten (30s, 60s, 90s, 180s) mit akustischem Signalton und Vibrationsalarm bei Ablauf.
- **🌐 100% Vollständige Zweisprachigkeit:** Nahtloser Wechsel zwischen **Deutsch** und **العربية** in Echtzeit mit nativer Unterstützung für Rechts-nach-Links-Schrift (RTL), vollständigen Übungsnamen, Muskelgruppen und Techniktipps.
- **🎨 Modernes Dark-Mode-Design:** Handgefertigtes, schnelles Vanilla-CSS, optimiert für Touchscreens und Mobilgeräte.

---

## 🛠️ Technologie-Stack

| Ebene | Technologien |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite 8, JavaScript (ES6+ / JSX) |
| **Styling & Design** | Vanilla Modern CSS (Responsive, Dark Theme, RTL/LTR) |
| **Authentifizierung** | Firebase Authentication (Identity Platform) + Custom Email 2FA |
| **Cloud-Datenbank** | Google Cloud Firestore (Realtime Document Store) |
| **Hosting & CDN** | Firebase Hosting (Weltweites CDN, SSL/HTTPS) |
| **Kryptografie & Sicherheit** | Web Crypto API, Content Security Policy (CSP), HTTP Security Headers |

---

## 🚀 Schnellstart (Lokale Entwicklung)

### Voraussetzungen
- [Node.js](https://nodejs.org/) (Version 18 oder neuer)
- [Git](https://git-scm.com/)

### 1. Repository klonen
```bash
git clone https://github.com/Faisal6879/Trainer.git
cd Trainer
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Entwicklungsserver starten
```bash
npm run dev
```
Die Anwendung öffnet sich standardmäßig unter `http://localhost:5173/`.

---

## 📦 Befehle (Scripts)

| Befehl | Beschreibung |
| :--- | :--- |
| `npm run dev` | Startet den lokalen Vite-Entwicklungsserver mit Hot Module Replacement (HMR). |
| `npm run build` | Kompiliert und minifiziert den optimierten Produktions-Build in den Ordner `dist/`. |
| `npm run preview` | Startet einen lokalen Server zur Vorschau des Produktions-Builds. |
| `npm run lint` | Führt die ultraschnelle Code-Analyse mit Oxlint durch. |

---

## 🌐 Deployment (Firebase Hosting)

Um eine neue Version auf Firebase Hosting bereitzustellen:

1. **Produktions-Build erstellen:**
   ```bash
   npm run build
   ```

2. **Auf Firebase veröffentlichen:**
   ```bash
   firebase deploy --only hosting
   ```

3. **Firestore-Sicherheitsregeln aktualisieren (optional):**
   ```bash
   firebase deploy --only firestore:rules
   ```

---

## 📁 Projektstruktur

```
Trainer/
├── dist/                    # Kompilierter Produktions-Build
├── public/                  # Statische Assets, PWA Icons & Grafiken
├── src/
│   ├── assets/              # Lokale Bilder & SVGs
│   ├── components/          # Wiederverwendbare React-Komponenten (Header, Timer, Modals)
│   ├── data/                # Standard-Trainingsplan & Übersetzungen (DE/AR)
│   ├── firebase/            # Firebase SDK Konfiguration, Auth & Firestore-Services
│   ├── utils/               # Hilfsfunktionen (Audio, 2FA-Generierung)
│   ├── views/               # Hauptansichten (Home, Workout, Routine, Library, Auth)
│   ├── App.jsx              # Hauptanwendungskomponente & State-Verwaltung
│   ├── index.css            # Globales Design-System & Responsive Utilities
│   └── main.jsx             # React DOM Einstiegspunkt
├── .firebaserc              # Firebase Projektverknüpfung (trainer-eff0e)
├── firebase.json            # Firebase Hosting & Routing Konfiguration
├── firestore.rules          # Zero-Trust Firestore Sicherheitsregeln
├── package.json             # Projektkonfiguration & Abhängigkeiten
└── vite.config.js           # Vite Server & API-Middleware Konfiguration
```

---

## 📄 Lizenz & Autor

- **Entwickelt für:** Personal Training & Fitness Tracking
- **Repository:** [https://github.com/Faisal6879/Trainer](https://github.com/Faisal6879/Trainer)
