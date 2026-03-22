export default function Assignments() {
  return (
    <div className="px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
        <p className="mt-1 text-sm text-gray-500">View and submit your assignments.</p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Pending Assignments</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {[
            { title: 'Data Structures Homework', course: 'CS201', due: 'Tomorrow', status: 'pending' },
            { title: 'Calculus Problem Set', course: 'MATH301', due: 'In 3 days', status: 'pending' },
            { title: 'Physics Lab Report', course: 'PHY102', due: 'Next week', status: 'pending' },
            { title: 'Essay Draft', course: 'ENG201', due: 'In 5 days', status: 'in-progress' },
          ].map((assignment, index) => (
            <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
              <div>
                <p className="font-medium text-gray-900">{assignment.title}</p>
                <p className="text-sm text-gray-500">{assignment.course}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`text-sm font-medium ${
                  assignment.due === 'Tomorrow' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  Due: {assignment.due}
                </span>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                  Submit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white shadow rounded-lg mt-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Submitted Assignments</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {[
            { title: 'Introduction to Algorithms', course: 'CS301', submitted: '2 days ago', grade: '95/100' },
            { title: 'History Research Paper', course: 'HIST101', submitted: 'Last week', grade: 'A' },
          ].map((assignment, index) => (
            <div key={index} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
              <div>
                <p className="font-medium text-gray-900">{assignment.title}</p>
                <p className="text-sm text-gray-500">{assignment.course}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">Submitted: {assignment.submitted}</span>
                <span className="text-sm font-medium text-green-600">{assignment.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
