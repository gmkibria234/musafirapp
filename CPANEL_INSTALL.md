# 📋 cPanel Installation - Step by Step

**Complete visual guide for deploying to cPanel shared hosting.**

---

## 🎯 Overview

This guide will help you install your Restaurant Management System on cPanel shared hosting with a custom subdomain.

**What you'll get:**
- Your own subdomain: `manage.yourdomain.com`
- Full offline functionality (PWA)
- Mobile app installation
- No monthly fees, no database required

**Time needed:** 10-15 minutes

---

## 📦 Before You Start

### What You Already Have

Your project's `dist/` folder contains everything needed:

```
dist/
├── index.html              ← Main entry point
├── manifest.json           ← PWA configuration
├── sw.js                   ← Service worker (offline mode)
├── _redirects              ← Routing rules
├── musafir-logo-192.png    ← App icon (small)
├── musafir-logo-512.png    ← App icon (large)
└── assets/                 ← All JS, CSS, images
    ├── index-[hash].js     ← Main JavaScript bundle
    ├── vendor-[hash].js    ← Dependencies bundle
    ├── index-[hash].css    ← Compiled styles
    └── [other assets]
```

**These files are:**
- ✅ Already compiled (no TypeScript)
- ✅ Already bundled (no npm needed)
- ✅ Ready to upload directly
- ✅ Work on any static hosting

### What You Need

- cPanel login credentials
- Your domain name
- FTP client (optional, cPanel File Manager works too)

---

## 🚀 Installation Steps

### Step 1: Access cPanel

**Login to cPanel:**
- URL: `yourdomain.com/cpanel` or `yourdomain.com:2083`
- Or: Check your hosting provider's welcome email for cPanel link

**Credentials:**
- Username: Your cPanel username
- Password: Your cPanel password

---

### Step 2: Create Subdomain

**Why subdomain?**
Instead of `yourdomain.com/manage`, you get `manage.yourdomain.com` - cleaner and professional!

**Steps:**

1. **Find "Subdomains"**
   - In cPanel dashboard
   - Under "Domains" section
   - Click "Subdomains"

2. **Enter Subdomain Details:**
   ```
   Subdomain: manage
   Domain: yourdomain.com
   Document Root: /public_html/manage (auto-filled)
   ```

3. **Click "Create"**

4. **Success!**
   - You'll see: "Subdomain created successfully"
   - Your subdomain: `manage.yourdomain.com`

**Common subdomain names:**
- `manage` → manage.yourdomain.com
- `app` → app.yourdomain.com
- `hotel` → hotel.yourdomain.com
- `restaurant` → restaurant.yourdomain.com

---

### Step 3: Get Files Ready

**Option A: Download from Youware (Recommended)**

1. In Youware interface, look for Download button
2. Click to download your project
3. Extract the downloaded ZIP file
4. Locate the `dist/` folder inside

**Option B: Create ZIP Manually**

If you have the project on your computer:

**On Windows:**
1. Navigate to project folder
2. Enter the `dist/` folder
3. Select ALL files inside (Ctrl+A)
4. Right-click → "Send to" → "Compressed (zipped) folder"
5. Name it `website.zip`

**On Mac:**
1. Navigate to project folder
2. Enter the `dist/` folder
3. Select ALL files inside (Cmd+A)
4. Right-click → "Compress items"
5. Rename to `website.zip`

**On Linux:**
```bash
cd dist
zip -r website.zip *
```

**Important:** Zip the FILES INSIDE `dist/`, not the `dist/` folder itself!

---

### Step 4: Upload Files to cPanel

**Method A: cPanel File Manager (Easiest)**

1. **Open File Manager**
   - In cPanel dashboard
   - Find "File Manager" under "Files" section
   - Click to open

2. **Navigate to Subdomain Folder**
   - In left sidebar, expand folders
   - Find: `public_html/`
   - Click on your subdomain folder: `public_html/manage/`
   - **Important:** This folder should be EMPTY

3. **Upload Files**

   **Option 1: Upload ZIP and Extract**
   - Click "Upload" button (top toolbar)
   - Click "Select File"
   - Choose your `website.zip`
   - Wait for upload to complete (progress bar shows 100%)
   - Go back to File Manager
   - Right-click `website.zip` → "Extract"
   - Click "Extract Files" button
   - Delete `website.zip` after extraction

   **Option 2: Upload Files Directly**
   - Click "Upload" button
   - Select ALL files from `dist/` folder
   - Upload them one by one or drag-and-drop

