# 🚀 Quick cPanel Installation Guide

**5-Minute Setup** - Deploy your Restaurant Management System to shared hosting.

---

## 📦 What You Need

You already have the `dist/` folder in your project - this is your complete website, ready to upload!

**No npm, no TypeScript, no build needed** - everything is already compiled and bundled.

---

## ⚡ Fast 3-Step Installation

### Step 1: Download Your Website Files

**Option A: Use Youware Download Feature**
1. Click the **Download** button in Youware interface
2. Your website will download as a ZIP file
3. Extract the ZIP - you'll get a `dist/` folder

**Option B: Manual Download (if needed)**
1. Go to your project folder
2. Find the `dist/` folder
3. Zip all files INSIDE `dist/` (not the dist folder itself)

**Files you should have:**
```
✓ index.html
✓ manifest.json
✓ sw.js
✓ musafir-logo-192.png
✓ musafir-logo-512.png
✓ assets/ (folder with JS, CSS, images)
✓ _redirects
```

---

### Step 2: Create Subdomain in cPanel

1. **Login to your cPanel**
   - Usually: `yourdomain.com/cpanel` or `yourdomain.com:2083`

2. **Find "Subdomains"** in the Domains section

3. **Create New Subdomain**
   ```
   Subdomain: manage
   Domain: yourdomain.com
   Document Root: /public_html/manage
   ```

4. **Click "Create"**

Your subdomain `manage.yourdomain.com` is now ready!

---

### Step 3: Upload Files

**Using cPanel File Manager (Easiest):**

1. **Open File Manager** in cPanel

2. **Navigate to your subdomain folder**
   - Usually: `public_html/manage/`

3. **Upload Your Files**
   - Click "Upload" button
   - Choose ALL files from inside your `dist/` folder
   - OR upload the ZIP file and extract it

4. **Set Permissions** (Important!)
   - Select all files/folders
   - Click "Permissions"
   - Folders: `755`
   - Files: `644`

**Alternative: FTP Upload**
- Use FileZilla or any FTP client
- Connect: `ftp.yourdomain.com`
- Upload to `/public_html/manage/`

---

## ✅ Test Your Website

Visit: `https://manage.yourdomain.com`

**Login with:**
- Mobile: `01773342344`
- Password: `admin1234`

**If you see 404 errors on refresh:**
- Make sure `.htaccess` file is uploaded
- Contact your host to enable `mod_rewrite`

---

## 🔒 Enable HTTPS (Required for PWA Features)

**In cPanel:**
1. Search for "SSL/TLS Status"
2. Find your subdomain
3. Click "Run AutoSSL"
4. Wait 2-5 minutes

**Why?** PWA features (offline mode, install to home screen) require HTTPS.

---

## 🎯 That's It!

Your restaurant management system is now live at:
```
https://manage.yourdomain.com
```

**Features Working:**
- ✅ Full offline functionality
- ✅ Install as mobile/desktop app
- ✅ All data stored in browser (localStorage)
- ✅ No database needed
- ✅ No backend required

---

## 📱 Mobile Installation

Users can install your app like a native app:

1. Visit on mobile browser
2. Tap "Add to Home Screen"
3. App icon appears on home screen
4. Works offline after first visit

---

## 🔄 How to Update Later

When you make changes:

1. Download updated files from Youware
2. Replace files in cPanel File Manager
3. Clear browser cache to see changes

---

## ⚠️ Important Notes

### Data Storage
- All data stored in **browser localStorage**
- Data is **device-specific**
- Clearing browser data = losing all records
- **For production**: Consider backend integration for cloud storage

### Subdomain Examples
- `manage.yourdomain.com` - Management system
- `hotel.yourdomain.com` - Hotel operations
- `restaurant.yourdomain.com` - Restaurant tracking
- `app.yourdomain.com` - Generic app

---

## 🐛 Troubleshooting

**Issue: White blank page**
- Check if all files uploaded correctly
- Open browser console (F12) - look for errors
- Verify file permissions (644 for files, 755 for folders)

**Issue: 404 on page refresh**
- Upload `.htaccess` file
- Contact host: enable `mod_rewrite` module

**Issue: Can't install as PWA**
- Enable HTTPS/SSL first
- Service workers require secure connection

**Issue: Changes not showing**
- Clear browser cache: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

---

## 📞 Need Help?

**cPanel Issues:**
- Contact your hosting provider support
- Ask about: mod_rewrite, SSL installation, file permissions

**Application Issues:**
- Check SHARED_HOSTING_GUIDE.md for detailed troubleshooting

---

## ⏱️ Quick Recap

Total time: **5-10 minutes**

1. ✅ Download `dist/` files
2. ✅ Create subdomain in cPanel
3. ✅ Upload files to subdomain folder
4. ✅ Enable SSL (AutoSSL)
5. ✅ Test and go live!

**You're done!** 🎉
