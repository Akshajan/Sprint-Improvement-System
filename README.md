# 🏃 Sprint Improvement System

A modern, full-stack web application that generates **personalized Kerala-style diet plans**, **sprint training programs**, and **stretching routines** based on your fitness metrics and goals.

🌐 **Live App**: [http://43.205.194.55](http://43.205.194.55)

---

## ✨ Features

- **User Authentication** — Secure login/registration with JWT sessions and bcrypt password hashing
- **Multi-Step Assessment** — Input your age, weight, height, running stats, diet habits, current workout, and 100m sprint goals
- **Kerala Diet Plans** — Personalized weekly meal plans featuring traditional Kerala cuisine (Puttu, Idiyappam, Appam, Fish Curry, etc.)
- **Sprint Training Programs** — Beginner and Intermediate 100m sprint plans with structured weekly schedules
- **Stretching Routines** — Dynamic warm-up and static cool-down exercise plans
- **Lifestyle Score** — Rates your current fitness habits on a scale of 0–100 and advises you to keep your routine if it's already great
- **Impossible Speed Guardrails** — Warns if your goal time is faster than the world record (9.58s by Usain Bolt)
- **Progress History** — Track all your past assessments from the dashboard

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| **Backend** | Next.js Server Actions |
| **Database** | SQLite via Prisma ORM |
| **Auth** | JWT (jose) + bcrypt password hashing |
| **Hosting** | AWS EC2 (Ubuntu) + Nginx + PM2 |

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js 20+
- npm

### Setup

```bash
# Clone the repository
git clone https://github.com/Akshajan/Sprint-Improvement-System.git
cd Sprint-Improvement-System

# Install dependencies
npm install

# Setup environment variables
echo 'DATABASE_URL="file:./dev.db"' > .env
echo 'SESSION_SECRET="your-secret-key"' >> .env

# Generate Prisma client & create database
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
Sprint-Improvement-System/
├── prisma/
│   ├── schema.prisma          # Database schema (User, ProgressEntry)
│   └── dev.db                 # SQLite database file
├── src/
│   ├── actions/
│   │   ├── auth.ts            # Login/Register server actions
│   │   └── progress.ts        # Save/fetch assessment data
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── login/page.tsx     # Authentication page
│   │   ├── dashboard/page.tsx # User dashboard with history
│   │   ├── assessment/page.tsx# Multi-step input form
│   │   └── results/[id]/page.tsx # Generated plans display
│   └── lib/
│       ├── prisma.ts          # Prisma client singleton
│       ├── session.ts         # JWT session management
│       └── recommendationEngine.ts # Diet, workout & stretching logic
├── package.json
└── README.md
```

---

## 📸 Screenshots

| Landing Page | Assessment Form | Results Page |
|:---:|:---:|:---:|
| Modern hero section | Multi-step input form | Diet + Workout + Stretching |

---

## 👨‍💻 Author

**Akshajan.K**

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