4. **Verify Upload**

   Your folder should now contain:
   ```
   public_html/manage/
   ├── index.html
   ├── manifest.json
   ├── sw.js
   ├── musafir-logo-192.png
   ├── musafir-logo-512.png
   ├── _redirects
   └── assets/
       └── [all files]
   ```

**Method B: FTP Upload**

If you prefer FTP clients like FileZilla:

1. **Open FileZilla** (or any FTP client)

2. **Connect to Server:**
   ```
   Host: ftp.yourdomain.com
   Username: Your FTP username
   Password: Your FTP password
   Port: 21
   ```

3. **Navigate to Subdomain:**
   - Remote site (right panel)
   - Find: `/public_html/manage/`

4. **Upload Files:**
   - Local site (left panel): Navigate to `dist/` folder
   - Select ALL files inside `dist/`
   - Drag to right panel (remote site)
   - Wait for upload to complete

---

### Step 5: Set File Permissions

**Why?** Correct permissions ensure security and functionality.

**Using File Manager:**

1. **In File Manager**, navigate to `public_html/manage/`

2. **Select All Files and Folders:**
   - Click checkbox at top to select all
   - Or use Ctrl+A / Cmd+A

3. **Click "Permissions" button** (top toolbar)

4. **Set Permissions:**

   **For ALL files (index.html, manifest.json, sw.js, etc.):**
   ```
   Numeric Value: 644
   
   Owner: ☑ Read  ☑ Write  ☐ Execute
   Group: ☑ Read  ☐ Write  ☐ Execute
   World: ☑ Read  ☐ Write  ☐ Execute
   ```

   **For the assets/ folder:**
   ```
   Numeric Value: 755
   
   Owner: ☑ Read  ☑ Write  ☑ Execute
   Group: ☑ Read  ☐ Write  ☑ Execute
   World: ☑ Read  ☐ Write  ☑ Execute
   ```

5. **Apply Recursively**
   - Check "Recurse into subdirectories"
   - Click "Change Permissions"

**Using FTP (FileZilla):**
- Right-click file/folder → "File permissions"
- Enter numeric value: 644 (files) or 755 (folders)
- Check "Recurse into subdirectories" for folders
- Click OK

---

### Step 6: Enable HTTPS/SSL

**Why HTTPS?**
- Required for PWA features (offline mode, installation)
- Improves security
- Better for SEO

**Install Free SSL Certificate:**

1. **In cPanel**, search for "SSL/TLS Status"

2. **Click "SSL/TLS Status"**

3. **Find your subdomain** in the list:
   - Look for `manage.yourdomain.com`

4. **Click "Run AutoSSL"**
   - Or click "Include this domain" if available

5. **Wait 2-5 minutes**
   - SSL certificate will be automatically installed
   - You'll see "AutoSSL completed successfully"

6. **Verify HTTPS Works:**
   - Visit: `https://manage.yourdomain.com`
   - Look for padlock icon in browser

**If AutoSSL is not available:**
- Contact your hosting provider
- Request Let's Encrypt SSL installation
- Or use Cloudflare (free SSL + CDN)

---

### Step 7: Configure .htaccess (Usually Automatic)

The `.htaccess` file in your `dist/` folder handles:
- React Router (SPA routing)
- HTTPS redirect
- Gzip compression
- Browser caching

**If you're having routing issues:**

1. **Check .htaccess exists**
   - In File Manager: `public_html/manage/.htaccess`
   - If missing, create it

2. **Content should be:**
```apache
# Enable Rewrite Engine
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Force HTTPS (uncomment after SSL is installed)
  # RewriteCond %{HTTPS} off
  # RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # React Router - handle client-side routing
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>

# Service Worker MIME type
<IfModule mod_mime.c>
  AddType application/javascript .js
</IfModule>

# Gzip Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript application/json
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
</IfModule>
```

3. **Save and test**

---

## ✅ Test Your Installation

### 1. Basic Functionality Test

**Visit Your Site:**
```
https://manage.yourdomain.com
```

**You should see:**
- Login page loads
- No errors in design
- Images appear correctly

**Test Login:**
```
Mobile: 01773342344
Password: admin1234
```

**Navigate pages:**
- Dashboard
- Income
- Expenses
- Partners
- Reports

**Refresh test:**
- Go to any page (e.g., Dashboard)
- Press F5 or Ctrl+R
- Should NOT show 404 error
- Should reload the same page

### 2. PWA Features Test

**Check Service Worker:**
1. Press F12 (Developer Tools)
2. Go to "Application" tab
3. Click "Service Workers" in left sidebar
4. Should show: "activated and running"

**Test Offline Mode:**
1. With DevTools open
2. Go to "Network" tab
3. Change "Online" to "Offline"
4. Reload page (F5)
5. Site should work offline!

