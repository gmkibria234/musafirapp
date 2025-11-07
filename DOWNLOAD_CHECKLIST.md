# 📋 Download & Deployment Checklist

**Restaurant Management System - Complete Deployment Guide**

Use this checklist to ensure you have everything ready before deploying to your shared hosting.

---

## ✅ Pre-Download Verification

### System Requirements
- [ ] Modern web browser (Chrome, Firefox, Safari, Edge)
- [ ] Text editor or IDE (VS Code, Sublime, Notepad++)
- [ ] FTP client installed (FileZilla recommended) OR cPanel access
- [ ] Shared hosting account with cPanel/Plesk/DirectAdmin

### Account Access
- [ ] cPanel login URL and credentials ready
- [ ] FTP/SFTP credentials available
- [ ] Domain or subdomain name decided
- [ ] SSL certificate available or can install Let's Encrypt

---

## 📦 Files to Download

### Required Files (All in `dist/` folder)

#### Core Files
- [ ] `index.html` - Main entry point (Required)
- [ ] `manifest.json` - PWA configuration (Required)
- [ ] `sw.js` - Service worker for offline mode (Required)
- [ ] `_redirects` - Routing configuration (Optional, for some hosts)

#### PWA Icons
- [ ] `musafir-logo-192.png` - App icon 192x192 (Required for PWA)
- [ ] `musafir-logo-512.png` - App icon 512x512 (Required for PWA)

#### Assets Folder
- [ ] `assets/` folder containing:
  - [ ] JavaScript bundles (`.js` files)
  - [ ] CSS stylesheets (`.css` files)
  - [ ] Image assets (`.png` files)
  - [ ] Source maps (`.js.map` files - optional for production)

### File Size Reference
```
Total dist/ size: ~2-3 MB
- index.html: ~1-2 KB
- assets/ folder: ~2-3 MB
- Icons: ~20-30 KB each
- Other files: ~10-20 KB total
```

### Download Methods

**Option A: Via Youware Platform**
- [ ] Click "Download" button in Youware interface
- [ ] Wait for ZIP file to download
- [ ] Verify download completed (check Downloads folder)
- [ ] Extract ZIP file

**Option B: Manual ZIP Creation**
- [ ] Navigate to project `dist/` folder
- [ ] Select ALL files inside (not the folder itself)
- [ ] Create ZIP archive named `website.zip`
- [ ] Verify ZIP contains all files

---

## 🔍 Post-Download Verification

### File Integrity Check

**Step 1: Extract and Review**
- [ ] Extract downloaded ZIP to temporary folder
- [ ] Verify folder structure matches expected layout
- [ ] Check all files are present (use list above)

**Step 2: File Count Verification**
```
Expected file count:
- Root level: 6 files (index.html, manifest.json, sw.js, etc.)
- assets/ folder: 10-15 files (JS, CSS, images, maps)
- Total: ~16-21 files
```

