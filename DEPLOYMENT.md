# Vercel Deployment Guide for Spicerhaart Real Estate

This guide provides step-by-step instructions to deploy the Spicerhaart Real Estate website to Vercel.

## ✅ Pre-Deployment Checklist

Before deploying, ensure:

- [ ] Project builds successfully: `pnpm build`
- [ ] No TypeScript errors: `pnpm check`
- [ ] All pages load correctly: `pnpm dev`
- [ ] No Express server or `app.listen()` in code
- [ ] All images use external CDN URLs (not local files)
- [ ] Environment variables are documented

## 🚀 Deployment Methods

### Method 1: Vercel CLI (Recommended for First-Time Deployment)

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Build the Project**
```bash
pnpm build
```

**Step 3: Deploy**
```bash
vercel
```

**Step 4: Follow the Prompts**
- Link to existing project or create new one
- Confirm project name
- Confirm build settings
- Deployment will start automatically

**Step 5: Access Your Site**
- Vercel will provide a URL like: `https://spicerhaart-real-estate.vercel.app`
- Visit the URL to verify deployment

### Method 2: GitHub Integration (Recommended for Continuous Deployment)

**Step 1: Push to GitHub**
```bash
git add .
git commit -m "Initial commit: Spicerhaart Real Estate"
git push origin main
```

**Step 2: Connect to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Click "Import Git Repository"
4. Select your GitHub account
5. Search for and select your repository
6. Click "Import"

**Step 3: Configure Project**
- **Project Name**: `spicerhaart-real-estate` (or your choice)
- **Framework**: Select "Other" (it's a Vite project)
- **Root Directory**: `./` (default)
- **Build Command**: `pnpm build` (or `npm run build`)
- **Output Directory**: `dist/public`
- **Environment Variables**: Leave empty (unless needed)

**Step 4: Deploy**
- Click "Deploy"
- Wait for build to complete (usually 2-3 minutes)
- Access your site at the provided URL

**Step 5: Enable Auto-Deploy (Optional)**
- Any push to `main` branch will automatically redeploy
- Configure branch protection and deploy previews in Project Settings

### Method 3: Vercel Dashboard Upload

**Step 1: Go to Vercel Dashboard**
- Visit [vercel.com](https://vercel.com)
- Sign in or create account

**Step 2: Create New Project**
- Click "New Project"
- Click "Continue with Git" or "Import Project"

**Step 3: Upload Files**
- Drag and drop your project folder, or
- Connect your Git repository

**Step 4: Configure**
- Verify build settings
- Add environment variables if needed
- Click "Deploy"

## 🔧 Build Configuration

The project uses this build configuration:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist/public",
  "framework": "other"
}
```

**Important**: The output directory is `dist/public`, not `dist`.

## 🌐 Custom Domain Setup

### Add Custom Domain

1. Go to Project Settings → Domains
2. Click "Add Domain"
3. Enter your domain (e.g., `www.spicerhaart.com`)
4. Follow DNS configuration instructions

### DNS Configuration Options

**Option A: Using Vercel Nameservers (Recommended)**
- Update your domain registrar's nameservers to Vercel's:
  - `ns1.vercel-dns.com`
  - `ns2.vercel-dns.com`
  - `ns3.vercel-dns.com`
  - `ns4.vercel-dns.com`

**Option B: Using CNAME Record**
- Add CNAME record pointing to: `cname.vercel-dns.com`
- Update your domain registrar's DNS settings

**Option C: Using A Record**
- Add A record pointing to: `76.76.19.165`
- Update your domain registrar's DNS settings

## 📊 Monitoring & Analytics

### View Deployment Status
1. Go to Project Dashboard
2. Click "Deployments" tab
3. See all deployment history

### View Analytics
1. Go to Project Dashboard
2. Click "Analytics" tab
3. Monitor:
   - Page views
   - Unique visitors
   - Response times
   - Error rates

### View Logs
1. Go to Deployments tab
2. Click on a deployment
3. View build logs and runtime logs

## 🔒 Environment Variables

If you need environment variables (for future API keys, etc.):

1. Go to Project Settings → Environment Variables
2. Click "Add"
3. Enter variable name and value
4. Select environments (Production, Preview, Development)
5. Click "Save"
6. Redeploy for changes to take effect

Example:
```
API_KEY=your_api_key_here
API_URL=https://api.example.com
```

## 🚨 Troubleshooting

### Build Fails

**Error: "Cannot find module"**
- Run `pnpm install` locally
- Commit `pnpm-lock.yaml` to Git
- Redeploy

**Error: "Build command failed"**
- Check build logs in Vercel dashboard
- Verify `pnpm build` works locally
- Check for TypeScript errors: `pnpm check`

### Site Not Loading

**Blank page or 404 errors**
- Check that output directory is `dist/public`
- Verify all routes are configured in `App.tsx`
- Check browser console for errors

**Styles not loading**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check CSS is properly built in `dist/public/assets/`

### Performance Issues

**Slow loading**
- Check Vercel Analytics for bottlenecks
- Optimize images (use CDN URLs)
- Enable caching headers in `vercel.json`

## 📝 Vercel Configuration File (Optional)

Create `vercel.json` in project root for advanced configuration:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist/public",
  "framework": "other",
  "env": {
    "NODE_ENV": "production"
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600, s-maxage=3600"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/old-page",
      "destination": "/new-page",
      "permanent": true
    }
  ]
}
```

## 📈 Post-Deployment

### Verify Deployment

1. Visit your deployed URL
2. Test all pages:
   - Home page loads
   - Properties page displays listings
   - Property detail page works
   - Login/Signup pages accessible
   - Dashboard accessible (after login)
   - Contact form submits
   - No console errors

### Monitor Performance

1. Check Vercel Analytics
2. Monitor error rates
3. Track page load times
4. Review user feedback

### Set Up Monitoring (Optional)

- Enable Sentry for error tracking
- Set up Google Analytics
- Configure uptime monitoring
- Set up alerts for failures

## 🔄 Continuous Deployment

With GitHub integration, deployments happen automatically:

1. **Preview Deployments**: Every pull request gets a preview URL
2. **Production Deployments**: Merges to `main` deploy to production
3. **Automatic Rollback**: Revert to previous deployment if needed

### Revert a Deployment

1. Go to Deployments tab
2. Click on a previous deployment
3. Click "Promote to Production"

## 🆘 Support

- **Vercel Docs**: https://vercel.com/docs
- **Vercel Support**: https://vercel.com/support
- **Community**: https://github.com/vercel/vercel/discussions

## ✨ Next Steps

After successful deployment:

1. **Add Custom Domain**: Configure your domain
2. **Set Up Analytics**: Monitor traffic and performance
3. **Enable HTTPS**: Vercel provides free SSL certificates
4. **Configure Redirects**: Set up URL redirects if needed
5. **Add Environment Variables**: For future API keys
6. **Set Up CI/CD**: Configure automated testing

---

**Deployment Complete!** 🎉

Your Spicerhaart Real Estate website is now live on Vercel!
