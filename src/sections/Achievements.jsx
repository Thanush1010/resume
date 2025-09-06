import Card from '../components/Card'
import { profile } from '../data/profile'
import { motion } from 'framer-motion'

const ActivitySection = ({ title, activities }) => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-sky-700">{title}</h3>
    <div className="grid sm:grid-cols-2 gap-4">
      {activities.map((activity, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl" role="img" aria-label={activity.type}>
                  {activity.icon}
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-sky-600">{activity.type}</p>
                </div>
              </div>
              <p className="text-gray-700">{activity.detail}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="px-2 py-1 bg-gray-100 rounded-full">
                  {activity.period}
                </span>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
)

export default function Achievements() {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-sky-700">Co-curricular Activities & Experiences</h2>
      <div className="space-y-12">
        <ActivitySection title="Technical" activities={profile.activities.technical} />
        <ActivitySection title="Leadership & Community" activities={profile.activities.cocurricular} />
        <ActivitySection title="Volunteering & Teaching" activities={profile.activities.volunteering} />
      </div>
    </div>
  )
}
