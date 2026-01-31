# Backend Integration Guide

This document explains how to connect your React frontend to the Spring Boot backend API.

## Backend API Details

- **Base URL**: `http://localhost:8081/api`
- **Authentication**: JWT tokens
- **CORS**: Configured for frontend development
- **Swagger UI**: `http://localhost:8081/swagger-ui.html`

## Key Endpoints

- `POST /api/auth/login` - User authentication
- `GET /api/assets` - Get all assets
- `POST /api/assets` - Create new asset
- `GET /api/organizational-units` - Get departments/units

## Setup Instructions

### 1. Install Dependencies

First, install axios for HTTP requests:

```bash
npm install axios
```

### 2. Environment Configuration

The `.env` file is already configured with:

```env
VITE_API_BASE_URL=http://localhost:8081/api
VITE_API_TIMEOUT=10000
VITE_DEV_MODE=true
VITE_ENABLE_MOCK_FALLBACK=true
```

### 3. API Services

The following services are already set up:

- **`src/services/api.js`** - Base API configuration with axios
- **`src/services/authService.js`** - Authentication methods
- **`src/services/assetService.js`** - Asset management
- **`src/services/organizationService.js`** - Department/unit management

### 4. Authentication Context

The `AuthContext` provides:

- User authentication state
- Login/logout functionality
- JWT token management
- Role-based access control

### 5. API Hooks

Custom hooks for data fetching:

- **`useApi(apiFunction)`** - For GET requests with loading states
- **`useAsyncApi()`** - For POST/PUT/DELETE operations

## Usage Examples

### Login Component

```jsx
import { useAuth } from '../context/AuthContext';

const { login } = useAuth();

const handleLogin = async (credentials) => {
  try {
    await login(credentials);
    // Navigate based on user role
  } catch (error) {
    // Handle login error
  }
};
```

### Fetching Assets

```jsx
import { useApi } from '../hooks/useApi';
import { assetService } from '../services/assetService';

const { data: assets, loading, error, refetch } = useApi(assetService.getAllAssets);
```

### Creating Assets

```jsx
import { useAsyncApi } from '../hooks/useApi';
import { assetService } from '../services/assetService';

const { execute: createAsset, loading } = useAsyncApi();

const handleCreate = async (assetData) => {
  try {
    const newAsset = await createAsset(() => assetService.createAsset(assetData));
    // Handle success
  } catch (error) {
    // Handle error
  }
};
```

## Fallback Strategy

The application includes fallback mechanisms:

1. **API First**: Attempts to use the Spring Boot API
2. **Mock Fallback**: Falls back to mock data if API is unavailable
3. **Local Storage**: Maintains some state locally for offline functionality

## Error Handling

- **401 Unauthorized**: Automatically redirects to login
- **Network Errors**: Falls back to mock data when possible
- **Validation Errors**: Displays user-friendly error messages

## Testing the Integration

1. **Start Backend**: Ensure Spring Boot server is running on port 8081
2. **Start Frontend**: Run `npm run dev`
3. **Test Login**: Try logging in with backend credentials
4. **Check Network**: Open browser dev tools to see API calls
5. **Verify Data**: Confirm data is loading from the backend

## Troubleshooting

### CORS Issues
If you see CORS errors, ensure your Spring Boot backend has CORS configured for `http://localhost:5173` (or your frontend port).

### Network Errors
- Check if backend is running on port 8081
- Verify the API base URL in `.env`
- Check browser console for detailed error messages

### Authentication Issues
- Verify JWT token format matches backend expectations
- Check token expiration handling
- Ensure role mapping is correct

## Next Steps

1. **Install axios**: `npm install axios`
2. **Start both servers**: Backend (8081) and Frontend (5173)
3. **Test authentication** with your backend credentials
4. **Verify data flow** between frontend and backend
5. **Customize API endpoints** as needed for your specific backend implementation

The integration is designed to be robust with fallbacks, so your application will work even if the backend is temporarily unavailable.