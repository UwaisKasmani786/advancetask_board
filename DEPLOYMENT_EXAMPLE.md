# Deployment Example: Vercel Step-by-Step

This guide walks you through deploying the Task Board application to Vercel (recommended hosting platform).

## Why Vercel?

- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Zero configuration needed
- ✅ Instant deployments
- ✅ Automatic previews for updates

## Prerequisites

1. GitHub, GitLab, or Bitbucket account (recommended)
2. OR Vercel CLI installed locally

## Method 1: Deploy via Git (Recommended)

### Step 1: Push Code to Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Task Board app"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/yourusername/taskboard-app.git

# Push to GitHub
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to https://vercel.com
2. Click **Sign Up** (or Log In if you have an account)
3. Choose "Continue with GitHub" (recommended)
4. Authorize Vercel to access your repositories

### Step 3: Import Project

1. Click **Add New Project**
2. Find your `taskboard-app` repository
3. Click **Import**

### Step 4: Configure Project

Vercel will auto-detect Vite. Verify settings:

```
Framework Preset: Vite
Build Command: vite build (or npm run build)
Output Directory: dist
Install Command: npm install
```

**Root Directory**: Leave empty (use root)

### Step 5: Deploy

1. Click **Deploy**
2. Wait 1-2 minutes for build to complete
3. Your app is live! 🎉

**Your URL**: `https://taskboard-app-xxxxx.vercel.app`

### Step 6: Verify Deployment

1. Click on the deployment URL
2. Test login: intern@demo.com / intern123
3. Create a task to verify functionality
4. Check that drag & drop works

## Method 2: Deploy via CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Enter your email and verify in your inbox.

### Step 3: Deploy from Project Directory

```bash
# Navigate to project root
cd taskboard-app

# Run deploy command
vercel
```

### Step 4: Answer Prompts

```
? Set up and deploy "~/taskboard-app"? [Y/n] Y
? Which scope do you want to deploy to? Your Name
? Link to existing project? [y/N] N
? What's your project's name? taskboard-app
? In which directory is your code located? ./
? Want to override the settings? [y/N] N
```

### Step 5: Deploy to Production

```bash
vercel --prod
```

**Your URL**: Will be displayed in terminal

## Method 3: Deploy via Drag & Drop

### Step 1: Build the Project

```bash
npm run build
```

This creates a `dist/` folder with production files.

### Step 2: Deploy to Vercel

1. Go to https://vercel.com/new
2. Drag and drop the `dist/` folder
3. Wait for deployment to complete

**Note**: This method doesn't support automatic updates. Use Git method for easier maintenance.

## Post-Deployment Steps

### 1. Custom Domain (Optional)

1. Go to your project dashboard
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Update DNS records as shown

### 2. Environment Variables (If Needed)

This app doesn't need environment variables, but if you add backend features:

1. Go to **Settings** → **Environment Variables**
2. Add your variables
3. Redeploy for changes to take effect

### 3. Configure Redirects (If Needed)

Create `vercel.json` in project root:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

This ensures React Router works correctly with refresh.

### 4. Enable Analytics (Optional)

1. Go to **Analytics** tab
2. Click **Enable**
3. View visitor stats

## Continuous Deployment

Once connected via Git, every push to main branch automatically deploys!

### Development Workflow

```bash
# Make changes to code
git add .
git commit -m "Add new feature"
git push

# Vercel automatically deploys
# View deployment at: https://taskboard-app-xxxxx.vercel.app
```

### Preview Deployments

Every pull request gets its own preview URL:

1. Create a new branch
2. Make changes
3. Push and create PR
4. Vercel creates preview deployment
5. Test before merging

## Troubleshooting

### Build Fails

**Error**: "Command failed: npm run build"

**Solution**:
```bash
# Test build locally first
npm run build

# If it fails locally, fix errors
# Then push again
```

### 404 on Refresh

**Error**: Refreshing the page shows 404

**Solution**: Add `vercel.json` with rewrites (see above)

### Environment Variables Not Working

**Error**: Variables are undefined

**Solution**:
1. Add variables in Vercel dashboard
2. Prefix with `VITE_` for Vite apps
3. Redeploy after adding

### Deployment is Slow

**Cause**: Large node_modules or dependencies

**Solution**:
```bash
# Check bundle size
npm run build

# Analyze bundle
npm install -g vite-bundle-visualizer
npx vite-bundle-visualizer
```

## Monitoring Your Deployment

### 1. View Logs

1. Go to project dashboard
2. Click on deployment
3. View **Build Logs** or **Function Logs**

### 2. Check Performance

1. Go to **Analytics**
2. View page load times
3. Check visitor stats

### 3. Set Up Notifications

1. Go to **Settings** → **Notifications**
2. Enable Slack/Discord/Email alerts
3. Get notified on deployment success/failure

## Updating Your Deployment

### For Git-Connected Projects

```bash
# Make changes
git add .
git commit -m "Update task board"
git push

# Vercel auto-deploys
```

### For CLI Deployments

```bash
# From project directory
vercel --prod
```

### For Drag & Drop Deployments

```bash
# Rebuild
npm run build

# Drag dist/ folder to Vercel again
```

## Cost & Limits

### Free Tier Includes:
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ HTTPS included
- ✅ Custom domains
- ✅ Automatic scaling

### Limits:
- 100 deployments per day
- 100 GB bandwidth per month
- 100 GB build minutes per month

**For this app**: Free tier is more than sufficient!

## Alternative Deployment Platforms

### Netlify (Similar to Vercel)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

### Cloudflare Pages

1. Go to pages.cloudflare.com
2. Connect Git repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy

## Example Deployment URLs

After deployment, you'll get URLs like:

**Production**:
```
https://taskboard-app.vercel.app
https://taskboard-app-123abc.vercel.app
https://your-custom-domain.com
```

**Preview** (for PRs):
```
https://taskboard-app-git-feature-username.vercel.app
```

## Sharing Your Deployment

Once deployed, share:

```
🎯 Task Board Application

📱 Live Demo: https://taskboard-app.vercel.app

🔐 Login:
Email: intern@demo.com
Password: intern123

💻 Source Code: https://github.com/username/taskboard-app
```

## Next Steps

After successful deployment:

1. ✅ Test all features on live URL
2. ✅ Share with stakeholders
3. ✅ Monitor analytics
4. ✅ Set up custom domain (optional)
5. ✅ Enable HTTPS (automatic on Vercel)

---

## Quick Commands Reference

```bash
# Vercel CLI Commands
vercel                    # Deploy to preview
vercel --prod            # Deploy to production
vercel ls                # List deployments
vercel rm <url>          # Remove deployment
vercel logs <url>        # View logs
vercel domains           # Manage domains
vercel env               # Manage environment variables

# Git Workflow
git add .
git commit -m "message"
git push                 # Triggers auto-deploy
```

---

**Deployment Time**: ~2 minutes  
**Build Time**: ~30-60 seconds  
**Result**: Production-ready app on global CDN! 🚀
