import { motion } from 'framer-motion'
import Tag from '../components/Tag'
import { profile } from '../data/profile'
import profilePhoto from '../assets/profile-photo.jpg'

export default function Intro() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900"
        >
          Hi, I'm {profile.name} <span className="inline-block"></span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-lg text-gray-700"
        >
          {profile.role}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-gray-600"
        >
          {profile.summary}
        </motion.p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Tag>Udupi</Tag>
          <Tag>Open to Opportunities</Tag>
          <Tag>Frontend & Full-Stack</Tag>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="card p-6 md:p-10"
      >
        <div className="aspect-square rounded-2xl border border-gray-200 bg-gradient-to-br from-sky-50 to-emerald-50 overflow-hidden">
          <img 
            src={profilePhoto} 
            alt={`${profile.name}'s photo`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </motion.div>
    </div>
  )
}
