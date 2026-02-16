# Setup & Deployment Guide

This guide will help you set up, run, test, and deploy the Task Board application.

## Table of Contents
1. [Quick Start](#quick-start)
2. [Development Setup](#development-setup)
3. [Testing](#testing)
4. [Building for Production](#building-for-production)
5. [Deployment Options](#deployment-options)
6. [Troubleshooting](#troubleshooting)

## Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Installation & Run

```bash
# 1. Extract the ZIP file
unzip taskboard-app.zip
cd taskboard-app

# 2. Install dependencies
npm install
# or
pnpm install
# or
yarn install

# 3. Start development server
npm run dev
# or
pnpm dev
# or
yarn dev

# 4. Open browser
# Navigate to http://localhost:5173
```

### Login Credentials
```
Email: intern@demo.com
Password: intern123
```

## Development Setup

### Project Structure
```
taskboard-app/
├── src/
│   ├── app/
│   │   ├── components/     # React components
│   │   ├── context/        # State management
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   ├── test/               # Test files
│   └── styles/             # CSS files
├── package.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Building
npm run build        # Build for production

# Testing
npm test             # Run all tests once
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Watch mode (auto re-run on file changes)
npm run test:watch

# With coverage report
npm run test:coverage
```

### Test Coverage

The project includes 3 comprehensive test suites:

1. **Authentication Tests** (`src/test/auth.test.tsx`)
   - Login/logout functionality
   - Session persistence

2. **Storage Tests** (`src/test/storage.test.ts`)
   - Data persistence
   - Error handling

3. **Task Context Tests** (`src/test/task-context.test.tsx`)
   - CRUD operations
   - State management

### Expected Test Output

```
✓ src/test/auth.test.tsx (3)
✓ src/test/storage.test.ts (4)
✓ src/test/task-context.test.tsx (3)

Test Files  3 passed (3)
     Tests  10 passed (10)
```

## Building for Production

### Build Command

```bash
npm run build
```

This will:
1. Type-check all TypeScript files
2. Bundle and minify JavaScript
3. Process and optimize CSS
4. Output to `dist/` directory

### Verify Build

After building, you can preview the production build locally:

```bash
# Using npx
npx vite preview

# Or install serve globally
npm install -g serve
serve -s dist
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow prompts**:
   - Link to existing project or create new
   - Use default settings
   - Deploy

**Live URL**: Your app will be live at `https://your-app.vercel.app`

### Option 2: Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod --dir=dist
   ```

**Live URL**: Your app will be live at `https://your-app.netlify.app`

### Option 3: GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install -D gh-pages
   ```

2. **Update `package.json`**:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update `vite.config.ts`** (add base path):
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   });
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

**Live URL**: `https://your-username.github.io/your-repo-name/`

### Option 4: Manual Deployment (Any Static Host)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload `dist/` folder** to your hosting provider:
   - AWS S3 + CloudFront
   - Azure Static Web Apps
   - Google Cloud Storage
   - DigitalOcean App Platform
   - Cloudflare Pages

### Deployment Checklist

Before deploying, ensure:

- ✅ All tests pass (`npm test`)
- ✅ Build completes without errors (`npm run build`)
- ✅ Preview build works locally (`npx vite preview`)
- ✅ Environment variables are set (if any)
- ✅ .gitignore includes `node_modules/` and `dist/`

## Environment Configuration

### For Different Environments

Create environment-specific files (optional):

```bash
# Development
.env.development

# Production
.env.production
```

No environment variables are currently required for this application since it uses localStorage.

## Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Specify a different port
npx vite --port 3000
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Tests Failing

```bash
# Clear test cache
npm test -- --clearCache

# Run tests with verbose output
npm test -- --reporter=verbose
```

### localStorage Not Working

- Check browser settings (localStorage might be disabled)
- Check browser privacy/incognito mode (localStorage is often disabled)
- Clear browser cache and try again

### Drag & Drop Not Working

- Ensure you're using a modern browser
- Check console for errors
- Try disabling browser extensions

## Performance Optimization

### Recommended Settings

1. **Enable compression** on your hosting provider
2. **Set cache headers** for static assets
3. **Use CDN** for global distribution
4. **Enable HTTPS** (most hosts do this by default)

### Build Optimizations (Already Configured)

- ✅ Code splitting
- ✅ Tree shaking
- ✅ Minification
- ✅ CSS optimization

## Support

For issues or questions:

1. Check the [README.md](./README.md) for documentation
2. Review test files for usage examples
3. Check browser console for errors

## Next Steps After Deployment

1. ✅ Test all features on deployed URL
2. ✅ Test on different devices and browsers
3. ✅ Share the demo credentials with users
4. ✅ Monitor for any errors

---

**Need Help?**

Common issues and their solutions are documented in the README.md file.
