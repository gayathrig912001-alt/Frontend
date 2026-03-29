# Expense Tracker Frontend Application

A comprehensive React/Next.js frontend application for expense tracking with JWT and OAuth authentication.

## Features

✅ **Authentication System**
- JWT (JSON Web Token) authentication
- Google OAuth 2.0 integration
- Secure token storage and management
- Protected routes

✅ **Dashboard**
- Real-time expense overview
- Income and spending statistics
- Transaction history
- Asset visualization
- Card management

✅ **Transactions Management**
- View all transactions
- Filter by type (income/expense)
- Search functionality
- Transaction details

✅ **Analytics**
- Income vs expense charts
- Expense breakdown by category
- Financial trend analysis
- Monthly averages and insights

✅ **User Settings**
- Profile management
- Account preferences
- Notification settings
- Currency selection

## Project Structure

```
/app
  /login              - Login page with JWT & OAuth
  /dashboard          - Main dashboard
  /transactions       - Transactions list page
  /analytics          - Analytics and charts
  /settings           - User settings
  /page.tsx           - Home redirect page

/components
  /dashboard          - Dashboard-specific components
    - DashboardLayout.tsx
    - StatCard.tsx
  - ProtectedRoute.tsx - Route protection wrapper

/context
  - AuthContext.tsx    - Global authentication state

/lib
  - api.ts            - API utility functions

/public              - Static assets
/styles              - Global styles
```

## Prerequisites

- Node.js 18+ 
- npm or pnpm
- Backend API running (default: http://localhost:8080)

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### 3. Start Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Backend API Integration

The application expects the following backend endpoints:

### Authentication
- `POST /api/auth/login` - JWT login
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/verify` - Verify token

### Expenses
- `GET /api/expenses/dashboard` - Get dashboard data
- `GET /api/expenses/transactions` - Get all transactions
- `POST /api/expenses/transactions` - Create transaction
- `PUT /api/expenses/transactions/:id` - Update transaction
- `DELETE /api/expenses/transactions/:id` - Delete transaction
- `GET /api/expenses/analytics` - Get analytics data
- `GET /api/expenses/categories` - Get categories

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/settings` - Update settings
- `POST /api/user/password` - Change password

## API Response Format

All endpoints should return data in the following format:

```json
{
  "success": true,
  "data": {
    // response data
  }
}
```

For errors:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Authentication Flow

### JWT Login
1. User enters email and password on login page
2. Frontend sends credentials to `/api/auth/login`
3. Backend validates and returns JWT token
4. Token stored in localStorage
5. Token included in Authorization header for all subsequent requests

### Google OAuth Login
1. User clicks "Sign in with Google" button
2. Google signs user in and provides ID token
3. Frontend sends ID token to `/api/auth/google`
4. Backend validates token and creates/updates user
5. Backend returns JWT token
6. Same token storage as JWT flow

## API Usage Examples

### Using the API utilities:

```typescript
import { authApi, expenseApi, userApi } from '@/lib/api';

// Login
const response = await authApi.login('user@example.com', 'password');

// Get dashboard data
const dashboard = await expenseApi.getDashboard();

// Get transactions with filters
const transactions = await expenseApi.getTransactions({
  type: 'expense',
  category: 'Groceries',
});

// Add transaction
const newTx = await expenseApi.addTransaction({
  title: 'Coffee',
  amount: 5.50,
  category: 'Dining',
  type: 'expense',
  date: new Date().toISOString(),
});
```

## Demo Credentials

```
Email: demo@example.com
Password: password123
```

## Component Documentation

### DashboardLayout
Main layout component for authenticated pages.

**Features:**
- Responsive sidebar navigation
- Top navigation bar with search and user menu
- Dark/light mode toggle
- Logout functionality

**Usage:**
```tsx
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function Page() {
  return (
    <DashboardLayout>
      {/* Page content */}
    </DashboardLayout>
  );
}
```

### StatCard
Displays financial statistics with trend indicators.

**Props:**
- `title` (string) - Card title
- `amount` (string) - Amount to display
- `change` (string) - Change percentage
- `trend` (string) - 'up' or 'down'
- `color` (string) - 'blue', 'orange', 'cyan', or 'green'

### ProtectedRoute
HOC for route protection requiring authentication.

**Usage:**
```tsx
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ProtectedPage() {
  return (
    <ProtectedRoute>
      {/* Protected content */}
    </ProtectedRoute>
  );
}
```

## Styling

The application uses Tailwind CSS for styling. Custom configuration is available in `tailwind.config.ts`.

### Design System
- **Colors:** Blue (primary), Gray (neutral), Orange/Cyan/Green (accent)
- **Spacing:** Follows Tailwind's default scale
- **Typography:** Geist font family

## Error Handling

The application includes built-in error handling:

1. **API Errors:** Caught and displayed as user-friendly messages
2. **Auth Errors:** Redirect to login on token expiration
3. **Network Errors:** Graceful fallbacks with retry options

## Performance Optimizations

- Code splitting with Next.js dynamic imports
- Image optimization
- API response caching (client-side)
- Lazy loading of components
- Minified CSS and JavaScript

## Security Features

- ✅ JWT token in localStorage (consider httpOnly cookies for production)
- ✅ Authorization header for all API requests
- ✅ Protected routes with authentication checks
- ✅ XSS protection via React's built-in sanitization
- ✅ CSRF protection via SameSite cookies

## Deployment

### To Vercel (Recommended)
```bash
npm run build
# Push to GitHub and connect to Vercel
```

### To Other Platforms
```bash
npm run build
npm run start
```

## Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8080/api` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth Client ID | `xxxxx.apps.googleusercontent.com` |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### "API connection failed"
- Ensure backend server is running on the configured URL
- Check network tab in browser DevTools
- Verify CORS headers on backend

### "Token expired"
- User will be redirected to login
- Clear browser cache and localStorage if issues persist

### "Google login not working"
- Verify Google Client ID in environment variables
- Check Google OAuth consent screen configuration
- Ensure domain is registered in Google Cloud Console

## Contributing

When adding new features:
1. Follow existing code structure
2. Use TypeScript for type safety
3. Add proper error handling
4. Update this README with new features

## License

MIT License - feel free to use this template

## Support

For backend setup and integration help, refer to your backend API documentation.