**Step 3: Size Verification**
- [ ] `index.html` size: 1-2 KB (if much larger, something's wrong)
- [ ] `assets/` folder size: 2-3 MB total
- [ ] Icons (192 & 512): 20-30 KB each

**Step 4: Content Spot Check**
- [ ] Open `index.html` in text editor
  - Should contain `<div id="root"></div>`
  - Should have script tags pointing to assets folder
- [ ] Check `manifest.json` formatting (valid JSON)
- [ ] Verify `sw.js` exists and is not empty

---

## 🚀 Pre-Upload Preparation

### cPanel Setup Checklist

**Step 1: Subdomain Creation**
- [ ] Chosen subdomain name (e.g., `manage`, `app`, `hotel`)
- [ ] Created subdomain in cPanel
- [ ] Noted document root path (e.g., `/public_html/manage/`)
- [ ] Verified subdomain is active (may take 1-5 minutes)

**Step 2: SSL/HTTPS Preparation**
- [ ] Checked if SSL is available in your hosting plan
- [ ] Located "SSL/TLS Status" in cPanel
- [ ] Ready to run AutoSSL after upload
- [ ] OR prepared Cloudflare account for free SSL

**Step 3: FTP Connection Test** (If using FTP)
- [ ] Tested FTP connection with FileZilla
- [ ] Successfully logged in
- [ ] Located subdomain folder
- [ ] Verified write permissions

---

## 📤 Upload Checklist

### Before Upload
- [ ] Empty subdomain folder is ready
- [ ] No existing `index.html` or conflicting files
- [ ] Have backup of any existing files (if applicable)

### Upload Methods

**Option A: cPanel File Manager**
- [ ] Logged into cPanel
- [ ] Opened File Manager
- [ ] Navigated to subdomain folder
- [ ] Clicked "Upload" button
- [ ] Selected `website.zip` OR all files from extracted folder
- [ ] Upload completed (100% progress)
- [ ] If uploaded ZIP: Extracted in place
- [ ] Deleted ZIP file after extraction

**Option B: FTP Upload**
- [ ] Connected to FTP server
- [ ] Navigated to subdomain folder
- [ ] Selected all files from extracted `dist/` folder
- [ ] Started upload (drag & drop or queue)
- [ ] Verified all files uploaded successfully
- [ ] Checked no upload errors in FileZilla log

### Post-Upload Verification
- [ ] All files visible in File Manager or FTP
- [ ] Folder structure preserved:
  ```
  /public_html/manage/
  ├── index.html
  ├── manifest.json
  ├── sw.js
  ├── musafir-logo-192.png
  ├── musafir-logo-512.png
  ├── _redirects
  └── assets/
      └── [all asset files]
  ```
- [ ] No files in wrong locations
- [ ] File names correct (case-sensitive!)

---

## 🔐 Permissions & Security

### File Permissions Setup

**Required Permissions:**
- [ ] All FILES: `644` (rw-r--r--)
  - Owner: Read + Write
  - Group: Read
  - Public: Read

- [ ] All FOLDERS: `755` (rwxr-xr-x)
  - Owner: Read + Write + Execute
  - Group: Read + Execute
  - Public: Read + Execute

**Apply Permissions:**
- [ ] Selected all files/folders in File Manager
- [ ] Clicked "Permissions" button
- [ ] Set correct values
- [ ] Checked "Recurse into subdirectories"
- [ ] Applied changes

**Security Check:**
- [ ] NO files have `777` permissions (security risk!)
- [ ] `.htaccess` file is `644`
- [ ] `sw.js` is `644` (not `755`)

---

## 🌐 SSL/HTTPS Setup

### Enable HTTPS (Required for PWA)

**Option A: cPanel AutoSSL**
- [ ] Navigated to "SSL/TLS Status" in cPanel
- [ ] Found subdomain in list
- [ ] Clicked "Run AutoSSL"
- [ ] Waited 2-5 minutes for installation
- [ ] Verified success message

**Option B: Let's Encrypt Manual**
- [ ] Navigated to "SSL/TLS" → "Manage SSL Sites"
- [ ] Selected subdomain
- [ ] Clicked "Install SSL certificate"
- [ ] Let's Encrypt selected
- [ ] Installed successfully

**Option C: Cloudflare (Free Alternative)**
- [ ] Created Cloudflare account
- [ ] Added domain
- [ ] Changed nameservers at domain registrar
- [ ] Waited for activation (5-60 minutes)
- [ ] Enabled "Always Use HTTPS"

**SSL Verification:**
- [ ] Visited `https://manage.yourdomain.com`
- [ ] Saw green padlock in browser
- [ ] Certificate is valid (not expired)
- [ ] No browser warnings

---

## 🧪 Testing Checklist

### Basic Functionality Tests

**Step 1: Site Loads**
- [ ] Visit: `https://manage.yourdomain.com`
- [ ] Page loads without errors
- [ ] Login page displays correctly
- [ ] Logo and styling appear

**Step 2: Login Test**
- [ ] Used default credentials:
  - Mobile: `01773342344`
  - Password: `admin1234`
- [ ] Successfully logged in
- [ ] Redirected to Dashboard

**Step 3: Navigation Test**
- [ ] Clicked Dashboard menu item
- [ ] Clicked Income page
- [ ] Clicked Expenses page
- [ ] Clicked Partners page
- [ ] Clicked Reports page
- [ ] All pages load correctly

**Step 4: Page Refresh Test**
- [ ] Navigated to Dashboard
- [ ] Pressed F5 (refresh)
- [ ] Page reloads correctly (NO 404 error)
- [ ] URL stays the same

**Step 5: Browser Console Check**
- [ ] Opened DevTools (F12)
- [ ] Checked Console tab
- [ ] NO red errors present
- [ ] Minor warnings acceptable

### PWA Features Tests

**Step 1: Service Worker**
- [ ] Opened DevTools → Application tab
- [ ] Clicked "Service Workers" in sidebar
- [ ] Service worker shows "activated and running"
- [ ] No registration errors

**Step 2: Offline Mode**
- [ ] With DevTools open: Network tab
- [ ] Selected "Offline" from dropdown
- [ ] Refreshed page (F5)
- [ ] Site loads from cache
- [ ] All functionality works offline

**Step 3: Mobile Installation** (Test on mobile device)
- [ ] Visited site on mobile browser
- [ ] "Add to Home Screen" prompt appeared
- [ ] OR found option in browser menu
- [ ] Installed app to home screen
- [ ] App icon appears correctly
- [ ] Opens in standalone mode (no browser UI)

**Step 4: Desktop Installation** (Chrome/Edge)
- [ ] Install icon in address bar (desktop)
- [ ] Clicked install button
- [ ] App installed as desktop app
- [ ] Opens in separate window
- [ ] Works like native app

### Functional Tests

**Data Entry Test:**
- [ ] Added new income entry
- [ ] Data saved in localStorage
- [ ] Refreshed page - data persists
- [ ] Deleted entry - data removed

**PDF Export Test:**
- [ ] Navigated to Reports page
- [ ] Selected date range
- [ ] Clicked "Export PDF"
- [ ] PDF downloaded successfully
- [ ] PDF contains correct data and formatting

**Charts Test:**
- [ ] Reports page shows line chart
- [ ] Reports page shows bar chart
- [ ] Charts display data correctly
- [ ] Charts responsive on resize

---

## 🐛 Troubleshooting Checklist

### If Site Shows White Page

**Check:**
- [ ] Browser console for JavaScript errors
- [ ] All files uploaded correctly
- [ ] File permissions set correctly (644/755)
- [ ] Clear browser cache (Ctrl+Shift+R)

### If 404 Error on Refresh

**Check:**
- [ ] `.htaccess` file exists in root folder
- [ ] Contact host to enable `mod_rewrite`
- [ ] Verify Apache server (not Nginx without config)

### If Service Worker Fails

**Check:**
- [ ] HTTPS is enabled (padlock icon)
- [ ] `sw.js` file exists and has correct permissions
- [ ] No Mixed Content warnings in console

### If PWA Can't Install

**Requirements:**
- [ ] HTTPS enabled ✓
- [ ] manifest.json accessible ✓
- [ ] Service worker registered ✓
- [ ] Icons (192 & 512) accessible ✓
- [ ] Run Lighthouse audit: DevTools → Lighthouse → PWA

### If Images Missing

**Check:**
- [ ] `assets/` folder uploaded completely
- [ ] File names match exactly (case-sensitive)
- [ ] Image permissions set to 644
- [ ] Network tab shows 404 on specific images

---

## 📝 Post-Deployment Tasks

### Immediate Actions
- [ ] Changed default admin password
  - Go to Users page
  - Change password from `admin1234`
  - Use strong password (8+ chars, mixed)

- [ ] Bookmarked site URL for easy access
- [ ] Shared URL with team members
- [ ] Documented deployment date and time

### Optional Enhancements
- [ ] Added Google Analytics tracking code
- [ ] Set up Cloudflare for CDN (if not already)
- [ ] Created backup of deployed files
- [ ] Scheduled regular backups

### Documentation
- [ ] Noted server location and hosting details
- [ ] Saved FTP credentials securely
- [ ] Documented any custom configurations
- [ ] Created deployment notes for future updates

---

## 🔄 Update Procedure Checklist

### For Future Updates

**Preparation:**
- [ ] Backup current live site files
- [ ] Test new version locally first
- [ ] Document changes made

**Update Process:**
- [ ] Download new `dist/` files
- [ ] Extract to temporary folder
- [ ] Compare with current live version
- [ ] Upload changed files only OR replace all
- [ ] Test immediately after upload
- [ ] Clear browser cache to see changes

**Rollback Plan:**
- [ ] Keep previous version backed up
- [ ] If issues: restore from backup
- [ ] Test thoroughly before confirming

---

## 📊 Performance Checklist

### Optional Performance Tests

**Load Speed:**
- [ ] First load: Under 3 seconds
- [ ] Subsequent loads: Under 1 second (cached)
- [ ] Test with: https://pagespeed.web.dev/

**Mobile Performance:**
- [ ] Responsive on mobile devices
- [ ] Touch interactions work smoothly
- [ ] Text readable without zoom

**Browser Compatibility:**
- [ ] Tested in Chrome ✓
- [ ] Tested in Firefox ✓
- [ ] Tested in Safari ✓
- [ ] Tested in Edge ✓

---

## 🎯 Final Verification

### Complete Deployment Checklist

**Files & Upload:**
- [x] All files downloaded
- [x] Files uploaded to correct location
- [x] Permissions set correctly
- [x] No upload errors

**Configuration:**
- [x] Subdomain created and active
- [x] SSL/HTTPS enabled
- [x] .htaccess working (no 404 on refresh)

**Functionality:**
- [x] Site loads correctly
- [x] Login works
- [x] Navigation works
- [x] Data persistence works
- [x] PDF export works

**PWA Features:**
- [x] Service worker registered
- [x] Offline mode works
- [x] Installable on mobile/desktop

**Security:**
- [x] HTTPS enabled
- [x] Default password changed
- [x] File permissions secure

---

## ✅ Deployment Complete!

**Your site is now live at:**
```
https://manage.yourdomain.com
```

**Default Login:**
- Mobile: `01773342344`
- Password: `admin1234` (CHANGE THIS!)

**Share with your team:**
- [ ] Sent URL to team members
- [ ] Provided login instructions
- [ ] Explained PWA installation

**Next Steps:**
- [ ] Start using the system
- [ ] Add your business data
- [ ] Train team members
- [ ] Set up regular backups

---

## 📞 Support Resources

**If you encounter issues:**

1. **Check this checklist** - Most issues covered above
2. **Review installation guides:**
   - `CPANEL_INSTALL.md` - Detailed step-by-step
   - `SHARED_HOSTING_QUICK.md` - Quick reference
   - `SHARED_HOSTING_GUIDE.md` - Comprehensive troubleshooting

3. **Contact hosting support** for:
   - mod_rewrite issues
   - SSL certificate problems
   - File permission questions
   - Server configuration

4. **Browser Developer Tools** (F12):
   - Console tab for errors
   - Network tab for failed requests
   - Application tab for PWA status

---

## 🎉 Congratulations!

You've successfully deployed your Restaurant Management System!

**System Features Now Available:**
✅ Income & expense tracking  
✅ Dividend distribution  
✅ Partner management  
✅ Staff management  
✅ Financial reports with PDF export  
✅ Offline functionality  
✅ Mobile app installation  

**Data Storage:**
⚠️ Remember: All data stored in browser localStorage (device-specific)

**For production use with cloud sync:**
Consider enabling Youware Backend for multi-device access and cloud storage.

---

**Checklist Version:** 1.0  
**Last Updated:** November 2025  
**For:** Restaurant Management System v1.0
