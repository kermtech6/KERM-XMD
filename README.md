### 🔥❖ KERM XMD - WHATSAPP BOT NEW VERSION OF KERM MD V2 ❖🔥  
**`THE BEST WHATSAPP BOT BY KGTECH 🇨🇲`**

---

<p align="center">
  <img src="https://i.ibb.co/XZj5J5b1/Lord-Kerm.jpg" alt="Kerm XMD Logo" width="250"/>
</p>

---

<p align="center">
  <a href="#"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=FF4500&center=true&vCenter=true&width=450&lines=🔥+Welcome+to+KERM+XMD+🔥;🚀+The+most+powerful+WhatsApp+Bot!;💻+Developed+by+KGTECH+🇨🇲" alt="Typing SVG"></a>
</p>

---

<p align="center">
<a href="https://github.com/kermtech6/"><img title="Followers" src="https://img.shields.io/github/followers/kermtech6?color=blue&style=flat-square"></a>
<a href="https://github.com/kermtech6/KERM-XMD/stargazers"><img title="Stars" src="https://img.shields.io/github/stars/kermtech6/KERM-XMD?color=yellow&style=flat-square"></a>
<a href="https://github.com/kermtech6/KERM-XMD/network/members"><img title="Forks" src="https://img.shields.io/github/forks/kermtech6/KERM-XMD?color=green&style=flat-square"></a>
<a href="https://github.com/kermtech6/KERM-XMD/"><img title="Size" src="https://img.shields.io/github/repo-size/kermtech6/KERM-XMD?style=flat-square&color=red"></a>
<a href="https://github.com/kermtech6/KERM-XMD/graphs/commit-activity"><img src="https://img.shields.io/badge/Maintenance-YES-green.svg"></a>
</p>

---

<p align="center">
  <img src="https://profile-counter.glitch.me/KERM-XMD/count.svg" alt="View Counter" /><br>
  <strong>KERM XMD Users</strong>
</p>

---

<p align="center">
  <img src="https://media.giphy.com/media/3o7qE6Pnwep9LWrPtu/giphy.gif" width="400"/>
</p>
---

##  **FORK KERM-XMD**

