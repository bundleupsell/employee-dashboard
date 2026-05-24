import { useEffect, useRef } from 'react';

const EmployeeModal = ({ employee, isOpen, onClose }) => {
  const modalRef = useRef(null);
  if (!isOpen || !employee) return null;
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg max-w-md w-full p-6"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Employee Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.firstName} {employee.lastName}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.email}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Company
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.company.name}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Department
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.company.department}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.phone}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employee.status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
