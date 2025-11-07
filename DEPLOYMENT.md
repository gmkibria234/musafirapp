# Deployment Guide: Custom Domain Setup

Complete guide to deploy Musafir Hotel Management System to your custom domain.

## ✅ Build Verified

Production build is ready in the `dist/` folder with all PWA features:
- Service Worker: `sw.js`
- PWA Manifest: `manifest.json`
- App Icons: `musafir-logo-192.png`, `musafir-logo-512.png`
- Optimized assets with code splitting

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel:**
- ✅ Free for personal projects
- ✅ Automatic HTTPS/SSL
- ✅ Global CDN (edge network)
- ✅ GitHub integration for auto-deploy
- ✅ Perfect PWA support
- ✅ Custom domain in 2 minutes

#### Steps:

**1. Sign up & Connect Repository**
```bash
# Visit https://vercel.com/signup
# Sign in with GitHub
# Import your repository: https://github.com/gmkibria/musafirhotel.git
```

**2. Configure Build Settings**
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

**3. Deploy**
- Click "Deploy"
- Wait ~2 minutes for first deployment
- You'll get a URL like: `musafirhotel.vercel.app`

**4. Add Custom Domain**
- Go to Project Settings → Domains
- Click "Add Domain"
- Enter your domain: `yourdomain.com`
- Follow DNS instructions (see DNS Configuration below)

---

### Option 2: Netlify (Alternative)

**Why Netlify:**
- ✅ Free hosting with generous limits
- ✅ Drag-and-drop deployment
- ✅ Form handling built-in
- ✅ Automatic HTTPS

#### Steps:

**1. Deploy via Drag & Drop (Quick Method)**
```bash
# Visit https://app.netlify.com/drop
# Drag your `dist/` folder to the upload area
# Site deployed instantly!
```

**2. Or Connect GitHub (Auto-deploy)**
```bash
# Visit https://app.netlify.com
# New site from Git → GitHub → Select repository
# Build settings:
#   Build command: npm run build
#   Publish directory: dist
```

**3. Add Custom Domain**
- Site Settings → Domain Management → Add Custom Domain
- Enter your domain
- Configure DNS (see below)

---

### Option 3: GitHub Pages

**Limitations:**
- ⚠️ Requires GitHub Pro for private repos with custom domain
- ⚠️ Slower CDN than Vercel/Netlify
- ✅ Free for public repositories

#### Steps:

**1. Create Deployment Script**
```bash
# Script already included in package.json (see below)
npm run deploy
```

**2. Configure GitHub Pages**
- Repository Settings → Pages
- Source: Deploy from branch `gh-pages`
- Save

**3. Add Custom Domain**
- Pages settings → Custom domain
- Enter your domain
- Wait for DNS check

---

## 🌐 DNS Configuration

After choosing your hosting provider, configure your domain's DNS records:

### For Vercel:

**A Record (Apex Domain):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**CNAME (www subdomain):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### For Netlify:

**A Record (Apex Domain):**
```
Type: A
Name: @
Value: 75.2.60.5
TTL: 3600
```

**CNAME (www subdomain):**
```
Type: CNAME
Name: www
Value: [your-site-name].netlify.app
TTL: 3600
```

### For GitHub Pages:

**A Records (Apex Domain):**
```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
TTL: 3600
```

**CNAME (www subdomain):**
```
Type: CNAME
Name: www
Value: gmkibria.github.io
TTL: 3600
```

---

## 📝 Where to Configure DNS

**Common Domain Registrars:**

1. **Namecheap**: Dashboard → Domain List → Manage → Advanced DNS
2. **GoDaddy**: My Products → Domains → DNS → Manage Zones
3. **Cloudflare**: Dashboard → DNS → Records
4. **Google Domains**: My domains → DNS → Custom records
5. **Domain.com**: Control Panel → DNS & Nameservers

---

## ⏱️ DNS Propagation

- DNS changes take **15 minutes to 48 hours** to propagate globally
- Usually completes within **2-4 hours**
- Check status: https://dnschecker.org

---

## 🔒 HTTPS/SSL Setup

All recommended platforms handle SSL automatically:

**Vercel**: Automatic Let's Encrypt SSL (instant)
**Netlify**: Automatic Let's Encrypt SSL (instant)
**GitHub Pages**: Automatic (after DNS verification)

✅ No manual certificate configuration needed!

---

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

**Vercel & Netlify** (GitHub connected):
```bash
# Any push to main branch auto-deploys
git add .
git commit -m "Update content"
git push origin main
# Site updates automatically in ~2 minutes
```

### Manual Deploy Script

**For GitHub Pages or manual deployment:**

Added to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

Install `gh-pages` package:
```bash
npm install --save-dev gh-pages
```

Deploy command:
```bash
npm run deploy
```

---

## ✅ Post-Deployment Checklist

After your site is live:

- [ ] Test PWA installation (Add to Home Screen button)
- [ ] Verify service worker is active (DevTools → Application → Service Workers)
- [ ] Test offline functionality (turn off network in DevTools)
- [ ] Check HTTPS is working (green padlock in browser)
- [ ] Test on mobile devices
- [ ] Verify localStorage persistence across page reloads
- [ ] Test all authentication flows
- [ ] Check PDF export functionality
- [ ] Verify all charts render correctly

---

## 🐛 Troubleshooting

### Issue: Service Worker Not Registering

**Solution**: Ensure HTTPS is enabled (service workers require HTTPS)

### Issue: 404 on Refresh

**Solution**: Add redirect rules

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Netlify** - Create `public/_redirects`:
```
/*    /index.html   200
```

### Issue: Assets Not Loading

**Solution**: Check `vite.config.ts` base path:
```typescript
export default defineConfig({
  base: '/', // Ensure this is '/' for custom domains
  // ... rest of config
})
```

### Issue: PWA Not Installable

**Check**:
- HTTPS is enabled ✓
- Manifest is served from root ✓
- Service worker is registered ✓
- Icons are accessible ✓

---

## 📊 Monitoring & Analytics

### Add Google Analytics (Optional)

**1. Create GA4 Property**
- Visit https://analytics.google.com
- Create property for your domain

**2. Add Tracking Code**
Add to `index.html` in `<head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🎯 Recommended: Vercel Deployment

For the fastest setup, I recommend **Vercel**:

1. Visit: https://vercel.com/new
2. Import: `https://github.com/gmkibria/musafirhotel.git`
3. Deploy (no config needed - auto-detects Vite)
4. Add your custom domain
5. Configure DNS records
6. Done! 🎉

**Total time: ~10 minutes** (excluding DNS propagation)

---

## 📞 Support

If you encounter issues:
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://docs.github.com/pages
- **DNS Help**: Contact your domain registrar support

---

## 🔐 Security Notes

- ✅ All data stored in localStorage (client-side only)
- ✅ HTTPS encrypts all traffic
- ✅ No backend = no server vulnerabilities
- ⚠️ Consider backend integration for production data persistence

For production use with real business data, consider enabling **Youware Backend** for:
- Centralized database storage
- User authentication
- Data backup and recovery
- Multi-device synchronization
