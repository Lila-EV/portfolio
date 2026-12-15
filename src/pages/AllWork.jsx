import { useState } from 'react'
import ProjectGrid from '../components/ProjectGrid.jsx'
import { projects } from '../data/projects.js'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'art', label: 'Creative' },
  { value: 'web', label: 'Web Apps' },
]

export default function AllWork() {
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((project) => filter === 'all' || project.type === filter)

  return (
    <section className="panel">
      <div className="section-head">
        <div>
          <h1>All Work</h1>
          <p>Everything in the portfolio.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className={filter === value ? 'pill active' : 'pill'}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ProjectGrid projects={shown} />
    </section>
  )
}
