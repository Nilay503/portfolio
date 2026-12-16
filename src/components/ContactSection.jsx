import { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Twitter,
} from 'lucide-react';
import { CONTACT_INFO, PROFILE, SOCIALS } from '../data/portfolioData';

function getInfoIcon(id) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'location':
      return <MapPin className="h-4 w-4" />;
    case 'response':
      return <Clock className="h-4 w-4" />;
    default:
      return <Briefcase className="h-4 w-4" />;
  }
}

function getSocialIcon(icon) {
  switch (icon) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'twitter':
      return <Twitter className="h-4 w-4" />;
    default:
      return <MessageSquare className="h-4 w-4" />;
  }
}

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim() || 'Portfolio Inquiry';
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Fill in required fields.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: PROFILE.web3FormsKey,
          name,
          email,
          subject,
          message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => {
          setStatus('idle');
        }, 4500);
      } else {
        setStatus('error');
        setErrorMessage('Transmission failed. Please try email directly.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Transmission failed. Please try email directly.');
    }
  };

  const msgLen = form.message.length;

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-16 border-t border-[#00f2ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <p className="mb-1.5 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
            // new Message().send()
          </p>
          <h2 className="mb-2 text-3xl font-extrabold tracking-[-1.5px] text-slate-200 sm:text-5xl">
            GET IN <span className="glitch" data-text="TOUCH">TOUCH</span>
          </h2>
          <p className="font-sans text-sm tracking-[1px] text-slate-400">
            Open to opportunities, collabs, and interesting problems.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="terminal-card scanlines">
              <div className="flex items-center gap-2 border-b border-[#00f2ff]/10 bg-[#00f2ff]/[0.06] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[0.65rem] tracking-[2px] text-slate-500">
                  send_message.js
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="relative z-10 p-5 sm:p-7">
                <div className="mb-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fname"
                      className="mb-2 block text-[0.62rem] uppercase tracking-[3px] text-slate-400"
                    >
                      <span className="mr-1 text-[#00f2ff]">//</span>name
                    </label>
                    <input
                      id="fname"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your_Name"
                      required
                      className="w-full rounded-[2px] border border-[#00f2ff]/15 bg-[#0a0a14]/85 px-4 py-3 text-base text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-[#00f2ff]/55 focus:shadow-[0_0_20px_rgba(0,242,255,0.08)] sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="femail"
                      className="mb-2 block text-[0.62rem] uppercase tracking-[3px] text-slate-400"
                    >
                      <span className="mr-1 text-[#00f2ff]">//</span>email
                    </label>
                    <input
                      id="femail"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="w-full rounded-[2px] border border-[#00f2ff]/15 bg-[#0a0a14]/85 px-4 py-3 text-base text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-[#00f2ff]/55 focus:shadow-[0_0_20px_rgba(0,242,255,0.08)] sm:text-sm"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="fsubject"
                    className="mb-2 block text-[0.62rem] uppercase tracking-[3px] text-slate-400"
                  >
                    <span className="mr-1 text-[#00f2ff]">//</span>subject
                  </label>
                  <input
                    id="fsubject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project_Inquiry"
                    className="w-full rounded-[2px] border border-[#00f2ff]/15 bg-[#0a0a14]/85 px-4 py-3 text-base text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-[#00f2ff]/55 focus:shadow-[0_0_20px_rgba(0,242,255,0.08)] sm:text-sm"
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="fmessage"
                    className="mb-2 block text-[0.62rem] uppercase tracking-[3px] text-slate-400"
                  >
                    <span className="mr-1 text-[#00f2ff]">//</span>message
                  </label>
                  <textarea
                    id="fmessage"
                    name="message"
                    rows={5}
                    maxLength={500}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full resize-y rounded-[2px] border border-[#00f2ff]/15 bg-[#0a0a14]/85 px-4 py-3 text-base text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-[#00f2ff]/55 focus:shadow-[0_0_20px_rgba(0,242,255,0.08)] sm:text-sm"
                  />
                </div>

                <div className="mb-5 flex items-center justify-between text-[0.6rem] tracking-[2px]">
                  <span className={msgLen > 450 ? 'text-[#ff00e5]' : 'text-slate-500'}>
                    {msgLen} / 500 chars
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <span className="status-dot" />
                    ENCRYPTED
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className={`neon-btn w-full ${
                    status === 'sending' ? 'pointer-events-none opacity-60' : ''
                  } ${
                    status === 'success'
                      ? '!border-[#39ff14] !bg-[#39ff14] !text-[#050508]'
                      : ''
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {status === 'sending' ? (
                      <>Transmitting...</>
                    ) : status === 'success' ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Transmitted!
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Transmit Message
                      </>
                    )}
                  </span>
                </button>

                {status === 'success' && (
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs tracking-[1.5px] text-[#39ff14]">
                    <CheckCircle2 className="h-4 w-4" />
                    Message transmitted. I&apos;ll respond within 24hrs.
                  </p>
                )}

                {status === 'error' && (
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs tracking-[1.5px] text-[#ff5f57]">
                    <AlertTriangle className="h-4 w-4" />
                    {errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Connection Info & Socials */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-6">
              <p className="mb-2 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
                // connection.info
              </p>
              <p className="font-sans text-sm leading-relaxed text-slate-400">
                Whether you have a project in mind, want to collaborate, or just say hi — my inbox
                is always open. I respond within{' '}
                <span className="text-[#00f2ff]">24 hours</span>.
              </p>
            </div>

            <div className="mb-8 flex flex-col gap-3">
              {CONTACT_INFO.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border border-[#00f2ff]/12 bg-[#0a0a14]/80 p-4 transition-all hover:translate-x-1.5 hover:border-[#00f2ff]/35 hover:shadow-[0_0_20px_rgba(0,242,255,0.06)]"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center border"
                    style={{
                      borderColor: `${item.color}38`,
                      color: item.color,
                      backgroundColor: `${item.color}0d`,
                    }}
                  >
                    {getInfoIcon(item.id)}
                  </div>
                  <div className="min-w-0">
                    <div className="mb-0.5 text-[0.58rem] uppercase tracking-[3px] text-slate-500">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-sm text-slate-300 transition-colors hover:text-[#00f2ff]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm text-slate-300">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mb-3 text-[0.62rem] uppercase tracking-[4px] text-[#00f2ff]/70">
              // socials.connect()
            </p>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center border border-white/10 text-slate-400 transition-all hover:-translate-y-1 hover:border-[#00f2ff]/40 hover:text-[#00f2ff] hover:shadow-[0_0_16px_rgba(0,242,255,0.14)]"
                >
                  {getSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
