export default function Schedule() {
  const schedule = [
    { time: '09:00', course: 'CS201', day: 'Monday', room: 'Room 101' },
    { time: '11:00', course: 'MATH301', day: 'Monday', room: 'Room 205' },
    { time: '14:00', course: 'PHY102', day: 'Tuesday', room: 'Lab 3' },
    { time: '10:00', course: 'ENG201', day: 'Wednesday', room: 'Room 102' },
    { time: '13:00', course: 'CS301', day: 'Thursday', room: 'Room 101' },
    { time: '09:00', course: 'HIST101', day: 'Friday', room: 'Auditorium A' },
  ]

  return (
    <div className="px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Class Schedule</h1>
        <p className="mt-1 text-sm text-gray-500">View your weekly class schedule.</p>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {schedule.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.time}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.day}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.course}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.room}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
