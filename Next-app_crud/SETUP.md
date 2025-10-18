# Setup Instructions

## Quick Start

Follow these steps to get the application running on your machine:

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js**: Version 18 or higher
- **npm**: Comes with Node.js

Check your versions:
```bash
node --version  # Should be v18 or higher
npm --version   # Should be 9 or higher
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 15
- React 19
- Redux Toolkit
- Tailwind CSS 3
- TypeScript
- Axios
- And other dependencies

### 3. Configure Environment Variables

**Important:** You MUST configure the API URL before running the application.

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and update the API URL:
```env
NEXT_PUBLIC_API_URL=https://your-actual-api-url.com/api
```

Replace `https://your-actual-api-url.com/api` with the actual API URL provided in your assignment.

### 4. Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 5. Login

1. Open your browser and navigate to `http://localhost:3000`
2. You'll be redirected to the login page
3. Enter the email address you used in your job application
4. The app will authenticate with the API and store the JWT token

### 6. Start Using the App

Once logged in, you can:
- Browse products
- Search for products
- Create new products
- Edit existing products
- View product details
- Delete products

## Build for Production

To create an optimized production build:

```bash
npm run build
```

To run the production build:

```bash
npm start
```

## Project Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
PORT=3001 npm run dev
```

### API Connection Issues

1. Verify the API URL in `.env.local` is correct
2. Check if the API is accessible from your network
3. Ensure there are no firewall or proxy issues
4. Test the API directly using curl or Postman

### Build Errors

If you encounter build errors:

1. Delete `.next` folder and `node_modules`:
```bash
rm -rf .next node_modules
```

2. Reinstall dependencies:
```bash
npm install
```

3. Try building again:
```bash
npm run build
```

### TypeScript Errors

Run the TypeScript compiler to check for errors:
```bash
npx tsc --noEmit
```

## API Configuration

The application expects the following API endpoints:

### Authentication
- `POST /auth` - Login with email
  - Request: `{ "email": "user@example.com" }`
  - Response: `{ "token": "jwt-token-here" }`

### Products
- `GET /products?page=1&limit=12&search=query` - Get all products
- `GET /products/:id` - Get single product
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Categories
- `GET /categories` - Get available categories (optional)

All authenticated requests must include the JWT token:
```
Authorization: Bearer <token>
```

## Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | Base URL for the API | Yes | `https://api.example.com` |

**Note:** The `NEXT_PUBLIC_` prefix is required for environment variables that need to be accessible in the browser.

## Features Overview

### Authentication
- Email-based login
- JWT token storage
- Automatic session restoration
- Logout functionality

### Product Management
- **List Products**: Paginated grid view with search
- **Create Product**: Form with validation
- **Edit Product**: Pre-populated form
- **Delete Product**: With confirmation modal
- **View Details**: Full product information

### Form Validation
- Required field validation
- Type validation (numbers, URLs)
- Range validation (min/max values)
- Custom validation rules
- Real-time inline error messages

### UI/UX Features
- Responsive design (mobile, tablet, desktop)
- Loading spinners for async operations
- Error alerts with user-friendly messages
- Success notifications
- Smooth animations and transitions
- Accessible color contrasts
- Keyboard navigation support

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **State Management**: Redux Toolkit 2
- **Styling**: Tailwind CSS 3
- **HTTP Client**: Axios
- **Build Tool**: Webpack (via Next.js)

## Browser Compatibility

The application has been tested and works on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

The application is optimized for performance:
- Code splitting with Next.js
- Lazy loading of routes
- Optimized bundle size (102 KB shared)
- Debounced search (500ms)
- Efficient re-renders with Redux

## Security

- JWT tokens stored in Redux + localStorage
- Automatic token expiration handling
- Protected routes with authentication guards
- XSS protection with React
- CSRF protection with token-based auth

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review the troubleshooting section above
3. Check the console for error messages
4. Verify your API configuration

## Development Tips

### Hot Reload
The development server supports hot module replacement (HMR). Changes to your code will automatically refresh the page.

### TypeScript
All files use TypeScript for type safety. The compiler will catch errors during development.

### Debugging
Use the browser's DevTools to:
- Inspect Redux state
- Debug network requests
- View console logs
- Analyze performance

### Code Structure
- `app/` - Pages and routes
- `components/` - React components
- `lib/` - Utilities and store
- `types/` - TypeScript types

## Next Steps

After setup:
1. Test the authentication flow
2. Create a few sample products
3. Test all CRUD operations
4. Verify responsive design on mobile
5. Check error handling scenarios

Enjoy using the Product Management Application!
