import { useEffect, useMemo, useState } from 'react'

const initialTasks = [
  { id: 1, title: 'Plan the week ahead', completed: true, category: 'Personal' },
  { id: 2, title: 'Finish the landing page design', completed: false, category: 'Work' },
  { id: 3, title: 'Read 20 pages of a book', completed: false, category: 'Personal' },
  { id: 4, title: 'Go for an evening walk', completed: false, category: 'Health' },
]

const filters = ['All tasks', 'Active', 'Completed']

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="m4.5 10.2 3.4 3.3 7.6-7.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M4.5 6h11M8 6V4.5h4V6m-6.5 0 .6 9h5.8l.6-9M8.5 8.5v4.5m3-4.5v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('daylight-tasks')
      return saved ? JSON.parse(saved) : initialTasks
    } catch {
      return initialTasks
    }
  })
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('All tasks')
  const [category, setCategory] = useState('Personal')

  useEffect(() => {
    localStorage.setItem('daylight-tasks', JSON.stringify(tasks))
  }, [tasks])

  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0

  const visibleTasks = useMemo(() => {
    if (filter === 'Active') return tasks.filter((task) => !task.completed)
    if (filter === 'Completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [tasks, filter])

  function addTask(event) {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return
    setTasks((current) => [
      { id: Date.now(), title, completed: false, category },
      ...current,
    ])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ))
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed))
  }

  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long', month: 'long', day: 'numeric',
  }).format(new Date())

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <header className="mb-9 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Daylight home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-lg text-white shadow-lg shadow-slate-900/10">✳</span>
            <span className="text-lg font-bold tracking-tight text-slate-900">daylight<span className="text-indigo-500">.</span></span>
          </a>
          <div className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium text-slate-500 shadow-sm">
            A little progress, every day
          </div>
        </header>

        <section className="mb-7">
          <p className="mb-2 text-sm font-semibold tracking-wide text-indigo-600">{today}</p>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Make today count.</h1>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">Keep your focus on what matters most.</p>
            </div>
            <div className="rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Your daily progress</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">{progress}%</span>
                <span className="text-xs text-slate-400">completed</span>
              </div>
              <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </section>

        <section className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Total tasks" value={tasks.length} accent="bg-indigo-50 text-indigo-600" icon="▤" />
          <StatCard label="To do" value={activeCount} accent="bg-amber-50 text-amber-600" icon="◷" />
          <div className="col-span-2 sm:col-span-1">
            <StatCard label="Completed" value={completedCount} accent="bg-emerald-50 text-emerald-600" icon="✓" />
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">Add a task</h2>
            <form onSubmit={addTask} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="new-task">What needs to get done?</label>
              <input
                id="new-task"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="What needs to get done?"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
              <div className="flex gap-2">
                <label className="sr-only" htmlFor="category">Task category</label>
                <select
                  id="category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 sm:flex-none"
                >
                  <option>Personal</option>
                  <option>Work</option>
                  <option>Health</option>
                </select>
                <button type="submit" disabled={!newTask.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40">
                  <PlusIcon /> <span>Add</span>
                </button>
              </div>
            </form>
          </div>

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-semibold text-slate-900">Your tasks</h2>
              <p className="mt-0.5 text-xs text-slate-400">{activeCount} remaining · {completedCount} done</p>
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${filter === item ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {visibleTasks.length ? visibleTasks.map((task) => (
              <article key={task.id} className="group flex items-center gap-3 px-5 py-4 transition hover:bg-slate-50/80 sm:px-6">
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? `Mark ${task.title} as active` : `Complete ${task.title}`}
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${task.completed ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white text-transparent hover:border-indigo-400'}`}
                >
                  <CheckIcon />
                </button>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-medium ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.title}</p>
                  <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{task.category}</span>
                </div>
                {task.completed && <span className="hidden text-xs font-medium text-emerald-600 sm:block">Done</span>}
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.title}`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-300 opacity-100 transition hover:bg-rose-50 hover:text-rose-500 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
                >
                  <TrashIcon />
                </button>
              </article>
            )) : (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-xl text-indigo-500">✦</div>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">Nothing here right now</h3>
                <p className="mt-1 text-xs text-slate-400">{filter === 'Completed' ? 'Complete a task and it will show up here.' : 'Add a task above to get your day moving.'}</p>
              </div>
            )}
          </div>

          <footer className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-slate-400">Small steps add up. Keep going ✨</p>
            <button type="button" onClick={clearCompleted} disabled={!completedCount} className="self-start text-xs font-semibold text-slate-500 transition hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto">
              Clear completed tasks
            </button>
          </footer>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">Your tasks are saved automatically on this device.</p>
      </div>
    </main>
  )
}

function StatCard({ label, value, accent, icon }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 p-4 shadow-sm">
      <span className={`grid h-10 w-10 place-items-center rounded-xl text-lg font-semibold ${accent}`}>{icon}</span>
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-0.5 text-xl font-bold tracking-tight text-slate-900">{value}</p>
      </div>
    </div>
  )
}

export default App
