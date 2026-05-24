import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import ErrorState from './ErrorState';
const EmployeeTable = ({ employes, loading, error, onQuickView }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* Table Head */}
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Employee
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Company
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Department
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Phone
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                Status
              </th>

              <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-center">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {loading ? (
              <tr className="text-red-500">
                <td colSpan={6}>
                  {' '}
                  <Loader />
                </td>
              </tr>
            ) : error ? (
              <tr className="text-red-500">
                <td colSpan={6}>
                  <ErrorState message={error} />
                </td>
              </tr>
            ) : (
              employes.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-gray-100 hover:bg-blue-50/40 transition duration-200"
                >
                  {/* Employee */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <img
                        src={employee.image}
                        alt={employee.firstName}
                        className="w-12 h-12 rounded-full object-cover border"
                      />

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {employee.firstName} {employee.lastName}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Company */}
                  <td className="px-6 py-5 text-gray-700">
                    {employee.company.name}
                  </td>

                  {/* Department */}
                  <td className="px-6 py-5">
                    <span className="bg-indigo-100 text-indigo-700 text-sm px-3 py-1 rounded-full font-medium">
                      {employee.company.department}
                    </span>
                  </td>

                  {/* Phone */}
                  <td className="px-6 py-5 text-gray-700">{employee.phone}</td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-medium">
                      Active
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-5 text-center">
                    <button
                      onClick={() => onQuickView(employee)}
                      className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl transition"
                    >
                      Quick View
                    </button>
                    {/* View Button */}
                    <Link
                      to={`/employees/${employee.id}`}
                      className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition duration-200 shadow-sm"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;
