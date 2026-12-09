# Contributing to Interactive Technology Universe

Thank you for your interest in contributing! This portfolio is personal but improvements and fixes are welcome.

## 🎯 Areas Open for Contribution

### ✅ Welcome Contributions

- **Bug fixes** — Animation issues, layout problems, broken links
- **Performance improvements** — Optimize 3D rendering, reduce bundle size
- **Accessibility enhancements** — Better screen reader support, keyboard nav
- **Documentation improvements** — Clearer guides, better examples
- **Browser compatibility fixes** — Cross-browser issues
- **Mobile optimizations** — Better touch interactions, performance

### ⚠️ Ask First

- **New features** — Discuss in an issue first
- **Major refactoring** — Must align with portfolio goals
- **Design changes** — Visual design is intentional
- **New dependencies** — Must justify bundle size impact

### ❌ Not Accepting

- **Personal content changes** — This is my personal portfolio
- **Alternative design themes** — Design is carefully crafted
- **Removal of features** — All features are intentional

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20.x)
- npm 9+
- Git

### Setup

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR_USERNAME/roshan-portfolio-final.git
cd roshan-portfolio-final

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

---

## 🔧 Development Workflow

### 1. Create a Branch

```bash
git checkout -b fix/animation-bug
# or
git checkout -b feat/performance-improvement
```

**Branch naming:**
- `fix/` — Bug fixes
- `feat/` — New features
- `docs/` — Documentation
- `perf/` — Performance improvements
- `a11y/` — Accessibility improvements

### 2. Make Changes

**Follow these guidelines:**

- Use TypeScript strictly (no `any` types)
- Follow existing code style
- Write clear comments for complex logic
- Keep components focused and small
- Optimize for performance

### 3. Test Your Changes

```bash
# Type-check
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

**Test checklist:**
- [ ] No TypeScript errors
- [ ] Builds successfully
- [ ] No console errors
- [ ] Works on Chrome, Firefox, Safari
- [ ] Works on mobile devices
- [ ] Animations are smooth (60fps)
- [ ] Keyboard navigation works
- [ ] Screen reader compatible

### 4. Commit Your Changes

```bash
git add .
git commit -m "fix: resolve animation flickering on mobile"
```

**Commit message format:**
```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `fix:` — Bug fix
- `feat:` — New feature
- `perf:` — Performance improvement
- `docs:` — Documentation
- `style:` — Code style (formatting, no logic change)
- `refactor:` — Code refactoring
- `test:` — Adding tests
- `chore:` — Maintenance tasks

**Examples:**
```
fix: resolve character hover effect on Safari
feat: add lazy loading for 3D models
perf: optimize particle system rendering
docs: improve deployment guide clarity
a11y: add ARIA labels to navigation buttons
```

### 5. Push and Create PR

```bash
git push origin fix/animation-bug
```

Then create a Pull Request on GitHub with:
- Clear title describing the change
- Description of what and why
- Screenshots/videos if visual changes
- Link to related issues

---

## 📋 Code Style Guidelines

### TypeScript

```typescript
// ✅ Good
interface CharacterProps {
  character: SkillCharacter;
  onClick: () => void;
  isSelected: boolean;
}

export function SkillCharacter({ character, onClick, isSelected }: CharacterProps) {
  // Implementation
}

// ❌ Bad
export function SkillCharacter(props: any) {
  // Implementation
}
```

### React Components

```typescript
// ✅ Good — Functional component with TypeScript
export function MyComponent({ prop1, prop2 }: Props) {
  const [state, setState] = useState<Type>(initialValue);
  
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
}

// ❌ Bad — No types, unclear structure
export function MyComponent(props) {
  const [state, setState] = useState();
  // ...
}
```

### File Organization

```typescript
// Order of imports
import { useState, useEffect } from 'react';        // React imports
import { Canvas } from '@react-three/fiber';        // Third-party
import { MyComponent } from './MyComponent';        // Local components
import type { MyType } from '../types';             // Types
import { myUtil } from '../utils';                  // Utils

// Order within component
export function MyComponent() {
  // 1. Hooks
  const [state, setState] = useState();
  const data = useCustomHook();
  
  // 2. Effects
  useEffect(() => {}, []);
  
  // 3. Handlers
  const handleClick = () => {};
  
  // 4. Render
  return <div />;
}
```

### CSS/Tailwind

```typescript
// ✅ Good — Organized classes
<div className="
  flex items-center justify-between
  p-6 rounded-2xl
  bg-white/5 backdrop-blur-md
  border border-white/10
  hover:bg-white/10 transition-all
">

// ❌ Bad — Random order
<div className="border hover:bg-white/10 p-6 flex bg-white/5 items-center rounded-2xl">
```

