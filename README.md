# RoboticsCafe

A TikTok-style micro-learning app for Introduction to Robotics (EMS516U) at QMUL.

---

**Dear Kaspar,**

This guide will help you get this robotics learning app running on your computer. I've included step-by-step instructions for Windows, macOS, and Linux. Don't worry if you're not familiar with web development - I've explained everything from the basics!

Best,
Angadh Nanjangud

---

## Table of Contents
1. [What is This App?](#what-is-this-app)
2. [Prerequisites: Installing Node.js](#prerequisites-installing-nodejs)
3. [What is npm?](#what-is-npm-a-quick-explanation)
4. [Running the App Locally](#running-the-app-locally)
5. [Understanding Localhost (Important!)](#understanding-localhost-important)
6. [Stopping the App](#stopping-the-app)
7. [Deploying to the Cloud (Optional)](#deploying-to-the-cloud-optional)
8. [Troubleshooting](#troubleshooting)

---

## What is This App?

RoboticsCafe is an educational micro-learning platform that teaches robotics concepts through:
- Swipeable, mobile-first vertical feed (like TikTok/Instagram Reels)
- Interactive robot arm simulations
- Multiple choice and calculation quizzes
- Progress tracking (stored locally in your browser)
- 11 modules covering robotics fundamentals

**Tech Stack:** SvelteKit, TailwindCSS, KaTeX (for math), TypeScript

---

## Prerequisites: Installing Node.js

Before running the app, you need **Node.js** installed on your computer. Node.js includes **npm** (Node Package Manager), which we'll use to install dependencies and run the app.

### Windows

**Option 1: Download Installer (Easiest)**
1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** (Long Term Support) version
3. Run the installer and follow the prompts (accept all defaults)
4. Restart your computer

**Option 2: Using winget (Windows Package Manager)**
```powershell
winget install OpenJS.NodeJS.LTS
```

**Verify Installation:**
Open Command Prompt or PowerShell and run:
```powershell
node --version
npm --version
```
You should see version numbers (e.g., `v20.10.0` and `10.2.0`)

---

### macOS

**Option 1: Using Homebrew (Recommended)**

If you have Homebrew installed:
```bash
brew install node
```

If you don't have Homebrew, first install it:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
Then run `brew install node`

**Option 2: Download Installer**
1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** version for macOS
3. Run the `.pkg` installer

**Verify Installation:**
Open Terminal and run:
```bash
node --version
npm --version
```

---

### Linux (Ubuntu/Debian)

**Using NodeSource Repository (Recommended for latest LTS):**
```bash
# Download and run the NodeSource setup script
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -

# Install Node.js
sudo apt-get install -y nodejs
```

**Verify Installation:**
```bash
node --version
npm --version
```

---

## What is npm? A Quick Explanation

**npm** stands for **Node Package Manager**. Think of it like an "app store" for code libraries.

- **`package.json`** - A file that lists all the libraries (dependencies) this project needs
- **`node_modules/`** - A folder where npm downloads and stores those libraries
- **`npm install`** - Downloads all required libraries listed in package.json
- **`npm run dev`** - Starts the development server
- **`npm run build`** - Creates a production-ready version of the app

When you run `npm install`, npm reads `package.json` and downloads everything needed into the `node_modules` folder. You only need to do this once (or when dependencies change).

---

## Running the App Locally

### Step 1: Open Terminal/Command Prompt

- **Windows**: Search for "Command Prompt" or "PowerShell" in the Start menu
- **macOS**: Open Terminal (Applications > Utilities > Terminal, or search "Terminal")
- **Linux**: Open your terminal application

### Step 2: Navigate to the Project Folder

Use the `cd` command to navigate to where you saved this project:
```bash
cd /path/to/roboticsCafe
```

For example:
- Windows: `cd C:\Users\Kaspar\Documents\roboticsCafe`
- macOS/Linux: `cd ~/Documents/roboticsCafe`

### Step 3: Install Dependencies (First Time Only)

```bash
npm install
```

This will take a minute or two. You'll see lots of text scrolling - that's normal!

### Step 4: Start the Development Server

```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Open in Browser

Open your web browser and go to:
```
http://localhost:5173
```

The app should now be running!

---

## Understanding Localhost (Important!)

### This is NOT on the internet!

When you run `npm run dev`, the app runs **only on your computer**. Here's what that means:

| Aspect | Localhost | Cloud/Internet |
|--------|-----------|----------------|
| **Who can see it?** | Only YOU on this computer | Anyone with the URL |
| **URL looks like** | `http://localhost:5173` | `https://myapp.vercel.app` |
| **Requires internet?** | No (works offline) | Yes |
| **Data stored** | On your computer only | On remote servers |

### What is `localhost:5173`?

- **`localhost`** = Your own computer (literally "local host")
- **`5173`** = A "port number" (like a door number on a building)
- Together, `localhost:5173` means "connect to door 5173 on my own computer"

### Why does this matter?

1. **Privacy**: Your work is completely private - no one else can see it
2. **No hosting costs**: You're not paying for cloud servers
3. **Offline capable**: Works without internet (after initial setup)
4. **Safe for testing**: Experiment freely without affecting anything public

### Can others see my localhost?

**No!** When you type `localhost:5173` in your browser, only your computer responds. If someone else types that same URL on their computer, they would see their own localhost (or nothing at all).

---

## Stopping the App

To stop the development server:

1. Go to the terminal window where it's running
2. Press **Ctrl + C** (on all operating systems)
3. The server will stop

After stopping, `http://localhost:5173` will no longer work until you run `npm run dev` again.

---

## Deploying to the Cloud (Optional)

If you want the app accessible on the internet (so others can use it), you can deploy it to a cloud platform. Here are the easiest options:

### Option 1: Vercel (Recommended - Free)

Vercel is made by the creators of similar frameworks and works seamlessly.

1. **Create a Vercel account**: Go to [https://vercel.com](https://vercel.com) and sign up with your GitHub account

2. **Push your code to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Import to Vercel**:
   - Click "New Project" on Vercel dashboard
   - Select your GitHub repository
   - Vercel auto-detects SvelteKit settings
   - Click "Deploy"

4. **Done!** You'll get a URL like `https://your-app.vercel.app`

**Auto-deploy**: Every time you push changes to GitHub, Vercel automatically rebuilds and deploys!

---

### Option 2: Netlify (Also Free)

1. **Create account**: Go to [https://netlify.com](https://netlify.com)

2. **Connect to GitHub**: Link your GitHub account

3. **Import repository**:
   - Click "New site from Git"
   - Select your repository
   - Build command: `npm run build`
   - Publish directory: `build`

4. **Deploy**: Click "Deploy site"

You'll get a URL like `https://random-name.netlify.app`

---

### Option 3: GitHub Pages (Free, More Setup)

GitHub Pages can host static sites for free.

1. **Install the GitHub Pages adapter**:
   ```bash
   npm install -D @sveltejs/adapter-static gh-pages
   ```

2. **Update `svelte.config.js`**: Change the adapter configuration

3. **Add deploy script** to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && npx gh-pages -d build"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

Your site will be at `https://YOUR_USERNAME.github.io/REPO_NAME`

---

## Troubleshooting

### "command not found: npm" or "npm is not recognized"

Node.js isn't installed properly. Try:
- Restart your terminal/computer after installing Node.js
- Reinstall Node.js from [nodejs.org](https://nodejs.org)

### "Port 5173 is already in use"

Another application is using that port. Either:
- Close the other application
- Or run on a different port: `npm run dev -- --port 3000`

### "EACCES: permission denied" (macOS/Linux)

Don't use `sudo npm install`! Instead, fix npm permissions:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### "Module not found" errors

Try deleting `node_modules` and reinstalling:
```bash
rm -rf node_modules
npm install
```

On Windows:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

### App shows blank page

- Check the terminal for error messages
- Make sure you're visiting `http://localhost:5173` (not `https://`)
- Try a different browser

### Changes not appearing

- Hard refresh: **Ctrl+Shift+R** (Windows/Linux) or **Cmd+Shift+R** (macOS)
- Or try stopping and restarting the dev server

---

## Quick Reference

| Command | What it does |
|---------|--------------|
| `npm install` | Install all dependencies (first time) |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `Ctrl + C` | Stop the server |

---

## Need Help?

If you run into issues, feel free to reach out to me (Angadh) and I'll help you troubleshoot!

---

## License

Educational use - QMUL EMS516U
