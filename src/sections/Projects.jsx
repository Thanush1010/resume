import Timeline from '../components/Timeline'
import { profile } from '../data/profile'

export default function Projects() {
  const items = [...profile.projects, ...profile.experience]
  return (
    <div>
      <h2 className="text-2xl font-bold text-sky-700 mb-4">Projects & Experience</h2>
      <Timeline items={items} />
    </div>
  )
}
