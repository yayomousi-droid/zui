export default function Courses() {
  return (
    <div className="px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="mt-1 text-sm text-gray-500">View and manage your enrolled courses.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { code: 'CS201', name: 'Data Structures', credits: 4, teacher: 'Dr. Smith' },
          { code: 'MATH301', name: 'Advanced Calculus', credits: 4, teacher: 'Prof. Johnson' },
          { code: 'PHY102', name: 'Physics II', credits: 3, teacher: 'Dr. Williams' },
          { code: 'ENG201', name: 'Technical Writing', credits: 3, teacher: 'Prof. Brown' },
          { code: 'HIST101', name: 'World History', credits: 3, teacher: 'Dr. Davis' },
          { code: 'CS301', name: 'Algorithms', credits: 4, teacher: 'Prof. Miller' },
        ].map((course) => (
          <div key={course.code} className="bg-white shadow rounded-lg hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">{course.code}</p>
                  <h3 className="mt-1 text-lg font-semibold text-gray-900">{course.name}</h3>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {course.credits} credits
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">Instructor</p>
                <p className="text-sm font-medium text-gray-900">{course.teacher}</p>
              </div>
              <div className="mt-6">
                <button className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  View Course
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
