import { useState } from 'react'
import { ArrowUpRight } from './Icons.jsx'

const filters = ['All projects', 'Residential', 'Hospitality']

const projects = [
  {
    title: 'The Sunday House',
    location: 'Hudson Valley, NY',
    category: 'Residential',
    image: 'photo-1600210492486-724fe5c67fb0',
    alt: 'Warm and light-filled living room with natural wood details',
    className: 'md:mt-0',
  },
  {
    title: 'Stillwater Retreat',
    location: 'Catskills, NY',
    category: 'Hospitality',
    image: 'photo-1600607687939-ce8a6c25118c',
    alt: 'Modern country home surrounded by greenery',
    className: 'md:mt-20',
  },
  {
    title: 'Apt. No. 8',
    location: 'Brooklyn, NY',
    category: 'Residential',
    image: 'photo-1600566753086-00f18fb6b3ea',
    alt: 'Quiet contemporary interior with soft neutral palette',
    className: 'md:mt-8',
  },
]

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState('All projects')
  const visibleProjects = projects.filter((project) => activeFilter === 'All projects' || project.category === activeFilter)

  return (
    <section id="work" className="page-gutter bg-[#eeece5] py-24 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-[#74765b]">A few spaces we love</p>
          <h2 className="font-editorial text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">Made to feel like <span className="italic text-[#8b8b70]">home.</span></h2>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-4 py-2 text-[10px] tracking-[0.04em] transition-colors ${
                activeFilter === filter
                  ? 'border-[#74765b] bg-[#74765b] text-white'
                  : 'border-[#24231f]/15 text-[#66645b] hover:border-[#74765b]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 md:grid-cols-3 md:gap-y-0">
        {visibleProjects.map((project) => (
          <article key={project.title} className={`project-card group ${project.className}`}>
            <a href="#contact" aria-label={`Discuss a project like ${project.title}`} className="block overflow-hidden bg-[#dfddd4]">
              <img
                src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1100&q=85`}
                alt={project.alt}
                loading="lazy"
                className="project-image aspect-[0.82] w-full object-cover"
              />
            </a>
            <div className="flex items-start justify-between gap-4 pt-4">
              <div>
                <h3 className="font-editorial text-[25px] leading-none">{project.title}</h3>
                <p className="mt-2 text-[10px] tracking-[0.07em] text-[#77756b]">{project.location} <span className="px-1">·</span> {project.category}</p>
              </div>
              <a href="#contact" aria-label={`Ask about ${project.title}`} className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-[#24231f]/20 transition-colors group-hover:border-[#74765b] group-hover:bg-[#74765b] group-hover:text-white">
                <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-12 flex justify-center md:mt-16">
        <a href="#contact" className="border-b border-[#74765b] pb-2 text-[11px] tracking-[0.06em] text-[#55544c]">See what we could make together ↗</a>
      </div>
    </section>
  )
}
