# Blank Page Troubleshooting Checklist

## ✅ Quick Checks

### 1. Is the server running?
- Terminal should show: `➜  Local:   http://localhost:3000/`
- If not, run: `cd frontend && npm run dev`

### 2. Are you using the correct URL?
- ✅ Use: `http://localhost:3000`
- ❌ NOT: `localhost:3000` (missing http://)
- ❌ NOT: `file:///C:/...` (file protocol won't work)

### 3. Check Browser Console (F12)
Open browser DevTools (F12) and check Console tab for errors.

**Common errors to look for:**
- `Cannot find module`
- `Failed to load`
- `Uncaught Error`
- `ReferenceError`
- `TypeError`

### 4. Check Network Tab (F12 → Network)
- Refresh page (F5)
- Look for failed requests (RED)
- Check if `main.jsx` loads (should be 200 status)

### 5. Verify Installation
```bash
cd frontend
npm install
```

### 6. Test Simple Version
Temporarily rename files to test:
```bash
# Backup current App
mv src/App.jsx src/App-backup.jsx

# Use simple version
mv src/App-simple.jsx src/App.jsx

# Restart server
npm run dev
```

If simple version works, the issue is in the full App.jsx or its dependencies.

## 🔍 What to Check Next

### Check 1: Root Element
Open browser console and type:
```javascript
document.getElementById('root')
```
Should return: `<div id="root"></div>`

### Check 2: React Loading
Look for console messages:
- "🚀 Starting React app..."
- "✅ Root element found..."
- "✅ App rendered successfully"

### Check 3: Import Errors
Check if all imports work. Common issues:
- Missing `react-icons` package
- Missing `react-router-dom`
- Path errors in imports

### Check 4: Context Errors
The app uses Context API. Check for:
- "useAuth must be used within AuthProvider"
- "useCart must be used within CartProvider"

## 📋 Information Needed

Please provide:
1. **Browser console errors** (screenshot or copy text)
2. **Terminal output** from `npm run dev`
3. **Network tab** - any failed requests?
4. **Browser** you're using (Chrome/Firefox/Edge)
5. **What you see** - completely blank? Any text?

## 🚀 Quick Fix Attempts

### Fix 1: Clear Everything
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Fix 2: Check Node Version
```bash
node --version
```
Should be 16+ or 18+

### Fix 3: Try Different Port
Edit `vite.config.js`:
```javascript
server: {
  port: 3001,  // Change from 3000
}
```

### Fix 4: Disable Browser Extensions
- Try incognito/private mode
- Disable ad blockers
- Disable React DevTools temporarily

