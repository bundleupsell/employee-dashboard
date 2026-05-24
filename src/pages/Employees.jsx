import { useState, useEffect, useCallback, useReducer } from 'react';
import { fetchEmployees } from '../services/api';
import useDebounce from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeModal from '../components/EmployeeModal';
import {
  employeeFilterReducer,
  initialState,
} from '../reducers/employeeFilterReducer';
const Employees = () => {
  const [employes, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // const [searchTerm, setSearchTerm] = useState('');
  const [state, dispatch] = useReducer(employeeFilterReducer, initialState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const handleSearchChange = (e) => {
    dispatch({
      type: 'SET_SEARCH',
      payload: e.target.value,
    });
  };
  const handleOpenModal = useCallback((employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  }, []);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };
  const limit = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const debouncedSearchTerm = useDebounce(state.search, 100);
  useEffect(() => {
    const getEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetchEmployees(
          debouncedSearchTerm,
          currentPage,
          limit
        );
        setEmployees(response.users);
        const totalPages = Math.ceil(response.total / limit);
        setTotalPage(totalPages);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching employees:', error);
        setError(error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    getEmployees();
  }, [debouncedSearchTerm, currentPage]);
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Employees</h1>
          {debouncedSearchTerm && (
            <p className="text-gray-500 mt-1">
              Showing results for:{' '}
              <span className="font-semibold">{debouncedSearchTerm}</span>
            </p>
          )}
          <p className="text-gray-500 mt-1">Manage and monitor all employees</p>
        </div>

        {/* Search */}
        <SearchBar value={state.search} onChange={handleSearchChange} />
      </div>

      {/* Table Card */}
      <EmployeeTable
        employes={employes}
        loading={loading}
        error={error}
        onQuickView={handleOpenModal}
      />

      {/* Pagination */}
      <div className="flex justify-end mt-4 gap-2">
        {loading ? null : (
          <p className="text-gray-500">
            Page {currentPage} of {totalPage}
          </p>
        )}
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-lg transition ${
            currentPage === 1
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed backdrop-blur-3xl'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          Previous
        </button>

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPage))
          }
          disabled={currentPage === totalPage}
          className={`px-4 py-2 rounded-lg transition ${
            currentPage === totalPage
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          Next
        </button>
      </div>
      <div>
        {isModalOpen && selectedEmployee && (
          <EmployeeModal
            employee={selectedEmployee}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default Employees;
