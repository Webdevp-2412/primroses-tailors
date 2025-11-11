# StyleHub E-Commerce Website - Deployment Guide

## Overview
This guide will help you deploy your StyleHub e-commerce website to production using Vercel, GitHub, and optionally a database.

## Prerequisites
- GitHub account
- Vercel account (free tier available)
- Git installed on your computer

---

## Step 1: Download and Setup Locally

1. **Download the code**:
   - Click the three dots (⋯) in the top right of v0
   - Select "Download ZIP"
   - Extract the ZIP file to your desired location

2. **Install dependencies**:
   \`\`\`bash
   cd stylehub-ecommerce
   npm install
   \`\`\`

3. **Run locally to test**:
   \`\`\`bash
   npm run dev
   \`\`\`
   Open http://localhost:3000 in your browser

---

## Step 2: Push to GitHub

### Option A: Using v0's GitHub Integration (Easiest)
1. Click the GitHub icon in the top right of v0
2. Follow the prompts to create a new repository
3. Your code will be automatically pushed to GitHub

### Option B: Manual Setup
1. Create a new repository on GitHub.com
2. In your project folder, run:
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   \`\`\`

---

## Step 3: Deploy to Vercel

### Option A: Using v0's Publish Button (Fastest)
1. Click the **"Publish"** button in v0
2. Your site will be automatically deployed to Vercel
3. You'll receive a live URL like: `your-site.vercel.app`

### Option B: Manual Deployment
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js
5. Click "Deploy"

---

## Step 4: Current Data Storage

### LocalStorage (Current Setup)
Your website currently uses browser localStorage for:
- Product inventory
- Shopping cart data
- Admin changes

**Limitations:**
- Data is stored per-device/browser
- Clearing browser cache deletes data
- Not suitable for production with multiple users

---

## Step 5: Adding a Database (Optional but Recommended)

To make your website truly dynamic with persistent data across all users, you can add a database integration:

### Recommended Option: Supabase (Free Tier Available)

1. **Create Supabase Account**:
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and API key

2. **Database Setup**:
   Create these tables in Supabase SQL Editor:

   \`\`\`sql
   -- Products table
   CREATE TABLE products (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     name TEXT NOT NULL,
     description TEXT,
     price DECIMAL(10,2) NOT NULL,
     image TEXT,
     category TEXT NOT NULL,
     quantity INTEGER DEFAULT 0,
     featured BOOLEAN DEFAULT false,
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Cart items table
   CREATE TABLE cart_items (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id TEXT NOT NULL,
     product_id UUID REFERENCES products(id),
     quantity INTEGER DEFAULT 1,
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Insert sample products
   INSERT INTO products (name, description, price, image, category, quantity, featured)
   VALUES
     ('Classic Cotton T-Shirt', 'Premium quality cotton t-shirt', 29.99, '/white-cotton-tshirt.jpg', 'men', 50, true),
     ('Elegant Summer Dress', 'Flowing summer dress', 79.99, '/elegant-summer-dress.png', 'women', 30, true),
     ('Professional Blazer', 'Sharp business blazer', 149.99, '/professional-business-blazer.jpg', 'business', 25, true);
   \`\`\`

3. **Add Environment Variables in Vercel**:
   - Go to your Vercel project settings
   - Navigate to "Environment Variables"
   - Add:
     \`\`\`
     NEXT_PUBLIC_SUPABASE_URL=your-project-url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     \`\`\`

4. **Update Code to Use Supabase**:
   You would need to modify `lib/store.ts` to fetch from Supabase instead of localStorage. This requires some code changes which can be done later.

---

## Step 6: Custom Domain (Optional)

1. Purchase a domain from a registrar (Namecheap, GoDaddy, etc.)
2. In Vercel:
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

---

## Step 7: Admin Access

Your admin panel is accessible at:
- `https://your-site.vercel.app/admin`

**Current Admin Features:**
- Add/edit/delete products
- Manage inventory
- View analytics
- Category management

**Note:** Currently there's no authentication. To add secure admin login, you would need to implement authentication (recommended: NextAuth.js or Supabase Auth).

---

## Deployment Checklist

- [ ] Code is working locally (`npm run dev`)
- [ ] Repository pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Live URL is accessible
- [ ] Admin panel works
- [ ] Products display correctly
- [ ] Shopping cart functions
- [ ] Mobile responsive design verified
- [ ] (Optional) Database integrated
- [ ] (Optional) Custom domain configured
- [ ] (Optional) Admin authentication added

---

## Troubleshooting

### Build Fails on Vercel
- Check the error logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Images Not Loading
- Ensure image files are in the `public` folder
- Check image paths in your code
- Verify images are included in GitHub repository

### Data Not Persisting
- Remember: localStorage is browser-specific
- Consider adding database integration (see Step 5)
- For production, use Supabase or similar

---

## Next Steps After Deployment

1. **Test thoroughly** on the live site
2. **Add more products** through the admin panel
3. **Integrate payment processing** (Stripe recommended)
4. **Add authentication** for users and admin
5. **Set up analytics** (Google Analytics, Vercel Analytics)
6. **Configure email notifications** for orders
7. **Add product search** functionality
8. **Implement product reviews** system

---

## Support

For issues or questions:
- Check Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
- Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Supabase documentation: [supabase.com/docs](https://supabase.com/docs)

---

**Your StyleHub website is now ready for the world!**
