# StyleHub - Premium E-Commerce Clothing Store

A modern, full-featured e-commerce website built with Next.js 15, TypeScript, and Tailwind CSS. Perfect for retail clothing businesses and wholesale operations.

## Features

### Customer-Facing Features
- **Animated Hero Banner** - Eye-catching rotating banner with multiple slides
- **Category Filtering** - Browse products by Men, Women, Children, Business, and Others
- **Featured Products** - Highlight your best-selling items
- **Product Detail Pages** - Comprehensive product information with images, pricing, and stock levels
- **Shopping Cart** - Full cart management with quantity controls
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Trust Badges** - Free shipping, secure payment, and easy returns indicators

### Admin Dashboard
- **Product Management** - Add, edit, and delete products with ease
- **Category Management** - Organize products by categories
- **Inventory Tracking** - Monitor stock levels and get low-stock alerts
- **Analytics Dashboard** - View sales metrics, top products, and category distribution
- **Featured Products Control** - Mark products as featured for homepage display

### Technical Features
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling
- **Zustand** for state management
- **LocalStorage persistence** for cart and products
- **Mobile-first responsive design**
- **SEO optimized**

## Quick Start

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
stylehub-ecommerce/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Homepage with hero banner
│   ├── cart/                # Shopping cart page
│   ├── admin/               # Admin dashboard
│   ├── product/[id]/        # Product detail pages
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   └── wholesale/           # Wholesale inquiry page
├── components/              # React components
│   ├── ui/                 # Reusable UI components
│   ├── admin/              # Admin-specific components
│   ├── header.tsx          # Site header with navigation
│   ├── footer.tsx          # Site footer
│   ├── hero-banner.tsx     # Animated hero section
│   ├── product-card.tsx    # Product display card
│   └── category-sidebar.tsx # Category navigation
├── lib/                     # Utility functions
│   ├── store.ts            # Zustand store (products & cart)
│   ├── types.ts            # TypeScript interfaces
│   └── utils.ts            # Helper functions
└── public/                  # Static assets (images)
\`\`\`

## Admin Panel

Access the admin dashboard at `/admin`:
- Add new products with images, descriptions, and pricing
- Edit existing products
- Delete products
- Mark products as featured
- View inventory analytics
- Manage categories

## Customization

### Colors
The website uses a color palette of white, green, black, and gold (#d49f01). Modify colors in:
- `app/globals.css` - CSS variables
- Component className props

### Products
Add products through the admin panel at `/admin` or modify the initial products in:
- `lib/store.ts` - `initialProducts` array

### Categories
Current categories: Men, Women, Children, Business, Others
Modify categories in:
- `lib/types.ts` - `Category` type
- `components/category-sidebar.tsx` - Categories array

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions including:
- Deploying to Vercel
- Adding a database (Supabase)
- Setting up custom domains
- Environment variables

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Zustand** - State management
- **Lucide React** - Icon library
- **Vercel Analytics** - Performance monitoring

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] User authentication
- [ ] Payment processing (Stripe)
- [ ] Product search functionality
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Order history
- [ ] Email notifications
- [ ] Database integration (Supabase/PostgreSQL)
- [ ] Product image gallery
- [ ] Size and color variants

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please open an issue on GitHub or contact support@stylehub.com.

---

**Built with ❤️ using v0.dev**