**Mobile Installation Test:**
1. Visit on mobile browser (Chrome/Safari)
2. Look for "Add to Home Screen" prompt
3. Or browser menu → "Install App"
4. Icon appears on home screen
5. Opens like a native app

### 3. Performance Test

**Load Speed:**
- First visit: Should load in 2-3 seconds
- Subsequent visits: Should load instantly (cached)

**Console Check:**
- Press F12 → Console tab
- Should have NO red errors
- Yellow warnings are usually okay

---

## 📊 Post-Installation Checklist

After installation, verify:

- [ ] Site loads at: `https://manage.yourdomain.com`
- [ ] HTTPS works (green padlock in browser)
- [ ] Login page appears correctly
- [ ] Can login with default credentials
- [ ] All navigation links work
- [ ] Page refresh doesn't show 404
- [ ] Service worker registered (check DevTools)
- [ ] PWA installable on mobile
- [ ] Images and icons load correctly
- [ ] Offline mode works after first visit
- [ ] Charts and PDF export work
- [ ] localStorage saves data

---

## 🔄 How to Update Your Site

When you make changes and rebuild:

### Quick Update Process

1. **Build new version** (if developing locally)
   - Or download updated files from Youware

2. **In cPanel File Manager:**
   - Navigate to `public_html/manage/`
   - Delete old files (except uploaded user data if any)
   - Upload new files from `dist/`

3. **Or using FTP:**
   - Connect to server
   - Replace files in `/public_html/manage/`

4. **Clear browser cache:**
   - Ctrl + Shift + R (Windows)
   - Cmd + Shift + R (Mac)
   - Or Incognito/Private mode

### Backup Before Updating

**Important:** localStorage data is browser-side, but you may want to backup:
- Current `dist/` files
- Any custom modifications

---

## 🐛 Common Issues & Solutions

### Issue 1: 404 Error on Page Refresh

**Symptoms:**
- Homepage loads fine
- Navigate to other pages works
- Refresh (F5) shows 404 Not Found

**Cause:** `.htaccess` not working or `mod_rewrite` disabled

**Solutions:**

**A. Check .htaccess file exists:**
```
public_html/manage/.htaccess
```

**B. Verify file is not hidden:**
- In File Manager → Settings → Show Hidden Files (dotfiles)

**C. Contact hosting support:**
- Ask: "Please enable mod_rewrite for my account"

