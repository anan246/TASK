'use client'
import { useTaskStore } from '../../store/taskStore'
import Link from 'next/link'

export default function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTaskStore()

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
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Task List</h1>
        <div className="space-y-4">
          {tasks.map(task => (
            <div key={task.id} className="flex items-center gap-4 p-4 border-2 rounded-lg bg-gray-50">
              <button
                onClick={() => toggleTask(task.id)}
                className={`px-4 py-2 rounded-lg text-white font-semibold ${
                  task.completed ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {task.completed ? 'Mark Pending' : 'Complete'}
              </button>
              <div className="flex-1">
                <h3 className={`text-lg ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {task.title}
                </h3>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}