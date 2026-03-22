export default function Messages() {
  return (
    <div className="px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="mt-1 text-sm text-gray-500">Communicate with teachers and staff.</p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="divide-y divide-gray-200">
          {[
            { from: 'Dr. Smith', subject: 'Re: Assignment Question', preview: 'Thank you for your question. The deadline is...', time: '10:30 AM', unread: true },
            { from: 'Admin Office', subject: 'Registration Reminder', preview: 'This is a reminder that course registration...', time: 'Yesterday', unread: true },
            { from: 'Prof. Johnson', subject: 'Office Hours Change', preview: 'Please note that my office hours this week...', time: '2 days ago', unread: false },
            { from: 'Library', subject: 'Book Return Notice', preview: 'Your borrowed books are due in 3 days...', time: 'Last week', unread: false },
          ].map((message, index) => (
            <div key={index} className={`px-6 py-4 hover:bg-gray-50 cursor-pointer ${message.unread ? 'bg-blue-50' : ''}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <p className={`text-sm font-medium ${message.unread ? 'text-gray-900' : 'text-gray-700'}`}>
                      {message.from}
                    </p>
                    {message.unread && (
                      <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className={`text-sm ${message.unread ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                    {message.subject}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{message.preview}</p>
                </div>
                <span className="text-xs text-gray-500">{message.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
          Compose New Message
        </button>
      </div>
    </div>
  )
}
