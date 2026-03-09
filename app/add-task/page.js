'use client'
import { useState } from 'react'
import { useTaskStore } from '../../store/taskStore'
import Link from 'next/link'

export default function AddTask() {
  const [title, setTitle] = useState('')
  const addTask = useTaskStore(state => state.addTask)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      addTask({ title })
      setTitle('')
    }
  }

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
        <h1 className="text-3xl font-bold mb-8 text-center">Add Task</h1>
        <div className="max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-4 border-2 rounded-lg text-lg"
              required
            />
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg text-lg font-semibold">
              Add Task
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}