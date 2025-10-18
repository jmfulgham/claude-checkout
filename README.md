# Checkout App

A modern, responsive checkout page built with Next.js 15, TypeScript, and Tailwind CSS. Features a split-view design with a payment form on the left and order summary on the right.

## Features

- ✅ **Contact Information Form** - Email and phone number collection
- ✅ **Shipping & Billing Address** - Complete address forms with option to use same address
- ✅ **Secure Payment Form** - Credit card details with SSL encryption indicator
- ✅ **Order Summary** - Product images, names, prices, and quantity display
- ✅ **Responsive Design** - Mobile-friendly layout that stacks vertically on small screens
- ✅ **TypeScript** - Full type safety throughout the application
- ✅ **Form Validation** - Built-in HTML5 validation with required fields

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Image Optimization**: Next.js Image component
## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm, yarn, pnpm, or bun

### Installation

1. **Update your environment**
   ```bash
   nvm use
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Update the checkout page**
    - Change `app/checkout/page.tsx` with the as needed

3. **Configure Next.js for remote images**

   Update `next.config.ts`:
   ```typescript
   import type { NextConfig } from 'next';

   const nextConfig: NextConfig = {
     images: {
       remotePatterns: [
         {
           protocol: 'https',
           hostname: 'images.unsplash.com',
           pathname: '/**',
         },
       ],
     },
   };

   export default nextConfig;
   ```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000/checkout](http://localhost:3000/checkout) in your browser to see the checkout page.

### Building for Production

```bash
npm run build
npm run start
```

## Customization

### Updating Order Items

Replace the sample `orderItems` array in `app/checkout/page.tsx`:

```typescript
const orderItems: OrderItem[] = [
  {
    id: '1',
    name: 'Your Product Name',
    price: 99.99,
    quantity: 2,
    image: 'https://your-image-url.com/image.jpg'
  },
  // Add more items...
];
```

### Styling Customization

The app uses Tailwind CSS utility classes. Modify colors, spacing, and other styles directly in the JSX:

## Responsive Breakpoints

- **Mobile**: Single column layout (< 1024px)
- **Desktop**: Two column layout (≥ 1024px)
- **Order Summary**: Sticky positioning on desktop

## Future Enhancements

- [ ] Add form validation library (Zod, Yup)
- [ ] Integrate real payment processor (Stripe/PayPal)
- [ ] Add loading states and error handling
- [ ] Add testing coverage
