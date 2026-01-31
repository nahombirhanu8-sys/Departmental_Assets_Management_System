import api from '../api/api.js';

export const authService = {
  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);

      // Store token and user info
      if (response.accessToken) {
        localStorage.setItem('authToken', response.accessToken);

        // Extract primary role (default to STUDENT if none)
        const role = response.roles && response.roles.length > 0 ? response.roles[0] : 'STUDENT';
        localStorage.setItem('userRole', role);

        // Create user info object
        const user = {
          id: response.userId,
          username: response.username,
          email: response.email,
          name: response.fullName,
          role: role,
          organizationalUnitId: response.organizationalUnitId,
          organizationalUnitName: response.organizationalUnitName
        };
        localStorage.setItem('userInfo', JSON.stringify(user));

        // Return structure compatible with app expectations
        return {
          ...response,
          token: response.accessToken, // Backwards compatibility if needed
          role: role,
          user: user
        };
      }

      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userInfo');
  },

  // Mock forgot password
  forgotPassword: async (email) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    return true;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },

  // Get current user role
  getUserRole: () => {
    return localStorage.getItem('userRole');
  },

  // Get current user info
  getUserInfo: () => {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem('authToken');
  }
};

export default authService;