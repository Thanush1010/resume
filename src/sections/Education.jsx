import Card from '../components/Card'
import { profile } from '../data/profile'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt } from 'react-icons/fa'

export default function Education() {
  return (
    <Card>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-sky-700">Education</h2>
        <div className="mt-4 space-y-4">
          {profile.education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-4 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl" role="img" aria-label="Institution icon">
                      {e.icon}
                    </span>
                    <h3 className="font-semibold text-gray-900">{e.degree}</h3>
                  </div>
                  <a
                    href={e.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-gray-600 hover:text-sky-600 transition-colors"
                  >
                    <span>{e.institute}</span>
                    <FaExternalLinkAlt className="opacity-0 group-hover:opacity-100 transition-opacity" size={12} />
                  </a>
                </div>
                <div className="text-sm text-gray-500 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 rounded-full">{e.year}</span>
                  <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full font-medium">{e.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Card>
  )
}
