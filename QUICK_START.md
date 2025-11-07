# 🚀 Quick Start: Deploy to Your Custom Domain

**Total Time: ~10 minutes** (excluding DNS propagation)

---

## Option 1: Vercel (Recommended - Fastest)

### Step 1: Sign Up & Import

1. Visit: **https://vercel.com/new**
2. Sign in with GitHub
3. Click "Import Project"
4. Paste repository URL: `https://github.com/gmkibria/musafirhotel.git`
5. Click "Import"

### Step 2: Configure (Auto-detected)

Vercel will automatically detect:
- ✅ Framework: Vite
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`

**Just click "Deploy"** - no configuration needed!

### Step 3: Wait for Deployment

- ⏱️ First deployment: ~2 minutes
- 🎉 You'll get a live URL: `musafirhotel.vercel.app`

### Step 4: Add Your Custom Domain

1. Go to project **Settings** → **Domains**
2. Click **"Add Domain"**
3. Enter your domain: `yourdomain.com`
4. Vercel shows you DNS records to add

### Step 5: Configure DNS at Your Registrar

**Where to go:**
- **Namecheap**: Dashboard → Advanced DNS
- **GoDaddy**: DNS Management
- **Cloudflare**: DNS Records
- **Other**: Look for "DNS Settings" or "DNS Management"

**Add these records:**

```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### Step 6: Wait for DNS

- ⏱️ Usually takes: 15 minutes - 2 hours
- 🔒 HTTPS certificate: Automatic after DNS propagation
- ✅ Check status in Vercel dashboard

---

## Option 2: Netlify (Drag & Drop)

### Step 1: Build Locally

```bash
npm run build
```

### Step 2: Deploy

1. Visit: **https://app.netlify.com/drop**
2. **Drag the `dist/` folder** to the upload area
3. ✅ Deployed instantly!

### Step 3: Add Custom Domain

1. Click **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain
4. Follow DNS instructions

### Step 4: Configure DNS

```
Type: A
Name: @
Value: 75.2.60.5
TTL: 3600
```

```
Type: CNAME
Name: www
Value: [your-site-name].netlify.app
TTL: 3600
```

---

## ✅ Post-Deployment Checklist

After your domain is live:

1. **Test PWA Installation**
   - Visit your domain on mobile
   - Look for "Add to Home Screen" prompt
   - Install and test offline functionality

2. **Verify HTTPS**
   - Check for green padlock 🔒 in address bar
   - Service worker requires HTTPS to work

3. **Test Features**
   - Login with: `01773342344` / `admin1234`
   - Add income/expense entries
   - Generate PDF report
   - Test offline mode (turn off WiFi, reload page)

4. **Mobile Testing**
   - Test on actual mobile device
   - Verify responsive layout
   - Check touch interactions

---

## 🔄 Updating Your Site

### If Using Vercel/Netlify (GitHub Connected):

```bash
git add .
git commit -m "Update content"
git push origin main
```

✅ Site updates automatically in ~2 minutes!

### Manual Update:

```bash
npm run build
# Then upload new dist/ folder to Netlify
# Or redeploy on Vercel
```

---

## 🆘 Troubleshooting

### Issue: Site shows 404 on refresh

**Solution**: The config files are already included:
- `vercel.json` (for Vercel)
- `netlify.toml` (for Netlify)

These handle SPA routing automatically.

### Issue: Service Worker not working

**Check**:
1. ✅ HTTPS is enabled?
2. ✅ Visiting from secure domain?
3. ✅ Check browser console for errors

**Fix**: Clear browser cache and reload

### Issue: Domain not working after DNS setup

**Wait**: DNS can take up to 48 hours
**Check**: Use https://dnschecker.org to verify propagation

---

## 💡 Pro Tips

1. **Use Vercel for easiest experience** - automatic HTTPS, instant deploys
2. **Connect GitHub** - get automatic deployments on every push
3. **Test locally first** - run `npm run build && npx serve dist` before deploying
4. **Backup data** - export localStorage regularly (no backend yet)

---

## 📞 Need Help?

**For Deployment Issues:**
- Vercel Support: https://vercel.com/support
- Netlify Support: https://www.netlify.com/support

**For DNS Issues:**
- Contact your domain registrar support
- Use: https://dnschecker.org to debug

**For App Issues:**
- Check browser console (F12)
- Verify localStorage is enabled
- Test in incognito mode (fresh state)

---

## 🎯 What's Next?

After your site is live, consider:

1. **Add Google Analytics** (see DEPLOYMENT.md)
2. **Set up backend** (Youware Backend for data persistence)
3. **Enable user authentication** (for multi-user access)
4. **Add automated backups** (localStorage export to cloud)

---

**Ready to deploy? Start with Vercel - it's the easiest!** 🚀

Visit: **https://vercel.com/new**
