# Spicerhaart Real Estate Firm - Modern Luxury Real Estate Website

A fully responsive, production-ready real estate website built with React 19, Tailwind CSS 4, and designed for immediate deployment on Vercel.

## Features

### Core Features
- **Landing Page**: Hero section with search bar, featured properties, testimonials, and call-to-action buttons
- **Property Listings**: Browse all properties with advanced filtering by location, type, and price
- **Property Details**: Comprehensive property information with images, features, and contact forms
- **User Authentication**: Simulated login/signup system using localStorage
- **User Dashboard**: View profile, saved properties, and property inquiries
- **Add Property**: Agents can list new properties with full details
- **Contact System**: General contact form and property-specific inquiry forms

### Design Features
- **Minimalist Luxury Aesthetic**: Premium design with gold accents and elegant typography
- **Playfair Display & Lato Fonts**: Professional serif and sans-serif combination
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Subtle transitions and hover effects
- **Accessibility**: Semantic HTML and keyboard navigation support

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom theme
- **Routing**: Wouter (lightweight client-side router)
- **UI Components**: shadcn/ui components
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)
- **Build Tool**: Vite
- **Deployment**: Vercel (static frontend)

## Project Structure

```
spicerhaart-real-estate/
├── client/
│   ├── public/              # Static assets (favicon, robots.txt)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── PropertyCard.tsx
│   │   │   └── ...
│   │   ├── pages/           # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Properties.tsx
│   │   │   ├── PropertyDetail.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AddProperty.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main router and layout
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles and theme
│   └── index.html           # HTML template
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/pnpm
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spicerhaart-real-estate
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Development

### Available Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build locally
- `pnpm check` - Run TypeScript type checking
- `pnpm format` - Format code with Prettier

### Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, search, and featured listings |
| Properties | `/properties` | Browse all properties with filters |
| Property Detail | `/property/:id` | Individual property details and inquiry form |
| Login | `/login` | User login (simulated) |
| Signup | `/signup` | User registration (simulated) |
| Dashboard | `/dashboard` | User profile and saved properties |
| Add Property | `/add-property` | List new property (agent feature) |
| Contact | `/contact` | General contact form and FAQ |

## Authentication

The application uses **simulated authentication** with localStorage:
- User data is stored in browser's localStorage
- No backend server required
- Demo credentials: `demo@example.com` / `demo123`

For production, replace localStorage with actual authentication:
```typescript
// Replace localStorage calls with your API
// Example: const response = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) })
```

## Data Storage

All data is stored in browser's localStorage:
- **User**: `localStorage.getItem('user')`
- **Auth Token**: `localStorage.getItem('authToken')`
- **Saved Properties**: `localStorage.getItem('savedProperties')`
- **Inquiries**: `localStorage.getItem('inquiries')`
- **Contact Messages**: `localStorage.getItem('contactMessages')`

For production, implement a proper backend database.

## Deployment on Vercel

### Step 1: Prepare for Deployment

The project is already configured for Vercel deployment. Ensure:
- ✅ No Express server or app.listen() in the code
- ✅ All pages are static or client-side rendered
- ✅ Build succeeds: `pnpm build`

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
npm install -g vercel
vercel
```

**Option B: Using GitHub Integration**
1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

**Option C: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from Git or upload files
4. Configure settings (optional)
5. Click "Deploy"

### Step 3: Configure Environment Variables (if needed)

In Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add any required variables
3. Redeploy

### Step 4: Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Performance Optimization

The build is optimized for production:
- ✅ Code splitting and lazy loading
- ✅ CSS minification and purging
- ✅ JavaScript minification
- ✅ Image optimization ready (use CDN URLs)
- ✅ Gzip compression enabled on Vercel

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Update Company Information

Edit `client/src/components/Footer.tsx`:
```typescript
// Update company details
<span>+1 (555) 123-4567</span>  // Change phone
<span>info@spicerhaart.com</span> // Change email
<span>123 Luxury Lane</span>      // Change address
```

### Update Theme Colors

Edit `client/src/index.css`:
```css
:root {
  --primary: oklch(0.55 0.15 40);  /* Gold accent */
  --background: oklch(0.98 0.001 60); /* Off-white */
  --foreground: oklch(0.15 0.02 65); /* Deep charcoal */
}
```

### Add Properties

Edit `client/src/pages/Home.tsx` and `client/src/pages/Properties.tsx`:
```typescript
const FEATURED_PROPERTIES = [
  {
    id: '1',
    title: 'Your Property Title',
    price: 1000000,
    location: 'City, State',
    image: 'https://your-image-url.com/image.jpg',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3000,
    type: 'House',
  },
  // Add more properties...
];
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Development Server Issues
```bash
# Kill existing process and restart
pnpm dev
```

### Styles Not Applied
- Ensure Tailwind CSS is properly imported in `index.css`
- Check that class names are valid Tailwind utilities
- Rebuild CSS: `pnpm build`

## Future Enhancements

- [ ] Backend API integration (Node.js/Express)
- [ ] Real database (PostgreSQL/MongoDB)
- [ ] Real authentication (JWT/OAuth)
- [ ] Email notifications
- [ ] Payment processing (Stripe)
- [ ] Admin dashboard
- [ ] Advanced property search
- [ ] Virtual property tours
- [ ] Mobile app

## License

© 2024 Spicerhaart Real Estate Firm. All rights reserved.

## Support

For questions or issues, contact: info@spicerhaart.com

---

**Ready to Deploy?** Run `pnpm build` and push to Vercel!
