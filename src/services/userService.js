import api from '../api/api';

export const userService = {
    // Get all users
    getAllUsers: async () => {
        try {
            const data = await api.get('/users');
            return data;
        } catch (error) {
            console.error('Error fetching users:', error);
            throw error;
        }
    },

    // Create user
    createUser: async (userData) => {
        try {
            // Ensure roles is an array of objects for the backend or handle in component
            // The backend expects roles as a Set<Role>. We can send [{name: "ROLE_NAME"}]
            const formattedData = {
                ...userData,
                roles: userData.role ? [{ name: userData.role }] : [], // Assuming single role selection for simplicity
                // Handle organizational unit if needed, assume ID is passed
                organizationalUnit: userData.organizationalUnitId ? { id: userData.organizationalUnitId } : null
            };
            // Clean up temporary fields
            delete formattedData.role;
            delete formattedData.organizationalUnitId;

            const data = await api.post('/users', formattedData);
            return data;
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    },

    // Delete user
    deleteUser: async (id) => {
        try {
            await api.delete(`/users/${id}`);
        } catch (error) {
            console.error('Error deleting user:', error);
            throw error;
        }
    }
};

export default userService;
