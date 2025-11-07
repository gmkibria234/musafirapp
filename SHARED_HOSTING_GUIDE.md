# 🌐 Shared Hosting Deployment Guide

Complete guide to deploy Musafir Hotel Management System to your shared hosting with a subdomain.

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ Shared hosting account with cPanel/Plesk/DirectAdmin
- ✅ FTP/SFTP access credentials
- ✅ Ability to create subdomains
- ✅ SSL certificate (recommended for PWA features)

---

## 🚀 Quick Deployment Steps

### Step 1: Build the Application

First, create the production build:

```bash
npm run build
```

This creates a `dist/` folder with all your files ready to upload.

**What's in dist/ folder:**
- `index.html` - Main entry point
- `assets/` - JavaScript, CSS, and images
- `manifest.json` - PWA manifest
- `sw.js` - Service worker for offline functionality
- `.htaccess` - Apache configuration (already included!)
- Icon files for PWA installation

---

### Step 2: Create Subdomain

#### Using cPanel:

1. **Login to cPanel**
   - Go to your hosting control panel

2. **Navigate to Subdomains**
   - Find "Domains" section → Click "Subdomains"

3. **Create Subdomain**
   ```
   Subdomain: manage (or your choice)
   Domain: yourdomain.com
   Document Root: Will auto-fill as /public_html/manage
   ```

4. **Click "Create"**
   - Your subdomain is now: `manage.yourdomain.com`

#### Using Plesk:

1. **Login to Plesk**
2. **Go to Websites & Domains**
3. **Click "Add Subdomain"**
4. **Enter subdomain name** (e.g., `manage`)
5. **Set document root** (e.g., `/httpdocs/manage`)
6. **Click OK**

#### Using DirectAdmin:

1. **Login to DirectAdmin**
2. **Account Manager** → **Subdomain Management**
3. **Create Subdomain**
4. **Enter name and click "Create"**

---

### Step 3: Upload Files to Subdomain

You have **three options** to upload:

#### Option A: FTP/SFTP (Recommended)

**Using FileZilla or any FTP client:**

1. **Connect to your server**
   ```
   Host: ftp.yourdomain.com (or your server IP)
   Username: Your FTP username
   Password: Your FTP password
   Port: 21 (FTP) or 22 (SFTP)
   ```

2. **Navigate to subdomain folder**
   - Find: `/public_html/manage/` (cPanel)
   - Or: `/httpdocs/manage/` (Plesk)
   - Or: `/domains/yourdomain.com/public_html/manage/` (DirectAdmin)

3. **Upload ALL files from dist/ folder**
   - Select all files inside `dist/` folder
   - Drag to the subdomain folder
   - **Important**: Upload the CONTENTS of dist/, not the dist/ folder itself!

**Files to upload:**
```
✓ index.html
✓ manifest.json
✓ sw.js
✓ .htaccess
✓ musafir-logo-192.png
✓ musafir-logo-512.png
✓ assets/ (entire folder)
✓ _redirects
```

#### Option B: cPanel File Manager

1. **Login to cPanel**
2. **Click "File Manager"**
3. **Navigate to subdomain folder** (`public_html/manage/`)
4. **Click "Upload"**
5. **Select all files from dist/ folder**
6. **Upload and extract if needed**

#### Option C: Zip & Extract

1. **Create a zip file** of dist/ contents
   ```bash
   cd dist
   zip -r site.zip *
   ```

2. **Upload site.zip via cPanel File Manager**
3. **Right-click site.zip → Extract**
4. **Delete site.zip after extraction**

---

### Step 4: Set File Permissions

**Important for security and functionality:**

#### Using FTP Client:
- Right-click on folders → Properties
- Set folders: `755` (rwxr-xr-x)
- Set files: `644` (rw-r--r--)

#### Using cPanel File Manager:
1. Select all files
2. Click "Permissions" at top
3. **For files**: Check `644`
   - Owner: Read + Write
   - Group: Read
   - Public: Read

4. **For folders**: Check `755`
   - Owner: Read + Write + Execute
   - Group: Read + Execute
   - Public: Read + Execute

