# ✅ Testing Checklist

Complete testing guide before deployment.

## 🏗️ Build Testing

### Local Development

```bash
# Start development server
npm run dev

# Should open at http://localhost:5173
# Hot reload should work on file changes
```

**Check:**
- [ ] Server starts without errors
- [ ] No console errors in browser
- [ ] Hot module replacement works
- [ ] TypeScript errors are caught

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Should open at http://localhost:4173
```

**Check:**
- [ ] Build completes without errors
- [ ] No TypeScript errors
- [ ] Bundle sizes are reasonable
- [ ] Preview works correctly

---

## 🎨 Visual Testing

### Desktop (1920x1080)

**Intro Sequence:**
- [ ] Name animation displays correctly
- [ ] Title and role appear
- [ ] Universe transition is smooth
- [ ] Grid background animates

**Universe View:**
- [ ] 3D scene loads and renders
- [ ] 5 characters are visible
- [ ] Characters float and rotate
- [ ] Stars background visible
- [ ] Camera auto-rotates smoothly
- [ ] Manual camera controls work (drag, zoom)

**Navigation:**
- [ ] Top bar displays correctly
- [ ] Bottom bar displays correctly
- [ ] All buttons are clickable
- [ ] Active states work
- [ ] Social links open correctly

**Character Interaction:**
- [ ] Hover effect on characters
- [ ] Click opens skill detail view
- [ ] Skill view displays all information
- [ ] Related projects appear
- [ ] Close button works

**Project View:**
- [ ] Environment background animates
- [ ] Project details display correctly
- [ ] GitHub link works
- [ ] Close button works
- [ ] Technologies display properly

**Contact View:**
- [ ] All contact cards display
- [ ] Email link works (mailto:)
- [ ] Phone link works (tel:)
- [ ] GitHub link opens
- [ ] Close button works

**About View:**
- [ ] Profile information displays
- [ ] Education timeline appears
- [ ] Skills cards render
- [ ] Close button works

### Tablet (768x1024)

**Check:**
- [ ] 3D scene scales appropriately
- [ ] Navigation adapts to tablet size
- [ ] Text is readable
- [ ] Buttons are tap-friendly
- [ ] Layouts switch to 2-column where appropriate

### Mobile (375x667)

**Check:**
- [ ] 3D scene works on small screen
- [ ] Single-column layouts
- [ ] Touch controls work
- [ ] Text is readable without zoom
- [ ] All buttons are easily tappable (44px minimum)
- [ ] No horizontal scroll

---

## 🎯 Functionality Testing

### Navigation Flow

**Test Path 1: Skill → Project → Back**
- [ ] Click character
- [ ] View skill details
- [ ] Click related project
- [ ] View project details
- [ ] Close back to universe
- [ ] No errors in console

**Test Path 2: Full Navigation**
- [ ] Click About
- [ ] Read about section
- [ ] Close
- [ ] Click Contact
- [ ] View contact info
- [ ] Close
- [ ] Click character
- [ ] Click project
- [ ] Return to universe

### Links Testing

**External Links:**
- [ ] GitHub profile opens in new tab
- [ ] LinkedIn profile opens in new tab
- [ ] CV downloads correctly
- [ ] Email opens mail client
- [ ] Phone opens dialer (mobile)

**Project Links:**
- [ ] All GitHub project URLs work
- [ ] Live demo links work (if any)
- [ ] No broken links

### Animations

**Smooth Transitions:**
- [ ] Intro → Universe
- [ ] Universe → Skill Detail
- [ ] Skill Detail → Project
- [ ] Close buttons fade out views
- [ ] No janky animations
- [ ] 60fps maintained

**Character Animations:**
- [ ] Idle floating works
- [ ] Orbiting particles work
- [ ] Hover scale effect
- [ ] Rotation continues smoothly

**Environment Backgrounds:**
- [ ] Space Station: stars and orbits
- [ ] Cyber Command: grid and scan lines
- [ ] Neural Lab: nodes and connections
- [ ] Data Center: data streams
- [ ] Civic Hub: network
- [ ] Code Realm: falling code

---

## ♿ Accessibility Testing

### Keyboard Navigation

**Test with Tab key only:**
- [ ] Can tab to all interactive elements
- [ ] Focus indicator visible
- [ ] Enter/Space activates buttons
- [ ] Escape closes modals
- [ ] Tab order is logical

### Screen Reader

**Test with screen reader enabled:**
- [ ] Page title is announced
- [ ] Navigation buttons have labels
- [ ] Interactive elements are described
- [ ] No "button" or "link" without context
- [ ] Skip to content option (if applicable)

### Reduced Motion

**Test with reduced motion enabled:**

**Windows:**
```
Settings → Ease of Access → Display → Show animations
```

**macOS:**
```
System Preferences → Accessibility → Display → Reduce motion
```

**Check:**
- [ ] Intro is skipped or simplified
- [ ] Animations are minimal
- [ ] Still functional without animations
- [ ] No disorienting motion

### Color Contrast

**Check with contrast checker:**
- [ ] Text on backgrounds meets WCAG AA (4.5:1)
- [ ] Important elements meet AAA (7:1)
- [ ] Links are distinguishable
- [ ] Focus indicators are visible

---

## 🚀 Performance Testing

### Lighthouse Audit

**Run in Chrome DevTools:**
```
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Select "Desktop" or "Mobile"
4. Click "Generate report"
```

**Target Scores:**
- [ ] Performance: 90+
- [ ] Accessibility: 90+
- [ ] Best Practices: 90+
- [ ] SEO: 90+

### Network Throttling

**Test with slow 3G:**
```
1. Open DevTools
2. Network tab
3. Set throttling to "Slow 3G"
4. Hard reload (Ctrl+Shift+R)
```

**Check:**
- [ ] Loading screen appears
- [ ] Site becomes interactive
- [ ] No infinite loading
- [ ] Reasonable load time (< 10s on slow 3G)

### Bundle Size

**Check build output:**
```bash
npm run build
```

**Verify:**
- [ ] Total gzipped < 500KB (acceptable)
- [ ] No unexpected large files
- [ ] Code splitting works
- [ ] Chunks load on demand

---

## 🌐 Browser Testing

### Chrome (90+)
- [ ] All features work
- [ ] 3D renders correctly
- [ ] Animations smooth
- [ ] No console errors

### Firefox (88+)
- [ ] All features work
- [ ] 3D renders correctly
- [ ] Animations smooth
- [ ] No console errors

### Safari (15+)
- [ ] All features work
- [ ] 3D renders correctly
- [ ] Animations smooth
- [ ] No console errors
- [ ] Webkit-specific styles work

### Edge (90+)
- [ ] All features work
- [ ] 3D renders correctly
- [ ] Animations smooth
- [ ] No console errors

### Mobile Safari (iOS)
- [ ] Site loads
- [ ] Touch controls work
- [ ] No horizontal scroll
- [ ] Layouts adapt

### Chrome Mobile (Android)
- [ ] Site loads
- [ ] Touch controls work
- [ ] No horizontal scroll
- [ ] Layouts adapt

---

## 🔒 Security Testing

### Content Security

**Check:**
- [ ] No inline scripts (unless necessary)
- [ ] External links have `rel="noopener noreferrer"`
- [ ] No sensitive data in source
- [ ] No hardcoded API keys
- [ ] Environment variables secure

### HTTPS

**After deployment:**
- [ ] Site serves over HTTPS
- [ ] No mixed content warnings
- [ ] SSL certificate valid
- [ ] HSTS header present (optional)

---

## 📱 Real Device Testing

### iOS Devices

**Test on actual iPhone:**
- [ ] Portrait orientation
- [ ] Landscape orientation
- [ ] Safari browser
- [ ] Chrome browser
- [ ] Smooth scrolling
- [ ] Touch interactions
- [ ] No layout issues

### Android Devices

**Test on actual Android phone:**
- [ ] Portrait orientation
- [ ] Landscape orientation
- [ ] Chrome browser
- [ ] Samsung Internet (if available)
- [ ] Smooth scrolling
- [ ] Touch interactions
- [ ] No layout issues

---

## 🐛 Error Handling

### Edge Cases

**Test:**
- [ ] Very slow network
- [ ] WebGL not supported (fallback)
- [ ] JavaScript disabled (graceful degradation)
- [ ] Very small screen (< 320px)
- [ ] Very large screen (> 2560px)

### Console Errors

**Check browser console:**
- [ ] No errors during normal use
- [ ] No warnings about deprecations
- [ ] No 404s for assets
- [ ] No CORS errors

---

## 📊 Analytics Testing (Post-Deployment)

**If using analytics:**
- [ ] Page views tracked
- [ ] Events tracked (button clicks)
- [ ] No duplicate tracking
- [ ] Privacy policy compliant

---

## ✅ Pre-Deployment Checklist

### Content Review

- [ ] Personal information correct
- [ ] All project descriptions accurate
- [ ] GitHub URLs correct
- [ ] LinkedIn URL correct
- [ ] Email correct
- [ ] Phone number correct (if shown)
- [ ] CV is latest version
- [ ] No placeholder text ("Lorem ipsum")
- [ ] No TODO comments in production

### SEO

- [ ] Page title appropriate
- [ ] Meta description compelling
- [ ] Keywords relevant
- [ ] Open Graph tags set
- [ ] Favicon shows correctly

### Final Build

```bash
# Clean build
rm -rf dist node_modules
npm install
npm run build
npm run preview
```

**Verify:**
- [ ] No build warnings
- [ ] Preview works perfectly
- [ ] All features functional
- [ ] Ready to deploy

---

## 🎉 Post-Deployment Checklist

### Immediate Checks (within 1 hour)

- [ ] Site loads at production URL
- [ ] HTTPS works
- [ ] All pages accessible
- [ ] No 404 errors
- [ ] Forms work (if any)
- [ ] Analytics tracking

### Within 24 Hours

- [ ] Google Search Console submitted
- [ ] Social media sharing works
- [ ] Mobile app links work
- [ ] Speed test run
- [ ] Lighthouse audit

### Within 1 Week

- [ ] Monitor analytics
- [ ] Check for 404s in logs
- [ ] Review user feedback
- [ ] Fix any reported issues

---

## 📝 Issue Tracking Template

**If you find issues:**

```
Issue: [Brief description]
Browser: [Chrome 120, Firefox 115, etc.]
Device: [Desktop, iPhone 13, etc.]
Steps to reproduce:
1. 
2. 
3. 

Expected: [What should happen]
Actual: [What actually happens]

Screenshots: [If applicable]
Console errors: [If any]
```

---

## 🚀 Ready to Launch?

**All items checked?**

✅ Build successful  
✅ Visual testing passed  
✅ Functionality working  
✅ Accessibility verified  
✅ Performance acceptable  
✅ Browser testing complete  
✅ Mobile testing done  
✅ Content reviewed  
✅ No console errors  
✅ Ready for the world  

**→ Deploy to production!** 🎉

See DEPLOYMENT.md for deployment instructions.

---

**Good testing makes great products.** ✨
