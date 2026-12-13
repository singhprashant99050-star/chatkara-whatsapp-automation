---
title: CHATKARA WhatsApp Automation
emoji: 🍽️
colorFrom: orange
colorTo: red
sdk: docker
app_port: 3000
pinned: false
---

# CHATKARA — 100% Free WhatsApp Automation

Zero-cost WhatsApp automation for **CHATKARA**, connected directly to your restaurant menu (`menu-data.js`).

## Features Included
1. **Automatic Customer Capture**
   - Saves any customer who messages your WhatsApp number, checks in via the Table QR page (`/checkin`), or is logged via the Dashboard / `POST /api/visits` webhook.
2. **Automatic Google Review Notification**
   - Schedules and sends a personalized Google Review link after each logged visit (default 30 minutes, configurable).
3. **Human-Like AI Chatbot**
   - Defaults to friendly English and automatically replies in Hindi when a customer writes in Hindi. Uses **Google Gemini Free Tier** or **Groq Free Tier** (plus a built-in local menu-search fallback if no API key is set yet).
4. **Automatic Offers Broadcast**
   - Create an offer in the dashboard and broadcast it to all saved customers using a rate-limited queue.
5. **Month-End Comeback Reminder**
   - Automatically checks on the last day of every month at 11:00 AM and reminds customers who did not visit that month.

## Quick Start (Local)
```powershell
npm install
copy .env.example .env
npm start
```
Open `http://localhost:3000` in your browser and scan the WhatsApp QR code (or use the 8-digit pairing code).
