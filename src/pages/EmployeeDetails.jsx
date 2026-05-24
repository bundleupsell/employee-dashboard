import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchEmployeeById } from '../services/api';
import EmployeeCard from '../components/EmployeeCard';
import { Link } from 'react-router-dom';
const EmployeeDetails = () => {
  const [employee, setEmployee] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    const getEmployeeDetails = async () => {
      try {
        const employeeData = await fetchEmployeeById(id);
        setEmployee(employeeData);
      } catch (error) {
        console.error('Error fetching employee details:', error);
      }
    };

    getEmployeeDetails();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Employee Details</h1>
      <Link
        to="/employees"
        className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 hover:text-blue-600 px-5 py-2.5 rounded-xl shadow-sm transition duration-200 font-medium"
      >
        <span className="text-lg">←</span>

        <span>Go Back</span>
      </Link>
      {employee ? (
        <EmployeeCard employee={employee} />
      ) : (
        <p>Loading employee details...</p>
      )}
    </div>
  );
};

export default EmployeeDetails;
