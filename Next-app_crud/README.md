# Product Management Application

A modern, full-featured product management application built with Next.js 15, TypeScript, Redux Toolkit, and Tailwind CSS. This application provides a complete CRUD (Create, Read, Update, Delete) interface for managing products with a polished user experience.

## Features

### Authentication
- Email-based authentication with JWT tokens
- Secure token storage in Redux store and localStorage
- Automatic session restoration on page reload
- Protected routes with authentication guards

### Product Management
- **Browse Products**: View all products with pagination support
- **Real-time Search**: Search products by name with debounced input
- **Create Products**: Add new products with comprehensive validation
- **Edit Products**: Update existing product information
- **Delete Products**: Remove products with confirmation modal
- **View Details**: Detailed product view with all information

### User Experience
- Modern, responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Loading states for all async operations
- Clear error handling and user feedback
- Inline form validation with helpful error messages
- Confirmation dialogs for destructive actions

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **UI Components**: Custom-built reusable components

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- API URL and credentials from your assignment

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd Next-app_crud
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Update `NEXT_PUBLIC_API_URL` with your actual API URL

```bash
cp .env.example .env.local
# Edit .env.local with your API URL
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
Next-app_crud/
├── app/                          # Next.js App Router pages
│   ├── login/                    # Login page
│   ├── products/                 # Products section
│   │   ├── [id]/                 # Dynamic product routes
│   │   │   ├── edit/             # Edit product page
│   │   │   └── page.tsx          # Product details page
│   │   ├── new/                  # Create product page
│   │   └── page.tsx              # Products listing page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page (redirects)
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── layout/                   # Layout components
│   │   └── Navbar.tsx            # Navigation bar
│   ├── products/                 # Product-specific components
│   │   ├── ProductCard.tsx       # Product card component
│   │   ├── ProductForm.tsx       # Product form with validation
│   │   └── DeleteConfirmationModal.tsx
│   ├── providers/                # Context providers
│   │   └── ReduxProvider.tsx    # Redux store provider
│   └── ui/                       # Reusable UI components
│       ├── Alert.tsx             # Alert/notification component
│       ├── Button.tsx            # Button component
│       ├── Card.tsx              # Card component
│       ├── Input.tsx             # Input field component
│       ├── LoadingSpinner.tsx    # Loading indicator
│       ├── Modal.tsx             # Modal dialog component
│       └── Textarea.tsx          # Textarea component
├── lib/                          # Utility libraries
│   ├── store/                    # Redux store
│   │   ├── authSlice.ts          # Authentication state
│   │   ├── productsSlice.ts      # Products state
│   │   └── index.ts              # Store configuration
│   ├── api.ts                    # API client
│   └── hooks.ts                  # Redux hooks
├── types/                        # TypeScript type definitions
│   └── index.ts                  # Shared types
├── .env.example                  # Environment variables example
├── .env.local                    # Local environment variables
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## Usage Guide

### 1. Authentication

1. Navigate to the login page
2. Enter your email address (the same email from your job application)
3. Click "Sign In"
4. You'll be redirected to the products page upon successful authentication

### 2. Viewing Products

- The products page displays all products in a grid layout
- Use the search bar to filter products by name
- Use pagination controls to navigate through multiple pages
- Click on a product card to view its details

### 3. Creating a Product

1. Click the "Add Product" button on the products page
2. Fill in all required fields:
   - Product Name (3-100 characters)
   - Description (10-500 characters)
   - Price (must be greater than 0)
   - Category (select from dropdown)
   - Stock Quantity (non-negative integer)
   - Image URL (optional, must be valid URL)
3. Click "Create Product"
4. You'll be redirected to the products page

### 4. Editing a Product

1. Click the "Edit" button on a product card or details page
2. Update the desired fields
3. Click "Update Product"
4. You'll be redirected to the product details page

### 5. Deleting a Product

1. Click the "Delete" button on a product card or details page
2. Confirm the deletion in the modal dialog
3. The product will be removed from the list

### 6. Logging Out

- Click the "Logout" button in the navigation bar
- You'll be redirected to the login page

## Validation Rules

### Product Name
- Required
- Minimum 3 characters
- Maximum 100 characters

### Description
- Required
- Minimum 10 characters
- Maximum 500 characters

### Price
- Required
- Must be a valid number
- Must be greater than 0
- Maximum 1,000,000

### Category
- Required
- Must select from predefined categories

### Stock
- Required
- Must be a valid number
- Cannot be negative
- Must be a whole number (integer)

### Image URL
- Optional
- Must be a valid URL format if provided

## Color Palette

The application uses a custom color palette with three primary color schemes:

- **Primary**: Blue tones (for main actions and branding)
- **Secondary**: Purple tones (for accents and highlights)
- **Accent**: Red tones (for warnings and destructive actions)

All colors have been configured in `tailwind.config.ts` with shades from 50 to 950.

## Features Implemented

✅ JWT-based authentication with email
✅ Protected routes with authentication guards
✅ Product listing with pagination (12 products per page)
✅ Real-time search with debouncing (500ms delay)
✅ Create product with validation
✅ Edit product with pre-populated form
✅ Delete product with confirmation modal
✅ Product details page with full information
✅ Responsive design (mobile, tablet, desktop)
✅ Loading states for all async operations
✅ Error handling with user-friendly messages
✅ Form validation with inline error messages
✅ Redux Toolkit for state management
✅ Tailwind CSS for styling
✅ Custom reusable UI components
✅ Smooth animations and transitions
✅ Cache management with Redux

## API Integration

The application integrates with a RESTful API with the following endpoints:

- `POST /auth` - Authentication
- `GET /products` - Get all products (supports pagination and search)
- `GET /products/:id` - Get single product
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product
- `GET /categories` - Get available categories

All authenticated requests include the JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is a demonstration project for a job application. For questions or feedback, please contact the developer.

## License

This project is created as part of a job application assignment.

## Notes for Reviewers

### Code Quality
- TypeScript for type safety
- Modular component architecture
- Proper separation of concerns
- Reusable UI components
- Clean and maintainable code structure

### UX/UI Highlights
- Modern, professional design
- Consistent spacing and typography
- Smooth animations and transitions
- Clear loading and error states
- Intuitive user flows
- Responsive across all devices
- Accessible color contrasts

### State Management
- Redux Toolkit for predictable state management
- Proper async action handling with thunks
- Centralized error handling
- Cache management for products
- Automatic token restoration

### Performance
- Client-side rendering for dynamic content
- Debounced search input (500ms)
- Optimized re-renders with Redux selectors
- Lazy loading with Next.js App Router
- Efficient pagination

### Security
- JWT token storage in Redux + localStorage
- Automatic token injection in API requests
- Protected routes with authentication checks
- 401 handling with automatic redirect
- No sensitive data in code

## Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Troubleshooting

### Issue: App won't start
- Ensure Node.js 18+ is installed
- Delete `node_modules` and run `npm install` again
- Check that all dependencies are properly installed

### Issue: API requests failing
- Verify the API URL in `.env.local` is correct
- Check that your JWT token is valid
- Ensure the API is accessible from your network

### Issue: Build errors
- Run `npm run lint` to check for TypeScript errors
- Ensure all imports are correct
- Check that all environment variables are set

For additional help, please refer to the [Next.js documentation](https://nextjs.org/docs) or [Redux Toolkit documentation](https://redux-toolkit.js.org/).
