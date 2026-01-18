# Troubleshooting Blank Page Issue

## Quick Fix Steps

### 1. Check Browser Console
- Press `F12` or `Right-click > Inspect`
- Go to the **Console** tab
- Look for any red error messages
- Copy any errors you see

### 2. Common Issues and Solutions

#### Issue: "Cannot find module" or import errors
**Solution:**
```bash
cd frontend
npm install
npm run dev
```

#### Issue: React rendering errors
**Solution:** The ErrorBoundary should now catch these. Check the console.

#### Issue: Port already in use
**Solution:** 
- Close other applications using port 3000
- Or change port in `vite.config.js`

#### Issue: CORS errors
**Solution:** This is normal if backend isn't running. The app uses mock data.

### 3. Verify Installation

Make sure all dependencies are installed:
```bash
cd frontend
npm install
```

Check if node_modules exists:
```bash
dir node_modules
```

### 4. Clear Cache and Reinstall

If nothing works:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### 5. Check Browser

- Try a different browser (Chrome, Firefox, Edge)
- Disable browser extensions
- Try incognito/private mode
- Clear browser cache (Ctrl+Shift+Delete)

### 6. Check Terminal Output

When you run `npm run dev`, you should see:
```
✓ ready in xxx ms

➜  Local:   http://localhost:3000/
```

If you see errors, share them.

## Still Not Working?

1. **Check the browser console** (F12) and share any errors
2. **Check the terminal** where `npm run dev` is running
3. **Verify the URL** - make sure you're visiting `http://localhost:3000` (not `localhost:3000` without http://)

## Expected Behavior

When working correctly, you should see:
- Header with "Abi Tex Daily" logo
- Navigation menu
- Hero banner section
- Category icons
- Product sections
- Footer

If you see a blank white page, there's likely a JavaScript error. Check the console!

