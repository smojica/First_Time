#!/bin/bash

# Export Script for IONOS Deployment
# Simpletechnology.net Landing Page

echo "========================================="
echo "IONOS Export Script"
echo "Simpletechnology.net Landing Page"
echo "========================================="
echo ""

# Create export directory
export_dir="/app/ionos-export"
echo "Creating export directory..."
rm -rf "$export_dir"
mkdir -p "$export_dir"

# Copy build files
echo "Copying production build files..."
cp -r /app/frontend/build/* "$export_dir/"

# Create deployment instructions
cat > "$export_dir/DEPLOYMENT_INSTRUCTIONS.txt" << 'EOF'
========================================
IONOS DEPLOYMENT INSTRUCTIONS
Simpletechnology.net Landing Page
========================================

WHAT YOU HAVE:
--------------
All files in this folder are ready to upload to IONOS.

DEPLOYMENT STEPS:
-----------------

1. LOG INTO IONOS
   - Go to https://www.ionos.com
   - Log into your account
   - Navigate to your hosting package

2. ACCESS FILE MANAGER OR FTP
   Option A - IONOS File Manager:
   - Go to Hosting → File Manager
   - Navigate to your web root (usually 'public_html' or 'htdocs')
   
   Option B - FTP/SFTP:
   - Use FileZilla or similar FTP client
   - Connect using IONOS FTP credentials
   - Navigate to web root directory

3. UPLOAD ALL FILES
   - Upload ALL files and folders from this export package
   - Maintain the folder structure (especially /static folder)
   - Ensure index.html is in the root of your web directory

4. FILE STRUCTURE ON IONOS
   Your web root should look like:
   /public_html/ (or /htdocs/)
   ├── index.html
   ├── asset-manifest.json
   ├── favicon.ico
   ├── logo192.png
   ├── logo512.png
   ├── manifest.json
   ├── robots.txt
   └── static/
       ├── css/
       │   └── main.*.css
       ├── js/
       │   └── main.*.js
       └── media/

5. TEST YOUR WEBSITE
   - Visit your domain (e.g., https://yourdomain.com)
   - Your landing page should load immediately
   - Test navigation, buttons, and responsive design

TROUBLESHOOTING:
---------------

Problem: Blank page or 404 errors
Solution: Ensure index.html is in the correct root directory

Problem: Images not loading
Solution: Check that the /static folder uploaded correctly

Problem: CSS not applying
Solution: Clear browser cache and check /static/css folder exists

IMPORTANT NOTES:
---------------
- This is a STATIC website (no server-side code needed)
- Works on any basic IONOS hosting plan
- No database or PHP required
- All contact form buttons currently scroll to sections (no backend yet)

NEED BACKEND FEATURES?
---------------------
To add working contact forms or email notifications:
- Return to Emergent platform
- Request backend integration
- We'll add API endpoints and email functionality

For support, contact: support@simpletechnology.net

========================================
EOF

# Create README
cat > "$export_dir/README.md" << 'EOF'
# Simpletechnology.net - IONOS Export Package

## 📦 What's Included

This package contains the complete production build of your Simpletechnology.net landing page, ready to deploy on IONOS hosting.

## 🚀 Quick Start

1. Download all files from this folder
2. Log into your IONOS hosting account
3. Upload all files to your web root directory
4. Visit your domain - your site is live!

## 📁 File Structure

```
ionos-export/
├── index.html                  # Main landing page
├── static/                     # All assets
│   ├── css/                   # Stylesheets
│   ├── js/                    # JavaScript bundles
│   └── media/                 # Images and fonts
├── DEPLOYMENT_INSTRUCTIONS.txt # Detailed guide
└── README.md                  # This file
```

## 💡 Features Included

✅ Dark-themed professional design
✅ Responsive layout (mobile, tablet, desktop)
✅ IT Services showcase (Firewall, Server, Backup, Email)
✅ 3-tier pricing structure
✅ Smooth scroll navigation
✅ How It Works section
✅ Call-to-action sections

## 🔧 Technical Details

- **Type**: Static React Application
- **Build**: Production optimized
- **Size**: ~80KB (gzipped)
- **Browser Support**: All modern browsers
- **Hosting**: Any static hosting (IONOS, Netlify, Vercel, etc.)

## 📞 Support

For questions or modifications:
- Email: support@simpletechnology.net
- Return to Emergent platform for updates

---
Built with Emergent AI | December 2024
EOF

# Create a ZIP archive
echo "Creating ZIP archive..."
cd /app
zip -r ionos-export.zip ionos-export/ > /dev/null 2>&1

# Generate file list
echo "Generating file inventory..."
find "$export_dir" -type f > "$export_dir/FILE_LIST.txt"

echo ""
echo "========================================="
echo "✓ Export Complete!"
echo "========================================="
echo ""
echo "Location: /app/ionos-export/"
echo "ZIP File: /app/ionos-export.zip"
echo ""
echo "Files included:"
ls -lh "$export_dir" | tail -10
echo ""
echo "Total size:"
du -sh "$export_dir"
echo ""
echo "========================================="
echo "NEXT STEPS:"
echo "========================================="
echo "1. Download the ionos-export.zip file"
echo "2. Extract it on your computer"
echo "3. Follow DEPLOYMENT_INSTRUCTIONS.txt"
echo "4. Upload to IONOS via File Manager or FTP"
echo "========================================="
