# Aviidocs(Kali)

An interactive Linux & Kali Linux CLI study guide and defensive lab companion designed for students learning cybersecurity from scratch—covering **Category 00 (Linux Basics)** through all **13 Kali Linux domains** in both **English** and **Hinglish**.

## Why I Built This

Most beginners opening Kali Linux for the first time either get lost in dense `man` pages or jump straight into complex tools without understanding Linux terminal basics, flags, or safe lab scoping. **Aviidocs(Kali)** puts everything into one structured, dark-mode study hub with plain-language analogies, interactive simulated lab terminals, and a 3-level 30-day study roadmap.

## Key Features

- **Category 00 + 13 Official Kali Domains:** Starts with Linux terminal fundamentals (`ls`, `cp`, `cat`, `grep`, `chmod`, `find`, `ip`, `apt`) before progressing across Reconnaissance, Vulnerability Assessment, Wireless, Binary Analysis, Web Auditing, System Hardening, Privacy, Auth, Network Inspection, Tunneling, Stress Testing, Forensics, and Practice Labs.
- **6-Section Interactive Study Guides:** Every core utility includes a plain-language overview + everyday analogy, interactive command syntax breakdown, visual flag cards, an embedded **Simulated Lab Terminal** with 3 safe examples, common beginner mistakes, a quick flag reference table, and curated English/Hindi YouTube search links.
- **English & Hinglish Toggle:** Switch the entire interface and explanations between clean English and friendly, relatable Hinglish with one click.
- **3-Level 30-Day Study Roadmap:** Split into **Absolute Beginner (Days 1–10)**, **Little Knowledge (Days 11–20)**, and **Pro Track (Days 21–30)** with per-level progress tracking.
- **Global Instant Search (`Ctrl + K`):** Search across tools, CLI flags (`-sV`, `-u`, `chmod`), and categories instantly.
- **Offline-Friendly Local Progress:** Bookmarks, practiced tools, roadmap progress, and preferences persist locally via `localStorage`—no backend or login required.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server (runs on http://localhost:3000)
npm run dev

# 3. Type-check and build for production
npm run lint
npm run build
```

## Project Structure

```text
src/
├── components/       # Navigation, WelcomeBanner, CategoryView, ToolStudyGuide, SimulatedTerminal, Modals
├── data/             # Modular category datasets (cat0_linux.ts through cat13) + 30-day roadmap
├── hooks/            # localStorage progress, language, and UI preference persistence
└── types/            # Shared TypeScript interfaces
```

## Lab Safety & Ethics Charter

All commands, examples, and simulated outputs in this project use isolated documentation ranges (`192.0.2.0/24`, `198.51.100.5`, `lab.local`) and are intended strictly for authorized local home labs (such as VirtualBox/VMware Host-Only VMs, DVWA, and OWASP Juice Shop). Never scan or test systems without explicit written authorization.
