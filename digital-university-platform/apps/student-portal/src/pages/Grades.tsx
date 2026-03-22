export default function Grades() {
  return (
    <div className="px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Grades</h1>
        <p className="mt-1 text-sm text-gray-500">View your academic performance and transcripts.</p>
      </div>

      <div className="bg-white shadow rounded-lg mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Current Semester GPA: 3.8</h2>
        </div>
        <div className="p-6">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Midterm</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { code: 'CS201', name: 'Data Structures', credits: 4, midterm: 85, final: 90, grade: 'A' },
                { code: 'MATH301', name: 'Advanced Calculus', credits: 4, midterm: 78, final: 82, grade: 'B+' },
                { code: 'PHY102', name: 'Physics II', credits: 3, midterm: 92, final: 88, grade: 'A-' },
                { code: 'ENG201', name: 'Technical Writing', credits: 3, midterm: 88, final: 91, grade: 'A' },
              ].map((course) => (
                <tr key={course.code}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{course.code}</p>
                      <p className="text-sm text-gray-500">{course.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.credits}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.midterm}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.final}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {course.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