**Specific permissions:**
```
Folders (assets/):              755
HTML files (index.html):        644
JavaScript files (*.js):        644
JSON files (*.json):            644
Image files (*.png):            644
.htaccess file:                 644
```

---

### Step 5: Enable SSL/HTTPS (Required for PWA)

PWA features (service worker, installation) **require HTTPS**.

#### Free SSL with Let's Encrypt (cPanel):

1. **Go to cPanel**
2. **Search "SSL/TLS Status"**
3. **Find your subdomain**
4. **Click "Run AutoSSL"**
5. **Wait 2-5 minutes**
6. ✅ SSL installed!

#### Free SSL with Plesk:

1. **Go to Websites & Domains**
2. **Click your subdomain**
3. **SSL/TLS Certificates**
4. **Install free Let's Encrypt certificate**

#### Manual SSL:

If your host doesn't offer free SSL:
- Use Cloudflare (free SSL + CDN)
- Or purchase SSL certificate

**After SSL is installed:**

Edit `.htaccess` and uncomment these lines:
```apache
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

### Step 6: Configure .htaccess (Already Done!)

The `.htaccess` file in dist/ is already configured with:
- ✅ React Router support (SPA routing)
- ✅ Service worker MIME types
- ✅ Gzip compression
- ✅ Browser caching
- ✅ Security headers
- ✅ PWA support

**If .htaccess doesn't work:**
- Check if `mod_rewrite` is enabled (contact your host)
- Ensure "Allow .htaccess Override" is enabled

---

### Step 7: Test Your Deployment

1. **Visit your subdomain**
   ```
   https://manage.yourdomain.com
   ```

2. **Test login**
   ```
   Mobile: 01773342344
   Password: admin1234
   ```

3. **Test navigation**
   - Click different menu items
   - Refresh page (should not show 404)

4. **Test PWA features**
   - Open DevTools (F12)
   - Application tab → Service Workers
   - Should show "activated and running"

5. **Test offline mode**
   - With DevTools open: Network tab → "Offline"
   - Reload page (should work offline!)

6. **Test installation (Mobile)**
   - Visit on mobile browser
   - Look for "Add to Home Screen" prompt
   - Install and test as standalone app

---

## 🔧 Common Control Panels - File Locations

### cPanel:
```
Main domain: /home/username/public_html/
Subdomain:   /home/username/public_html/subdomain_name/
```

### Plesk:
```
Main domain: /var/www/vhosts/yourdomain.com/httpdocs/
Subdomain:   /var/www/vhosts/yourdomain.com/subdomain_name/
```

### DirectAdmin:
```
Main domain: /home/username/domains/yourdomain.com/public_html/
Subdomain:   /home/username/domains/yourdomain.com/public_html/subdomain_name/
```

---

## 🐛 Troubleshooting

### Issue 1: 404 Error on Page Refresh

**Cause**: .htaccess not working or mod_rewrite disabled

**Solutions:**
1. **Check .htaccess exists** in root folder
2. **Contact host**: Ask to enable mod_rewrite
3. **Alternative**: Add to cPanel settings
   - Apache Configuration
   - Enable "AllowOverride All"

### Issue 2: Service Worker Not Registering

**Cause**: Not using HTTPS

**Solution**: Install SSL certificate (see Step 5)

### Issue 3: Blank White Page

**Possible causes:**

1. **Wrong file paths**
   - Check browser console (F12)
   - Look for 404 errors on assets

2. **Files not uploaded correctly**
   - Re-upload all files from dist/
   - Ensure folder structure is preserved

3. **JavaScript disabled**
   - Enable JavaScript in browser

### Issue 4: "Internal Server Error" (500)

**Cause**: .htaccess syntax error or unsupported directives

**Solutions:**
1. **Rename .htaccess temporarily** to `.htaccess.bak`
2. **Test if site loads**
3. **If it works**: Some directives not supported
4. **Contact host** for supported Apache modules

### Issue 5: Gzip Not Working

**Check**: View response headers
```bash
curl -I https://manage.yourdomain.com
```

Look for: `Content-Encoding: gzip`

**Solution**: Contact host to enable mod_deflate

### Issue 6: PWA Not Installable

**Checklist:**
- [ ] HTTPS enabled? (Required!)
- [ ] manifest.json accessible?
- [ ] Service worker registered?
- [ ] Icons (192x192, 512x512) accessible?

**Test**: Open Chrome DevTools → Lighthouse → PWA audit

---

## ⚡ Performance Optimization

### Enable HTTP/2 (if available)

Contact your host to enable HTTP/2 on your subdomain for better performance.

### Use Cloudflare (Optional)

Free CDN + SSL + Performance boost:

1. **Sign up**: https://cloudflare.com
2. **Add your domain**
3. **Change nameservers** (at domain registrar)
4. **Enable "Always Use HTTPS"**
5. **Enable "Auto Minify"** (HTML, CSS, JS)
6. **Set Caching Level**: Standard

Benefits:
- ✅ Free SSL
- ✅ Global CDN
- ✅ DDoS protection
- ✅ Faster loading

---

## 🔄 Updating Your Site

When you make changes:

### Method 1: Replace All Files
1. Build locally: `npm run build`
2. Delete old files on server
3. Upload new dist/ contents

### Method 2: Update Specific Files
1. Build locally
2. Upload only changed files
3. Clear browser cache to see changes

**Pro Tip**: Use Git + FTP deployment tools:
- `git-ftp` for automatic deployments
- Or use hosting's Git integration (if available)

---

## 📊 Monitoring & Analytics

### Add Google Analytics

1. **Create GA4 Property**
   - Visit: https://analytics.google.com

2. **Get Tracking ID**

3. **Add to index.html** (in dist/ before upload):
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
     <!-- End Google Analytics -->
   </head>
   ```

