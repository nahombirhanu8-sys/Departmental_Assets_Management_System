import api from '../api/api.js';
import { Student } from '../models/Student';

export const studentService = {
    getAllStudents: async () => {
        try {
            const data = await api.get('/students');
            return data.map(student => new Student(student));
        } catch (error) {
            console.error('Error fetching students:', error);
            throw error;
        }
    },

    getStudentById: async (id) => {
        try {
            const data = await api.get(`/students/${id}`);
            return new Student(data);
        } catch (error) {
            console.error('Error fetching student:', error);
            throw error;
        }
    },

    createStudent: async (studentData) => {
        try {
            const data = await api.post('/students', studentData);
            return new Student(data);
        } catch (error) {
            console.error('Error creating student:', error);
            throw error;
        }
    },

    updateStudent: async (id, studentData) => {
        try {
            const data = await api.put(`/students/${id}`, studentData);
            return new Student(data);
        } catch (error) {
            console.error('Error updating student:', error);
            throw error;
        }
    },

    deleteStudent: async (id) => {
        try {
            return await api.delete(`/students/${id}`);
        } catch (error) {
            console.error('Error deleting student:', error);
            throw error;
        }
    },

    getStudentByNumber: async (studentNumber) => {
        try {
            const data = await api.get(`/students/number/${studentNumber}`);
            return new Student(data);
        } catch (error) {
            console.error('Error fetching student by number:', error);
            throw error;
        }
    }
};

export default studentService;