[![FORK KERM-XMD](https://img.shields.io/badge/FORK%20-KERM%20XMD%20-white)](https://github.com/kermtech6/KERM-XMD/fork)
---

## 🔧 **QUICK SETUP - SESSION_ID** 🔧  
👉 **Don't have a SESSION_ID? Get it here by entering your phone number with country code (e.g., +237xxxxxx).**

**PAIR CODE**  
<a href='https://xmd-session-id-production-a04ae0fd.up.railway.app/pair' target="_blank"><img alt='DEPLOY' src='https://img.shields.io/badge/PAIR-CODE-h?color=navy&style=for-the-badge&logo=visualstudiocode'/></a></p>

**QR SCAN**  
<a href='https://xmd-session-id-production-a04ae0fd.up.railway.app/scan' target="_blank"><img alt='DEPLOY' src='https://img.shields.io/badge/SCAN-QR-h?color=navy&style=for-the-badge&logo=visualstudiocode'/></a></p>

---

## 🚀 **MAIN FEATURES**  
- 📥 **Fast downloads**: media (logos, photos, videos, stickers)  
- 🔍 **Instant search**: find accurate information online  
- 🔒 **Enhanced security**: spam protection  
- 🎮 **Interactive games**: enjoy games on WhatsApp  
- 🤖 **Auto-replies**: customizable bot responses  
- 💡 **Advanced automation**: simplify your WhatsApp tasks  

---

## 📂 **EASY DEPLOYMENT**

### ➤ **Deploy on Heroku**  
[![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://dashboard.heroku.com/new-app?template=https://github.com/kermtech6/KERM-XMD)

### ➤ **Deploy on Replit**  
[![Deploy on Replit](https://img.shields.io/badge/DEPLOY%20ON%20REPLIT-orange?style=for-the-badge&logo=replit)](https://repl.it/github/kermtech6/KERM-XMD)

### ➤ **DEPLOY ON KERM HOSTING**

1. Create Account. 

<a href='https://kermhosting.site/register?ref=KERM-RAYAN' target="_blank"><img alt='DEPLOY' src='https://img.shields.io/badge/CREATE-ACCOUNT-h?color=navy&style=for-the-badge&logo=visualstudiocode'/></a></p>

  2. Deploy Now. 

<a href='https://kermhosting.site/bot?open=e2e66f16-f082-4c91-93e1-ab74cd6920ed' target="_blank"><img alt='DEPLOY' src='https://img.shields.io/badge/DEPLOY-NOW-h?color=navy&style=for-the-badge&logo=visualstudiocode'/></a></p>



### ➤ **Deploy on Railway**
1. [railway.com](https://railway.com) → **New Project** → **Deploy from GitHub repo** → `kermtech6/KERM-XMD`
2. Open the service → **Variables** and set:
   - `SESSION_ID` (required) — get it from the session generator above
   - `OWNER_NUMBER` (required) — your number, international format without `+`
   - `SUDO` — optional, comma-separated numbers
   - `PREFIX` — optional, default `.`
   - `DATABASE_URL` — **required on Railway for a persistent session** (see below), or `MONGODB_URL` for bot data. Without persistence every redeploy restarts from the frozen `SESSION_ID` creds only and replies show "waiting for this message".
   - **Persistent session (pick one, required):**
     - **PostgreSQL (recommended):** project → **+ New → Database → PostgreSQL**, then bot service → **Variables → New Variable** → name `DATABASE_URL`, value `${{Postgres.DATABASE_URL}}` (reference variable; use your Postgres service name if different). The full auth state (creds + signal keys) is mirrored to the `kerm_auth` table. Expected logs: `[SESSION] db auth empty, will seed after connect` first boot, then `[SESSION] auth restored from database (...) persistent=true`.
     - **Volume:** bot service → **Settings → Volumes → Add Volume**, mount path `/data`. Expected log: `[SESSION] dir=/data/kerm-session persistent=true`.
     - Still "waiting" after that? The current signal state is incoherent: generate a **fresh SESSION_ID**, replace the variable, redeploy once. A new pairing (same number included) is detected and overrides the old DB/volume state. Old waiting messages never decrypt retroactively.
3. Do **not** set `PORT` manually, Railway provides it.
4. Wait for the deployment, check the logs, then test `.menu` on WhatsApp.

### ➤ **Deploy on Heroku**
Use the Heroku button above. `app.json` already declares the Node.js,
ffmpeg and webp buildpacks and a PostgreSQL addon
(`heroku-postgresql:essential-0`, paid) whose `DATABASE_URL` keeps the
WhatsApp session persistent across dyno restarts — without it, replies
go back to "waiting for this message" after every restart. Fill
`SESSION_ID`, `OWNER_NUMBER` and `SUDO` in the deploy form; do not set
`PORT`, Heroku provides it. One `web` dyno only.

### ➤ **Deploy on a VPS**
Full guide: [`Kerm_xmd/deploy-on-vps`](Kerm_xmd/deploy-on-vps)
(Ubuntu/Debian, Node.js 22, pm2). Set `SESSION_DIR` to a folder outside
the repo so the session survives restarts — no database needed.

### ➤ **Deploy on Pterodactyl panel**
Import [`pterodactyl/egg-kerm-xmd.json`](pterodactyl/egg-kerm-xmd.json)
in Admin → Nests → Import Egg, create a server from it (2 GB RAM /
2 GB disk recommended), then set `SESSION_ID`, `OWNER_NUMBER` and
`SUDO` in the Startup tab. The session is stored in
`/home/container/session` and survives restarts; the allocated port is
passed automatically. First start runs `npm install`, so it takes a
few minutes.

### ➤ **Other Deployment Methods**
- [Railway](https://railway.app/new)  
- [Koyeb](https://app.koyeb.com/auth/signin)  
- [Glitch](https://glitch.com/signup)  
- [Render](https://dashboard.render.com)  

---

## 🔥 **SUPPORT & ASSISTANCE**
**Need help? Contact us on WhatsApp:**  
[![WhatsApp](https://img.shields.io/badge/Whatsapp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/+237659535227?text=*Hi+Kerm!+I+need+help+with+KERM+XMD!*)

---

## 📢 **STAY CONNECTED**
Join our WhatsApp channel for updates:  
[![WhatsApp Channel](https://img.shields.io/badge/WhatsApp%20Channel-red?style=for-the-badge&logo=whatsapp)](https://whatsapp.com/channel/0029VbCgEqc0bIdmRMLots12)

Subscribe to our YouTube for tutorials:  
[![YouTube](https://img.shields.io/badge/YouTube-KGTECH-blue?style=for-the-badge&logo=youtube)](https://youtube.com/@KermHackTools-s9s)

---

## ⭐️ **THANK YOU FOR YOUR SUPPORT!**
Thank you for using **KERM XMD**!  
Don't forget to leave a **⭐️** on GitHub to support the project.  
**KGTECH — Innovation & technology at your fingertips!** 🇨🇲

---
