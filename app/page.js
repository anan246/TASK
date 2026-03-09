import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <nav className="bg-blue-600 text-white p-4">
        <div className="max-w-6xl mx-auto flex gap-6">
          <Link href="/" className="font-semibold">Home</Link>
          <Link href="/add-task" className="hover:underline">Add Task</Link>
          <Link href="/task-list" className="hover:underline">Task List</Link>
          <Link href="/task-summary" className="hover:underline">Task Summary</Link>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto p-8 text-center">
        <h1 className="text-4xl font-bold mb-12 text-gray-800">Task Manager</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Link href="/add-task" className="block bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-lg text-xl font-semibold">
            Add Task
          </Link>
          <Link href="/task-list" className="block bg-green-500 hover:bg-green-600 text-white p-6 rounded-lg text-xl font-semibold">
            Task List
          </Link>
          <Link href="/task-summary" className="block bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-lg text-xl font-semibold">
            Task Summary
          </Link>
        </div>
      </div>
    </div>
  )
}