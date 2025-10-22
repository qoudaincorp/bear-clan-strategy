import { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [sent, setSent] = useState(false)

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = e => { e.preventDefault(); setSent(true) }

  if (sent) {
    return (
      <section id="contact" className="section bg-brand-50">
        <div className="container-fix">
          <div className="glass p-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Thank you!</h2>
            <p className="mt-2 text-stone-700">Your message has been recorded (demo). We’ll be in touch.</p>
            <button onClick={()=>setSent(false)} className="mt-4 rounded-xl bg-brand-500 text-white px-4 py-2">
              Send another
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="section bg-brand-50">
      <div className="container-fix">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Let’s talk</h2>
            <p className="mt-2 text-stone-800 text-base sm:text-lg">
              Tell us a little about your goals. We’ll reply with next steps.
            </p>
            <ul className="mt-4 text-sm sm:text-base text-stone-700">
              <li>• Typical reply: within 2 business days</li>
              <li>• Location: Yukon, Canada</li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="glass p-4 sm:p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input required name="name" value={form.name} onChange={onChange}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:border-brand-400" />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input required type="email" name="email" value={form.email} onChange={onChange}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:border-brand-400" />
            </div>
            <div>
              <label className="block text-sm font-medium">Message</label>
              <textarea required name="message" rows="4" value={form.message} onChange={onChange}
                className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 focus:border-brand-400" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <button className="rounded-xl bg-brand-500 text-white px-4 py-2 font-medium hover:bg-brand-600">Send</button>
              <a
                href={"mailto:info@example.com?subject=Hello%20NUNIYE&body="+encodeURIComponent(form.message)}
                className="text-sm underline"
              >
                or email directly
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
