# 🔧 Complete Troubleshooting Guide

Solutions for common issues when running the Travel Planner app.

---

## ❌ "Command not found: npm"

### Problem
You get an error when trying to run `npm install` or `npm start`

### Solutions

**Option 1: Install Node.js**
- Go to https://nodejs.org/
- Download the LTS version
- Follow installation wizard
- Restart your terminal
- Try again

**Option 2: Check if Node is installed**
```bash
node -v    # Should show version like v18.0.0
npm -v     # Should show version like 9.0.0
```

**Option 3: Add npm to PATH (Windows)**
- Right-click "This PC" → Properties
- Click "Advanced system settings"
- Click "Environment Variables"
- Add Node.js path: `C:\Program Files\nodejs`
- Restart terminal

---

## ❌ "Port 3000 already in use"

### Problem
```
Error: listen EADDRINUSE: address already in use :::3000
```

### Solutions

**Option 1: Use a different port**
```bash
npm start -- --port 3001
# App will open at http://localhost:3001
```

**Option 2: Kill the process using port 3000**

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
npm start
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
npm start
```

**Option 3: Wait a minute and try again**
- Sometimes the port needs time to free up

---

## ❌ "Cannot find module 'react'"

### Problem
```
Error: Cannot find module 'react'
```

### Solutions

**Option 1: Install dependencies**
```bash
npm install
```

**Option 2: Clear cache and reinstall**
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

**Option 3: Check package.json exists**
- Make sure you're in the `travel-planner` folder
- Look for `package.json` file
- Run `npm install` in that directory

---

## ❌ "App starts but shows blank page"

### Problem
The app loads but shows nothing, or just a white screen

### Solutions

**Option 1: Hard refresh the page**
- Windows: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`
- This clears the cache

**Option 2: Clear browser cache**
- Open DevTools: F12
- Right-click refresh button → "Empty cache and hard reload"

**Option 3: Check browser console for errors**
- Open DevTools: F12
- Go to "Console" tab
- Look for red error messages
- Copy the error and search for it

**Option 4: Check if React mounted**
```bash
# In DevTools Console, type:
console.log(document.getElementById('root'))
# Should show: <div id="root"></div>
```

---

## ❌ "API calls are failing"

### Problem
The weather or city search doesn't work, showing errors

### Solutions

**Option 1: Check .env file**
```bash
# Verify .env exists in project root
# Should contain:
# REACT_APP_WEATHER_API_KEY=...
# REACT_APP_GEODB_API_KEY=...
```

**Option 2: Verify API keys**
- Check OpenWeatherMap key: https://openweathermap.org/api
- Check GeoDB key: https://rapidapi.com/wirefreethought/api/geodb-cities
- Make sure keys are copied correctly (no spaces)

**Option 3: Check rate limits**
- Some APIs have free tier limits
- Wait a few minutes and try again
- Check API documentation for limits

**Option 4: Check network in DevTools**
```
F12 → Network tab
Try searching for a city
Check the API request:
  - Should show status 200 (success)
  - Should show response data
  - If 429: Rate limit exceeded
  - If 401: Invalid API key
```

**Option 5: Test with curl**
```bash
# Test OpenWeatherMap API
curl "https://api.openweathermap.org/data/2.5/weather?q=Paris&appid=YOUR_KEY&units=metric"

# Should return JSON with weather data
```

---

## ❌ "Can't login / Login doesn't work"

### Problem
Login button doesn't work or credentials aren't accepted

### Solutions

**Option 1: Any credentials should work**
- The demo uses mock authentication
- Try: `email@example.com` / `password123`
- Just make sure both fields are filled

**Option 2: Check browser console**
- Open F12 → Console
- Look for error messages
- Should see successful login

**Option 3: Check localStorage**
- F12 → Application → Local Storage
- Look for `authToken` key
- If exists, login worked

**Option 4: Clear localStorage**
```javascript
// In DevTools Console:
localStorage.clear()
location.reload()
// Then try logging in again
```

---

## ❌ "Can't find my trips / Data disappeared"

### Problem
Trips are missing or localStorage is empty

### Solutions

**Option 1: Check localStorage**
```
F12 → Application → Local Storage
Look for "trips" key
Should be a JSON string with your trips
```

**Option 2: Check if in private/incognito mode**
- Private mode doesn't persist data
- Use normal browsing mode

**Option 3: Clear corrupted data**
```javascript
// In DevTools Console:
localStorage.removeItem('trips')
localStorage.removeItem('authToken')
location.reload()
// App will reset, you'll need to login again
```

**Option 4: Check browser storage quota**
- F12 → Application → Storage
- Check "Used" space
- If close to limit, clear old data

---

## ❌ "Dark theme doesn't work"

### Problem
Theme toggle doesn't change colors or looks broken

### Solutions

**Option 1: Hard refresh**
```
Windows: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

**Option 2: Check DevTools**
- F12 → Elements
- Look for `data-theme="dark"` on `<html>` tag
- If missing, theme toggle didn't work

**Option 3: Check localStorage**
- F12 → Application → Local Storage
- Look for `theme` key
- Should be "light" or "dark"

**Option 4: Check CSS variables**
```javascript
// In DevTools Console:
getComputedStyle(document.documentElement)
  .getPropertyValue('--accent')
