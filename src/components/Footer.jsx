import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="section py-6 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Thanush. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a 
            href={profile.links.github}
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-sky-600 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a 
            href={profile.links.linkedin}
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-sky-600 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
          <a 
            href="https://www.instagram.com/thanushhh___?igsh=MXZiZTFiZ3Y3ZXd2YQ=="
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-sky-600 transition-colors"
            aria-label="Instagram"
          >
            <FaInstagram size={20} />
          </a>
          <a 
            href="#home" 
            className="hover:text-sky-600 transition-colors font-medium"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
