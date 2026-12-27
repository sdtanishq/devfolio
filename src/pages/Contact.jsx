import { useState } from "react"

const Contact = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <main className="flex flex-col items-center justify-center h-[80vh] bg-gray-950 text-gray-100 px-4 py-12 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        Get in Touch
      </h1>
      <p className="text-gray-400 text-lg max-w-md mb-8">
        Have a question or want to work together? Send me a message below.
      </p>

      <form
        className="w-full max-w-md space-y-4 text-left"
        onSubmit={handleSubmit}
      >
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-md focus:outline-none focus:border-gray-600 text-gray-200 placeholder-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-md focus:outline-none focus:border-gray-600 text-gray-200 placeholder-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Message
          </label>
          <textarea
            rows="4"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Your Message..."
            className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded-md focus:outline-none focus:border-gray-600 text-gray-200 placeholder-gray-500 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-md transition-colors"
        >
          Send Message
        </button>
      </form>
    </main>
  )
}

export default Contact