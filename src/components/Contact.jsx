import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from 'emailjs-com'

const Contact = () => {
  const form = useRef()
  const [loading, setLoading] = useState(false) // ✅ Loading state

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true) // start loading

    emailjs.sendForm(
      'service_t32nhrr',
      'template_4m46m8b',
      form.current,
      '88RpScbqZQ_JVD-WB'
    )
    .then(() => {
      alert('Message sent successfully ✅')
      e.target.reset()
      setLoading(false) // stop loading
    })
    .catch(() => {
      alert('Failed to send message ❌')
      setLoading(false) // stop loading
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden'
      id='Contact'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        Contact <span className='underline underline-offset-4 font-light'>With Us</span>
      </h1>

      <p className='text-gray-500 max-w-150 mb-12 mx-auto'>
       Get in touch with MH Designing & Construction to discuss your project and turn your ideas into reality with trusted expertise.
      </p>

      <form
        ref={form}
        onSubmit={sendEmail}
        className='max-w-2xl mx-auto text-gray-600 pt-8'
      >
        <div className='flex flex-wrap gap-y-6'>
          {/* Name */}
          <div className='w-full md:w-1/2 text-left'>
            Your Name
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
            />
          </div>

          {/* Email */}
          <div className='w-full md:w-1/2 text-left md:pl-4'>
            Your Email
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
            />
          </div>

          {/* Phone */}
          <div className='w-full text-left'>
            Phone Number
            <input
              type="tel"
              name="phone"
              placeholder="10 digit mobile number"
              pattern="[0-9]{10}"
              required
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
            />
          </div>
        </div>

        {/* Message */}
        <div className='my-6 text-left'>
          Message
          <textarea
            name="message"
            placeholder="Your Message"
            required
            className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
          />
        </div>

        {/* Submit Button with Loading */}
        <button
          type="submit"
          disabled={loading} // disable while sending
          className={`bg-blue-600 text-white py-3 px-12 rounded transition flex items-center justify-center hover:bg-blue-700 ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 018 8h-4l3 3-3 3h4a8 8 0 01-8 8v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                ></path>
              </svg>
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </button>
      </form>
    </motion.div>
  )
}

export default Contact
