import { useState, FormEvent } from "react";
import { Mail, Send, Clock } from "lucide-react";

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState("Backend & AI");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    setError("");
    setSubmitted(false);

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/varshneydev365@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            domain,
            message,
            _subject: `Portfolio Inquiry (${domain}) from ${name}`,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Could not send right now. Please email varshneydev365@gmail.com directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 border-t-2 border-red-500/50 bg-transparent py-20 sm:py-24"
    >
      <div className="w-full px-4 sm:px-8">
        <div className="mb-12">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-red-500">
            07 // CONTACT
          </p>
          <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tight text-[#F5F5F7] sm:text-5xl">
            Let&apos;s Build <span className="text-red-500">Something Resilient</span>
          </h2>
        </div>

        <div className="w-full grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Transparent Form */}
          <div className="lg:col-span-5 max-w-xl">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-red-500/30 bg-black/10 p-6 sm:p-8 backdrop-blur-sm space-y-5 shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-xs text-[#A8AEBC] mb-2"
                  >
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dev Varshney"
                    className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A8AEBC]/50 focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-xs text-[#A8AEBC] mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A8AEBC]/50 focus:border-red-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-domain"
                  className="block font-mono-tech text-xs text-[#A8AEBC] mb-2"
                >
                  DOMAIN
                </label>
                <select
                  id="contact-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-3 text-sm text-[#F5F5F7] focus:border-red-500 focus:outline-none"
                >
                  <option value="Backend & AI">Backend &amp; AI</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="App">App</option>
                  <option value="iOS">iOS</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-xs text-[#A8AEBC] mb-2"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the system, timeline, or role..."
                  className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A8AEBC]/50 focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition-transform hover:scale-105 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? "Sending..." : "Send Message"}</span>
                </button>

                {submitted && (
                  <p className="font-mono-tech text-xs text-emerald-400">
                    ✓ Sent to varshneydev365@gmail.com! I&apos;ll reply within 24h.
                  </p>
                )}
                {error && (
                  <p className="font-mono-tech text-xs text-red-400">{error}</p>
                )}
              </div>
            </form>
          </div>

          {/* Right Info */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-center lg:items-end">
            <div className="w-full max-w-sm space-y-3">
              <a
                href="mailto:varshneydev365@gmail.com"
                className="flex items-center gap-3.5 rounded-2xl border border-red-500/30 bg-black/15 p-4 backdrop-blur-sm transition-colors hover:border-red-500"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A8AEBC]">
                    DIRECT INBOX
                  </p>
                  <p className="font-mono-tech text-sm font-semibold text-[#F5F5F7]">
                    varshneydev365@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-red-500/30 bg-black/15 px-4 py-3 backdrop-blur-sm font-mono-tech text-xs text-red-400">
                <Clock className="h-4 w-4 shrink-0" />
                <span>&lt; 24H RESPONSE GUARANTEED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