// Should return color code
```

---

## ❌ "npm start is very slow"

### Problem
`npm start` takes forever to start the dev server

### Solutions

**Option 1: Check system resources**
- Open Task Manager (Windows) or Activity Monitor (Mac)
- Check CPU and disk usage
- Close other heavy applications

**Option 2: Check node_modules size**
```bash
du -sh node_modules
# If > 1GB, consider reinstalling
```

**Option 3: Clear npm cache**
```bash
npm cache clean --force
npm install
npm start
```

**Option 4: Use faster package manager**
```bash
# Try yarn instead of npm
npm install -g yarn
yarn install
yarn start
```

---

## ❌ "Build fails with npm run build"

### Problem
```
npm run build fails with errors
```

### Solutions

**Option 1: Check for syntax errors**
- Look at error message in terminal
- Find the file and line number
- Fix the error

**Option 2: Clear build artifacts**
```bash
rm -rf build node_modules package-lock.json
npm install
npm run build
```

**Option 3: Check environment**
```bash
# Verify you're in the right directory
pwd  # Should end with /travel-planner

# Check Node version
node -v  # Should be 14+

# Check npm version
npm -v   # Should be 6+
```

**Option 4: Build with verbose output**
```bash
npm run build -- --verbose
# Shows more details about what's happening
```

---

## ❌ "Can't deploy to Vercel/Netlify"

### Problem
Deployment fails or app doesn't work after deployment

### Solutions

**Option 1: Check build completes locally**
```bash
npm run build
# Should create /build folder without errors
```

**Option 2: Verify .env on deployment platform**
- Vercel: Settings → Environment Variables
- Netlify: Settings → Build & Deploy → Environment
- Add: `REACT_APP_WEATHER_API_KEY`, `REACT_APP_GEODB_API_KEY`

**Option 3: Check deployment logs**
- Vercel: Deployments → Click deployment → Logs
- Netlify: Deploys → Click deploy → View logs
- Look for error messages

**Option 4: Test build locally**
```bash
npm run build
npm install -g serve
serve -s build
# Should work at http://localhost:3000
```

---

## ❌ "localhost:3000 shows different app or 404"

### Problem
Port 3000 is running something else

### Solutions

**Option 1: Check what's running**
```bash
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000
```

**Option 2: Kill the process**
```bash
# Windows (with PID from above)
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Option 3: Use a different port**
```bash
npm start -- --port 3001
```

---

## ❌ "Changes in code don't appear"

### Problem
Editing code doesn't update the app

### Solutions

**Option 1: Hard refresh**
- Windows: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

**Option 2: Restart dev server**
```bash
# In terminal, press Ctrl+C
# Wait for server to stop
npm start
```

**Option 3: Check file was saved**
- Look at file in editor
- Make sure changes are visible
- Check file timestamp

**Option 4: Check for CSS Modules**
- If editing CSS, might be cached
- Hard refresh (Ctrl+Shift+R)

---

## ❌ "Get 'localStorage is not defined' error"

### Problem
```
ReferenceError: localStorage is not defined
```

### Solutions

**Option 1: You're in private/incognito mode**
- Exit private mode
- Use normal browsing

**Option 2: Browser doesn't support localStorage**
- Check browser compatibility
- Most modern browsers support it
- Update your browser

**Option 3: localStorage is disabled**
- Check browser settings
- Enable localStorage if disabled

---

## ✅ Everything Works - Common Successes

If you see these, everything is working correctly:

✓ App opens at http://localhost:3000  
✓ Can login with any credentials  
✓ Can search for cities and see results  
✓ Weather card displays with temperature  
✓ Can create, edit, delete trips  
✓ Dark theme toggle works  
✓ Data persists after refresh  
✓ No red errors in console (F12)

---

## 🆘 Still Having Issues?

### Step 1: Gather information
```bash
# Show your system info
node -v
npm -v
npm list react
```

### Step 2: Check the documentation
- [README.md](./README.md) - Full documentation
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Debugging section
- [SETUP.md](./SETUP.md) - Common issues

### Step 3: Check browser console
- F12 → Console tab
- Look for red error messages
- Copy the full error message

### Step 4: Check network
- F12 → Network tab
- Look for failed requests (red)
- Check API responses

### Step 5: Clear everything
```bash
# Nuclear option - clears all caches
rm -rf node_modules package-lock.json .git/refs/heads/*
npm install
npm start
```

---

## 💡 Pro Tips

1. **Always check the browser console first** (F12 → Console)
2. **Hard refresh often fixes issues** (Ctrl+Shift+R)
3. **Restart the dev server** if files aren't updating
4. **Check your internet connection** for API issues
5. **Clear localStorage** if data seems corrupted
6. **Use verbose mode** for more details (`npm start -- --verbose`)

---

## 📞 Quick Reference

| Error | Solution |
|-------|----------|
| Port in use | Use different port: `npm start -- --port 3001` |
| Module not found | Run `npm install` |
| Blank page | Hard refresh: `Ctrl+Shift+R` |
| API failing | Check .env and API keys |
| Can't login | Use any email/password in demo |
| Theme not working | Hard refresh page |
| Data disappeared | Check localStorage (F12 → Application) |
| Build fails | Check for syntax errors, reinstall |
| Slow performance | Close other apps, clear cache |

---

**Still stuck? Read the full documentation or check the code comments!** 💪

They're detailed and explain the "why" behind everything.
