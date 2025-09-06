import Card from '../components/Card'
import { profile } from '../data/profile'

export default function Skills() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <h2 className="text-2xl font-bold text-sky-700">Technical Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.skills.technical.map((s, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-sm">{s}</span>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="text-2xl font-bold text-sky-700">Soft Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.skills.soft.map((s, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm">{s}</span>
          ))}
        </div>
      </Card>
    </div>
  )
}
