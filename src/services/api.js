const BASE_URL = import.meta.env.VITE_API_URL;
import axios from 'axios';

export const fetchEmployees = async (
  searchTerm = '',
  currentPage = 1,
  limit = 3
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/users${searchTerm ? '/search' : ''}?q=${searchTerm}&skip=${currentPage}&limit=${limit}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching employees:', error);
    throw error;
  }
};
export const fetchEmployeeById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching employee with id ${id}:`, error);
    throw error;
  }
};
export const fetchAllEmployees = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/users`);
    return response.data;
  } catch (error) {
    console.error('Error fetching employees:', error);
    throw error;
  }
};
