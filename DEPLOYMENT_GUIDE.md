# 🚀 Deployment Guide - Truth or Trap Frontend

## ✅ Files Ready for Deployment

### 1. Environment Variables
- `.env.production` - Production environment (UPDATE RAILWAY URL!)
- `.env.local` - Local development (already configured)

### 2. Configuration
- `vercel.json` - Vercel deployment config
- `next.config.ts` - Next.js config (already optimized)
- `package.json` - Dependencies (all fixed)

---

## 📋 Deployment Steps

### Step 1: Update Railway URL

**CRITICAL**: Edit `.env.production` and replace:
```
YOUR-RAILWAY-URL.railway.app
```
With your actual Railway URL from Railway Dashboard.

---

### Step 2: Test Build Locally (Optional but Recommended)

```bash
cd frontend-pemweb
npm run build
```

If build succeeds, you're ready to deploy!

---

### Step 3: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import from GitHub (connect your repo)
4. Configure:
   - Framework: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

5. **Add Environment Variables**:
   ```
   NEXT_PUBLIC_API_URL = https://YOUR-RAILWAY-URL.railway.app/api
   NEXT_PUBLIC_SOCKET_URL = https://YOUR-RAILWAY-URL.railway.app
   ```

6. Click "Deploy"

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Add environment variables
vercel env add NEXT_PUBLIC_API_URL production
# Paste: https://YOUR-RAILWAY-URL.railway.app/api

vercel env add NEXT_PUBLIC_SOCKET_URL production
# Paste: https://YOUR-RAILWAY-URL.railway.app

# Deploy to production
vercel --prod
```

---

### Step 4: Update Backend CORS

After getting Vercel URL (e.g., `https://truth-or-trap.vercel.app`):

1. Go to Railway Dashboard
2. Select backend service
3. Variables tab
4. Update `CLIENT_URL`:
   ```
   CLIENT_URL=https://YOUR-VERCEL-URL.vercel.app
   ```
5. Save (auto-redeploys)

---

### Step 5: Test Deployment

Visit your Vercel URL and test:
- ✅ Registration
- ✅ Login
- ✅ Create Room
- ✅ Socket Connection
- ✅ Chat
- ✅ Voting
- ✅ Leaderboard

---

## 🐛 Troubleshooting

### Build Error: "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CORS Error
- Check `CLIENT_URL` in Railway matches Vercel URL exactly
- No trailing slash!

### Socket Connection Failed
- Verify `NEXT_PUBLIC_SOCKET_URL` has NO `/api` suffix
- Check Railway backend is running

---

## 📞 Need Help?

If you encounter issues:
1. Check browser console (F12)
2. Check Vercel deployment logs
3. Check Railway backend logs
4. Verify all environment variables

---

**Status**: Ready for deployment! 🎉
