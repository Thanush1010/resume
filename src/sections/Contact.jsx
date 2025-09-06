import { useState, useEffect } from 'react'
import Card from '../components/Card'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  // Clear status message after 3 seconds
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => {
        setStatus(null)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [status])

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
  }, [])

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)
    
    try {
      const formData = {
        from_name: e.target.user_name.value,
        from_email: e.target.user_email.value,
        subject: e.target.subject.value,
        message: e.target.message.value,
        to_name: "Thanush",
        reply_to: e.target.user_email.value  // This enables auto-reply to the sender's email
      }

      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      if (result.text === 'OK') {
        setStatus('Message sent successfully!')
        e.target.reset()
      }
    } catch (error) {
      console.error('Error:', error)
      setStatus('Failed to send message. Please try again.')
    }
    
    setLoading(false)
  }

  return (
    <Card>
      <h2 className="text-2xl font-bold text-sky-700">Contact Me</h2>
      <p className="mt-2 text-gray-700">Feel free to reach out to me!</p>
      
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            required
            name="user_name"
            type="text"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent"
            placeholder="Username"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            required
            name="user_email"
            type="email"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent"
            placeholder="User Email"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Subject</label>
          <input
            required
            name="subject"
            type="text"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent"
            placeholder="Subject"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            required
            name="message"
            rows="4"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent resize-none"
            placeholder="Your message"
          ></textarea>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="rounded-lg bg-sky-600 text-white px-6 py-2.5 font-medium hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 disabled:opacity-50"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          {status && (
            <span className={status.includes('successfully') ? 'text-green-600' : 'text-red-600'}>
              {status}
            </span>
          )}
        </div>
      </form>
    </Card>
  )
}
