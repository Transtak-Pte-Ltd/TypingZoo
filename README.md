# 🐾 Typing Zoo

**Free Typing Tutor for Kids (Ages 5–8)**

Learn to type in English & Myanmar through fun lessons and games.
Designed & developed by [Transtak Pte Ltd](https://transtak.com.sg) — 100% free, forever.

---

## ✨ Features

- **Multiple Profiles** — Each child gets their own profile with a custom name and avatar
- **English (QWERTY)** — 14 progressive lessons from home row to full keyboard
- **Myanmar3 Keyboard** — 7 lessons supporting Myanmar Unicode input via system IME
- **On-Screen Keyboard** — Colour-coded key highlights with finger guides
- **Word Match Game** — 60-second speed challenge; pick the right word from multiple choices
- **Word Zapper** — Shoot falling monsters by typing the correct word before they reach the ground
- **Stars & Progress** — Earn up to 3 stars per lesson; track WPM and accuracy
- **No account required** — All data stored locally in the browser; nothing is sent to any server

---

## 🎮 Screens

| Screen | Path | Description |
|---|---|---|
| Profiles | `/` | Create or select a player profile |
| Home | `/home` | Choose a keyboard layout, pick lessons, or play games |
| Lesson | `/lesson/:id` | Guided typing lesson with live key highlights |
| Word Match | `/game` | 60-second multiple-choice word game |
| Word Zapper | `/game/shooter` | Type falling monster words before they hit the ground |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Install & run

```bash
# Clone the repository
git clone https://github.com/your-org/typing-zoo.git
cd typing-zoo

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Type-check and build for production (output in `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint (zero warnings policy) |
| `npm test` | Run all unit tests with Vitest |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 (functional components + hooks) |
| Language | TypeScript 5 (strict mode) |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| Animations | canvas-confetti + custom Tailwind keyframes |
| Storage | Browser localStorage (no backend) |
| Testing | Vitest + Testing Library |

---

## 📁 Project Structure

```
src/
  app/          # Router shell (App.tsx) and React Contexts
  components/   # Shared UI components (Keyboard, TypingArea, Mascot, …)
  features/
    lesson/     # Home screen + Lesson screen
    game/       # Word Match + Word Zapper games
    profile/    # Profile creation & selection screen
  hooks/        # Custom hooks (useLesson, useScoring, useKeyboard, useProfile)
  lib/
    keyboards/  # EN QWERTY and Myanmar3 layout data
    lessons/    # Lesson definitions for both layouts
    storage/    # localStorage CRUD helpers
  types/        # Shared TypeScript types
  test/         # Unit tests
public/         # Static assets (favicon, sounds)
```

---

## ⌨️ Keyboard Layouts

### English QWERTY
Standard US keyboard layout. Lessons progress from the home row outward:
Home Row → Upper Row → Lower Row → Numbers → Punctuation → Full words & sentences

### Myanmar3
Myanmar Unicode input using the Myanmar3 keyboard standard. Characters are captured via the system IME (`oninput` / `compositionend` events). Requires a Myanmar3-compatible input method installed on the OS.

**Recommended IME:** [Myanmar3](https://www.myanmar3.net/) or any Myanmar Unicode-compatible input method.

---

## 🌐 Deployment

### Vercel (recommended for static hosting)
```bash
npm run build
# Deploy the dist/ folder via Vercel CLI or connect your Git repo on vercel.com
```

### Netlify
```bash
npm run build
# Drag-and-drop the dist/ folder to app.netlify.com, or connect your Git repo
```

No server configuration is needed. Set the publish directory to `dist/`.

---

## 🐳 Docker & Portainer

Three files are included for Docker deployment:

| File | Purpose |
|---|---|
| `Dockerfile` | Multi-stage build — Node 20 builds, nginx 1.27 serves |
| `nginx.conf` | SPA-aware routing + gzip + security headers |
| `docker-compose.yml` | Portainer-ready stack definition |

### Option A — Portainer Stacks (recommended)

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. In Portainer, go to **Stacks → Add stack**
3. Choose **Repository** and enter your repo URL
4. Set the compose file path to `docker-compose.yml`
5. Click **Deploy the stack**

Portainer will clone the repo, build the image, and start the container. The app will be available on port `5173` (change in `docker-compose.yml` if needed).

### Option B — Build & push image manually, then deploy in Portainer

```bash
# Build the image
docker build -t typing-zoo:latest .

# (Optional) Push to a registry
docker tag typing-zoo:latest ghcr.io/your-org/typing-zoo:latest
docker push ghcr.io/your-org/typing-zoo:latest
```

Then in Portainer:
1. Go to **Stacks → Add stack**
2. Use the **Web editor** tab and paste the contents of `docker-compose.yml`
3. Update the `image:` line to your registry image if you pushed one
4. Click **Deploy the stack**

### Option C — Local Docker (no Portainer)

```bash
docker compose up -d --build
```

App runs at [http://localhost:5173](http://localhost:5173).

### Changing the port

Edit `docker-compose.yml` and change the left-hand side of the port mapping:

```yaml
ports:
  - "5173:80"   # host port 5173 → container port 80
```

### Reverse proxy (Nginx Proxy Manager / Traefik)

Point your reverse proxy to port `5173` (or whichever host port you chose). No additional configuration inside the container is needed — the app is a static site with no backend.

---

## 🔒 Privacy

- No user data is collected, transmitted, or stored outside the local browser.
- All progress is saved in `localStorage` under the keys `tt_profiles` and `tt_active_profile`.
- Clearing browser data will reset all profiles and progress.
- This app does not use cookies, analytics, or any third-party tracking.

---

## 📄 License

© 2024 Transtak Pte Ltd. All rights reserved.