**Class order:**
1. Display/Layout (flex, grid, block)
2. Positioning (relative, absolute)
3. Sizing (w-full, h-screen)
4. Spacing (p-4, m-2)
5. Typography (text-lg, font-bold)
6. Colors (bg-black, text-white)
7. Effects (opacity, blur)
8. Transitions (transition-all)

---

## 🎨 Design Guidelines

### Colors

Use existing color system:
```typescript
Cybersecurity: #67DF70 (Green)
AI/ML: #CEBDFF (Purple)
Space Tech: #7BD0FF (Cyan)
```

### Animations

- Keep animations smooth (60fps)
- Duration: 0.3s for quick, 0.8s for entrances
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Respect `prefers-reduced-motion`

### Spacing

Use Tailwind's spacing scale:
```
xs: 1-2 (4-8px)
sm: 3-4 (12-16px)
md: 6-8 (24-32px)
lg: 12-16 (48-64px)
xl: 24-32 (96-128px)
```

---

## 🧪 Testing Guidelines

### Manual Testing

**Required before PR:**
- Desktop: Chrome, Firefox, Safari
- Mobile: iOS Safari, Chrome Android
- Keyboard navigation
- Screen reader (NVDA/VoiceOver)

### Performance Testing

```bash
# Build and check bundle size
npm run build

# Should be:
# - Main JS: < 100KB gzipped
# - Animation: < 100KB gzipped
# - Three.js: < 400KB gzipped
```

### Accessibility Testing

```bash
# Run with screen reader enabled
# Test keyboard navigation:
# - Tab through elements
# - Enter/Space to activate
# - Escape to close modals
```

---

## 📦 Pull Request Process

### Before Submitting

1. **Self-review your code**
   - Read through every line
   - Remove console.logs
   - Remove commented code
   - Check for TODOs

2. **Test thoroughly**
   - Follow testing checklist
   - Try to break your feature
   - Test edge cases

3. **Update documentation**
   - Update README if needed
   - Add code comments
   - Update type definitions

### PR Description Template

```markdown
## What
Brief description of changes

## Why
Why this change is needed

## How
How you implemented it

## Testing
What testing you did

## Screenshots
Add if relevant

## Checklist
- [ ] TypeScript errors resolved
- [ ] Builds successfully
- [ ] Tested on multiple browsers
- [ ] Tested on mobile
- [ ] No console errors
- [ ] Documentation updated
```

### Review Process

1. **Automated checks** must pass
   - TypeScript compilation
   - Build success
   - No lint errors

2. **Code review**
   - Code quality
   - Performance impact
   - Accessibility
   - Design consistency

3. **Testing verification**
   - Manual testing
   - Cross-browser
   - Mobile devices

4. **Approval and merge**
   - Approved by maintainer
   - Squash and merge
   - Delete branch

---

## 🐛 Reporting Bugs

### Before Reporting

- Check existing issues
- Try latest version
- Reproduce in production build

### Bug Report Template

```markdown
**Describe the bug**
Clear description of what's wrong

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
Add screenshots

**Environment:**
- Browser: [e.g., Chrome 120]
- Device: [e.g., iPhone 13, Desktop]
- OS: [e.g., Windows 11, iOS 16]

**Console errors**
Any errors in browser console
```

---

## 💡 Suggesting Features

### Before Suggesting

- Check if already suggested
- Ensure it aligns with portfolio goals
- Consider bundle size impact

### Feature Request Template

```markdown
**Problem**
What problem does this solve?

**Solution**
Describe your proposed solution

**Alternatives**
Other solutions considered

**Impact**
- Performance: [increase/decrease/neutral]
- Bundle size: [+XXkB / no change]
- Accessibility: [improves/no impact]

**Willing to implement?**
[ ] Yes, I can submit a PR
[ ] No, just suggesting
```

---

## 🎓 Learning Resources

If you're new to the tech stack:

- **React:** [React Docs](https://react.dev)
- **TypeScript:** [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- **Three.js:** [Three.js Docs](https://threejs.org/docs/)
- **React Three Fiber:** [R3F Docs](https://docs.pmnd.rs/react-three-fiber)
- **Framer Motion:** [Framer Docs](https://www.framer.com/motion/)
- **Tailwind CSS:** [Tailwind Docs](https://tailwindcss.com/docs)

---

## 📞 Communication

- **Issues:** Use GitHub issues for bugs and features
- **Discussions:** Use GitHub discussions for questions
- **Security:** Email security issues to roshanbheel160@gmail.com

---

## 🙏 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Credited in release notes
- Mentioned in documentation (if significant contribution)

---

## ⚖️ License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to making this portfolio even better!** 🚀
