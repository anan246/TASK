'use client'
import { useState } from 'react'
import { useTaskStore } from '../../store/taskStore'
import Link from 'next/link'

export default function TaskSummary() {
  const tasks = useTaskStore(state => state.tasks)
  const [filter, setFilter] = useState('all')

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const completedCount = tasks.filter(task => task.completed).length
  const pendingCount = tasks.filter(task => !task.completed).length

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
        <h1 className="text-3xl font-bold mb-8 text-center">Task Summary</h1>
        
        <div className="mb-8 text-center">
          <label className="text-lg font-semibold mr-4">Filter:</label>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="p-3 border-2 rounded-lg text-lg"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        <div className="space-y-4">
          {filteredTasks.map(task => (
            <div key={task.id} className="p-4 border-2 rounded-lg bg-gray-50">
              <h3 className={`text-lg ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                {task.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}