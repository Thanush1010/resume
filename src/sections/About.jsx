import Card from '../components/Card'
import { profile } from '../data/profile'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

export default function About() {
  return (
    <Card>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-sky-700">About Me</h2>
        <div className="mt-4 relative">
          <motion.div
            className="absolute -left-2 top-0 w-1 h-full bg-sky-200 rounded"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <p className="pl-4 text-gray-700 leading-relaxed">
            As a passionate student developer, I'm on an exciting journey through the world of technology. 
            {profile.summary} My curiosity drives me to explore new technologies and create meaningful projects 
            that solve real-world problems. I believe in learning by doing and am always eager to take on new challenges.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-6">
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
            <p className="text-gray-700">{profile.location}</p>
          </motion.div>

          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="font-semibold text-gray-900 mb-3">Connect With Me</h3>
            <div className="flex gap-4">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-700 hover:text-sky-600 hover:scale-110 transition-all"
              >
                <FaGithub size={24} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-700 hover:text-sky-600 hover:scale-110 transition-all"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2 text-gray-700 hover:text-sky-600 hover:scale-110 transition-all"
              >
                <MdEmail size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Card>
  )
}
