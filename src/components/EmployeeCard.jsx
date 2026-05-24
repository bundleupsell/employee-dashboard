const EmployeeCard = ({ employee }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
      {/* Top Section */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center gap-4">
          <img
            src={employee.image}
            alt={employee.firstName}
            className="w-20 h-20 rounded-full border-4 border-white object-cover"
          />

          <div>
            <h2 className="text-2xl font-bold">
              {employee.firstName} {employee.lastName}
            </h2>

            <p className="text-blue-100 mt-1">@{employee.username}</p>

            <div className="mt-3 inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-sm">
              {employee.company.department}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Contact Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-xl">
              📧
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>

              <p className="font-medium text-gray-800">{employee.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-xl">
              📞
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>

              <p className="font-medium text-gray-800">{employee.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-xl">
              🌐
            </div>

            <div>
              <p className="text-sm text-gray-500">Website</p>

              <a
                href={`https://${employee.domain}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-blue-600 hover:underline"
              >
                {employee.domain}
              </a>
            </div>
          </div>
        </div>

        {/* Company */}
        <div className="mt-8 bg-gray-50 rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Company Information
          </h3>

          <div className="space-y-3">
            <p>
              <span className="font-semibold text-gray-700">Company:</span>{' '}
              {employee.company.name}
            </p>

            <p>
              <span className="font-semibold text-gray-700">Title:</span>{' '}
              {employee.company.title}
            </p>

            <p>
              <span className="font-semibold text-gray-700">Department:</span>{' '}
              {employee.company.department}
            </p>
          </div>
        </div>

        {/* Address */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Address</h3>

          <p className="text-gray-700">{employee.address.address}</p>

          <p className="text-gray-700">
            {employee.address.city}, {employee.address.state}
          </p>

          <p className="text-gray-700">{employee.address.postalCode}</p>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-between items-center">
          <div className="text-sm text-gray-500">Age: {employee.age}</div>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl transition">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
