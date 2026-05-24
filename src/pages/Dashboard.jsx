import { useState, useEffect, useMemo } from 'react';
import { fetchAllEmployees } from '../services/api';
const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [totalEmploye, setTotalEmploye] = useState(0);
  const getDepartmentByEmployee = (users) => {
    const departments = {};

    users.forEach((user) => {
      if (!departments[user.company.department]) {
        departments[user.company.department] = [];
      }

      departments[user.company.department].push(user);
    });

    return Object.entries(departments).map(([department, employees]) => ({
      department,
      employees,
    }));
  };
  useEffect(() => {
    const getEmployeesAll = async () => {
      try {
        const response = await fetchAllEmployees();
        let users = response.users;
        setUsers(users);
        setTotalEmploye(response.total);
      } catch (error) {
        console.error(error);
      }
    };

    getEmployeesAll();
  }, []);
  const departments = useMemo(() => {
    return getDepartmentByEmployee(users);
  }, [users]);
  const totalDepartmeent = useMemo(() => {
    return departments.length;
  }, [departments]);
  console.log(users);
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Total Employees
          </h3>
          <p className="text-2xl font-bold text-blue-600">{totalEmploye}</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Departments
          </h3>
          <p className="text-2xl font-bold text-blue-600">{totalDepartmeent}</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mt-10">
        <h3 className="text-xl font-bold text-gray-800 mb-5">
          Grouped By Department
        </h3>

        {departments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-semibold">
                    Department
                  </th>

                  <th className="text-left px-6 py-3 text-sm font-semibold">
                    Employees
                  </th>

                  <th className="text-center px-6 py-3 text-sm font-semibold">
                    Count
                  </th>
                </tr>
              </thead>

              <tbody>
                {departments.map(({ department, employees }, index) => (
                  <tr
                    key={department}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      {department}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {employees
                        .map((e) => `${e.firstName} ${e.lastName}`)
                        .join(', ')}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {employees.length}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No Departments Found</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