---

## 🔐 Security Considerations

### Data Privacy

**Important**: All data stored in browser localStorage

**Security measures:**
- ✅ HTTPS encrypts all traffic
- ✅ No data sent to servers
- ✅ All processing client-side

**Limitations:**
- ⚠️ Data not shared between devices
- ⚠️ Data lost if browser cache cleared
- ⚠️ Not suitable for multi-user scenarios

**For production with real data**, consider:
- Backend integration (Youware Backend)
- Cloud database storage
- Regular backups

---

## 📞 Support Resources

### Hosting Provider Support

- **cPanel Issues**: Contact your hosting support
- **SSL Problems**: Request Let's Encrypt installation
- **.htaccess Errors**: Ask about Apache modules

### Application Issues

- **localStorage**: Enable cookies/storage in browser
- **PWA Features**: Ensure HTTPS is working
- **Performance**: Check browser console for errors

### Useful Tools

- **SSL Check**: https://www.ssllabs.com/ssltest/
- **PWA Check**: Chrome DevTools → Lighthouse
- **Speed Test**: https://pagespeed.web.dev/
- **Uptime Monitor**: https://uptimerobot.com/ (free)

---

## ✅ Post-Deployment Checklist

After deployment, verify:

- [ ] Site loads at subdomain URL
- [ ] HTTPS works (green padlock)
- [ ] Login functionality works
- [ ] All pages navigate correctly
- [ ] Page refresh works (no 404)
- [ ] Service worker registered
- [ ] PWA installable on mobile
- [ ] Offline mode works
- [ ] PDF export works
- [ ] Charts display correctly
- [ ] localStorage persists data
- [ ] Mobile responsive design

---

## 🎯 Summary: Quick Checklist

1. ✅ Build: `npm run build`
2. ✅ Create subdomain in control panel
3. ✅ Upload dist/ contents via FTP/File Manager
4. ✅ Set permissions (755 folders, 644 files)
5. ✅ Install SSL certificate (Let's Encrypt)
6. ✅ Enable HTTPS redirect in .htaccess
7. ✅ Test site functionality
8. ✅ Test PWA features
9. ✅ Test offline mode

**Total Time: 15-30 minutes** (excluding SSL propagation)

---

## 🚀 You're Live!

Your restaurant management system is now accessible at:
```
https://manage.yourdomain.com
```

Users can:
- Access from any browser
- Install as PWA on mobile/desktop
- Use offline after first visit
- Manage business data securely

**Need Backend?** Consider Youware Backend for:
- Multi-device data sync
- Cloud database storage
- User authentication
- Real-time updates