**D. Alternative (if .htaccess doesn't work):**
- Use hash routing (requires code changes)
- Or use subdirectory structure

---

### Issue 2: Blank White Page

**Symptoms:**
- URL loads but shows white/blank page
- No content appears

**Cause:** File paths incorrect or files not uploaded properly

**Solutions:**

**A. Check browser console:**
- Press F12 → Console tab
- Look for red errors
- Common: 404 errors on .js or .css files

**B. Verify file structure:**
```
public_html/manage/
├── index.html          ← Must be here
├── assets/             ← Must be here
    └── [files]
```

**C. Re-upload files:**
- Delete all files
- Upload again from `dist/`
- Ensure folder structure preserved

---

### Issue 3: Service Worker Errors

**Symptoms:**
- Error in console: "Service worker registration failed"
- Can't install as PWA

**Cause:** Not using HTTPS

**Solution:**
- Install SSL certificate (see Step 6)
- Service workers require secure origin (HTTPS)

---

### Issue 4: Images Not Loading

**Symptoms:**
- Broken image icons
- Logo missing

**Cause:** File paths or permissions

**Solutions:**

**A. Check file permissions:**
- Images: 644
- Assets folder: 755

**B. Verify images uploaded:**
- Check: `public_html/manage/assets/[imagename]`

**C. Check browser console:**
- F12 → Network tab
- Look for 404 on image files

---

### Issue 5: CSS Not Applied

**Symptoms:**
- Page loads but looks broken
- No styling

**Cause:** CSS file not loaded

**Solutions:**

**A. Check browser console:**
- F12 → Network tab
- Look for CSS file with 404 error

**B. Verify CSS file exists:**
- `public_html/manage/assets/index-[hash].css`

**C. Hard reload:**
- Ctrl + Shift + R (Windows)
- Cmd + Shift + R (Mac)

---

### Issue 6: Can't Login

**Symptoms:**
- Login button doesn't work
- Form doesn't submit

**Cause:** JavaScript error or localStorage disabled

**Solutions:**

**A. Enable cookies and storage:**
- Browser Settings → Privacy
- Enable cookies and site data

**B. Check browser console:**
- F12 → Console
- Look for JavaScript errors

**C. Try different browser:**
- Test in Chrome, Firefox, Safari

---

### Issue 7: PWA Won't Install

**Symptoms:**
- No "Install" prompt on mobile
- Can't add to home screen

**Requirements for PWA:**
- [ ] HTTPS enabled ✓
- [ ] manifest.json accessible ✓
- [ ] Service worker registered ✓
- [ ] Icons (192x192, 512x512) ✓

**Test:**
- Chrome DevTools → Lighthouse
- Run PWA audit
- Fix reported issues

---

## 🔒 Security Best Practices

### 1. Change Default Credentials

**After first login:**
- Go to Users page
- Change password from `admin1234`
- Use strong password (8+ characters, mixed case, numbers)

### 2. File Permissions

**Correct permissions:**
```
Files:   644 (rw-r--r--)
Folders: 755 (rwxr-xr-x)
```

**Never use:**
- 777 (security risk!)
- 666 (security risk!)

### 3. Regular Backups

**What to backup:**
- Current `dist/` files
- .htaccess configurations
- User data (if possible)

**Backup frequency:**
- Before updates: Always
- Regular: Weekly/Monthly

### 4. Monitor Access

**cPanel tools:**
- Check "Visitors" stats
- Review "Error Log" for issues
- Monitor "Bandwidth" usage

---

## 📈 Optional Enhancements

### 1. Custom Domain (not subdomain)

Want `yourdomain.com` instead of `manage.yourdomain.com`?

**Steps:**
1. Upload files to `public_html/` (main directory)
2. Follow same installation steps
3. Access: `https://yourdomain.com`

### 2. Cloudflare Setup

**Free benefits:**
- Global CDN (faster loading)
- Free SSL
- DDoS protection
- Additional security

**Quick setup:**
1. Sign up: https://cloudflare.com
2. Add your domain
3. Change nameservers at domain registrar
4. Enable "Always Use HTTPS"
5. Enable "Auto Minify" for HTML/CSS/JS

### 3. Add Google Analytics

**Track visitors:**

1. Create GA4 property: https://analytics.google.com
2. Get tracking code
3. Add to `index.html` before upload:

```html
<head>
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
</head>
```

### 4. Custom Error Pages

Create custom 404 page:

1. Create `404.html` in `public_html/manage/`
2. Add to `.htaccess`:
```apache
ErrorDocument 404 /404.html
```

---

## 📞 Getting Help

### Hosting Provider Support

**When to contact:**
- SSL installation issues
- mod_rewrite not working
- File permission problems
- Server errors (500, 503)

**What to ask:**
- "Please enable mod_rewrite"
- "Install Let's Encrypt SSL for subdomain"
- "Check Apache error logs for domain"

### Application Issues

**Self-diagnosis:**
- Check browser console (F12)
- Review error logs in cPanel
- Test in different browser
- Try incognito mode

### Useful Testing Tools

- **SSL Test:** https://www.ssllabs.com/ssltest/
- **Speed Test:** https://pagespeed.web.dev/
- **PWA Test:** Chrome DevTools → Lighthouse
- **Mobile Test:** https://search.google.com/test/mobile-friendly

---

## ✨ You're All Set!

Your Restaurant Management System is now:

✅ Live at: `https://manage.yourdomain.com`  
✅ Accessible from anywhere  
✅ Works offline (PWA)  
✅ Installable on mobile/desktop  
✅ Secure (HTTPS)  
✅ Fast (cached assets)  

**Start using your system:**
- Login with default credentials
- Change admin password
- Add your partners
- Start tracking income/expenses
- Distribute dividends automatically

**Share with your team:**
- Send them the URL
- They can install as mobile app
- Works without internet after first visit

---

## 🎓 Additional Resources

**Documentation:**
- SHARED_HOSTING_GUIDE.md (detailed guide)
- SHARED_HOSTING_QUICK.md (5-minute version)
- README.md (project overview)

**Support:**
- Your hosting provider's knowledge base
- cPanel official documentation
- Browser developer tools (F12)

**Community:**
- Web hosting forums
- cPanel community forums
- Web development communities

---

## 🎯 Summary

**What you did:**
1. ✅ Created subdomain in cPanel
2. ✅ Uploaded files from `dist/`
3. ✅ Set correct file permissions
4. ✅ Enabled HTTPS/SSL
5. ✅ Tested functionality

**Total time:** 10-15 minutes

**Result:** Professional web app accessible worldwide!

**No ongoing costs:**
- No database fees
- No backend hosting
- Just your shared hosting plan

---

**Congratulations! Your restaurant management system is live! 🎉**
