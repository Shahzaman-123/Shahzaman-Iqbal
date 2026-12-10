import { useEffect, useState } from "react";

// Book a call — same pattern as Blog: no router in this app, so the hash
// is the route. The page lives at #/book (shareable):
// https://shahzamaniqbal.vercel.app/#/book
// Closed, it renders a compact teaser section. Open, it renders the full
// booking page (value first, then the call options and the form), modelled
// on asimyaqoob.com/book. Booking itself needs no account and no payment:
// the form composes a prefilled WhatsApp message and opens wa.me — the
// same booking flow the site already uses everywhere else.

const WA_NUMBER = "923241736180";

const TIME_SLOTS = [
  "10:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
  "8:00 PM",
];

const CALL_OPTIONS = [
  {
    id: "30",
    length: "30 minutes",
    title: "Free consultation",
    text: "A quick check: your problem, your fix, and your next step.",
  },
  {
    id: "60",
    length: "1 hour",
    title: "Free deep dive",
    text: "For bigger systems: your whole business, mapped end to end.",
  },
];

function bookFromHash() {
  const hash = window.location.hash || "";
  return hash === "#/book" || hash === "#book";
}

export default function BookCall() {
  const [isOpen, setIsOpen] = useState(() => bookFromHash());
  const [callLength, setCallLength] = useState("30");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("Mobile repair shop");
  const [need, setNeed] = useState("AI Receptionist (missed calls answered)");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const onHashChange = () => setIsOpen(bookFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Same scroll fix as the Blog article view: when the booking page opens
  // — by clicking a button or by loading its #/book link directly — bring
  // it into view. Instant scroll, repeated a few times: the hero
  // preloader, font loading and the pinned Deconstruction section all
  // shift layout in the first seconds, and a single early smooth scroll
  // gets lost. Any manual scroll by the visitor cancels the rest.
  useEffect(() => {
    if (!isOpen) return;
    const scroll = () => {
      document.getElementById("book-page")?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const timers = [60, 1200, 3000, 5000].map((ms) => setTimeout(scroll, ms));
    const cancel = () => timers.forEach(clearTimeout);
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };
  }, [isOpen]);

  const openPage = () => {
    window.location.hash = "/book";
    setIsOpen(true);
  };

  const closePage = () => {
    window.location.hash = "";
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const todayISO = new Date().toISOString().slice(0, 10);

  const submitBooking = (e) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || !date || !time) {
      setError("Please fill your name, WhatsApp number, preferred date and time.");
      return;
    }
    setError("");
    const lines = [
      "Hi Shahzaman, I want to book a free consultation.",
      `Name: ${name.trim()}`,
      `Business: ${businessType}`,
      `I need: ${need}`,
      `Call length: ${callLength} minutes`,
      `Preferred: ${date} at ${time} (PKT)`,
      `My WhatsApp: ${whatsapp.trim()}`,
    ];
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noreferrer");
  };

  // Full booking page view
  if (isOpen) {
    return (
      <section id="book-page" className="max-w-3xl w-full mx-auto px-6 py-16">
        <button
          onClick={closePage}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-400 hover:text-neon-600 transition-colors mb-8"
        >
          ← Back to site
        </button>
        <div className="font-mono text-[10px] tracking-[0.3em] text-slate-500 uppercase mb-3">
          Book a call // Free consultation
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
          Book a call
        </h1>
        <p className="text-slate-600 text-sm md:text-base leading-relaxed mt-4 max-w-xl">
          A short call about your business — what is leaking, and what a
          smart system (software that does your repeat work for you) can fix.
          Free, no pressure, no obligation.
        </p>
        <a
          href="#book-form"
          className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-neon-400 hover:text-neon-600 transition-colors"
        >
          Skip to booking ↓
        </a>

        <h2 className="font-heading text-2xl font-bold text-slate-900 mt-12 mb-5">
          What this call does for you
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <h3 className="font-heading text-slate-900 font-bold text-base mb-3">
              Problems I solve
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              <li>Missed calls turn into lost customers</li>
              <li>No follow-up after a missed call or an enquiry</li>
              <li>Repair-shop records on paper slips — jobs, customers, payments</li>
              <li>Leads from YouTube, WhatsApp, or walk-ins slipping through</li>
              <li>Repeat work eating your day — replies, bookings, reminders</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <h3 className="font-heading text-slate-900 font-bold text-base mb-3">
              What you get
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-slate-900">An audit of your situation</strong> — where
                customers leak out of your business
              </li>
              <li>
                <strong className="text-slate-900">Your real problem, identified</strong> — and
                the fix for it
              </li>
              <li>
                <strong className="text-slate-900">A practical automation plan</strong> — built
                for your shop or agency, not a template
              </li>
              <li>
                <strong className="text-slate-900">A working demo on your real process</strong> —
                see it work before you pay anything
              </li>
              <li>
                <strong className="text-slate-900">A clear next step</strong> — no pressure, no
                obligation
              </li>
            </ul>
          </div>
        </div>

        <h2 className="font-heading text-2xl font-bold text-slate-900 mt-12 mb-2">
          Pick your call
        </h2>
        <p className="text-slate-600 text-sm mb-5">
          Two options, both free. Choose the one that fits what you need, and
          I&rsquo;ll see you inside the meeting.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CALL_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCallLength(opt.id)}
              className={`text-left rounded-2xl border p-6 transition-all duration-300 ${
                callLength === opt.id
                  ? "bg-neon-500/5 border-neon-500 shadow-[0_0_30px_rgba(37,99,235,0.15)]"
                  : "bg-white border-slate-200 hover:border-neon-500/50"
              }`}
            >
              <div className="font-heading text-neon-400 font-bold text-2xl">{opt.length}</div>
              <div className="font-heading text-slate-900 font-bold text-base mt-1">{opt.title}</div>
              <p className="text-slate-600 text-sm leading-relaxed mt-2">{opt.text}</p>
              <div className="mt-4 text-xs font-semibold text-neon-400">
                {callLength === opt.id ? "✓ Selected" : "Select →"}
              </div>
            </button>
          ))}
        </div>

        <form
          id="book-form"
          onSubmit={submitBooking}
          className="mt-12 rounded-2xl bg-white border border-slate-200 p-6 md:p-8 space-y-5"
        >
          <h3 className="font-heading text-slate-900 font-bold text-xl">Your details</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Fill this in — it opens WhatsApp with everything already written,
            so you just press send. No account, no payment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">Your name *</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">WhatsApp number *</span>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="03xx xxxxxxx"
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">Email (optional)</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">Your business</span>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900"
              >
                <option>Mobile repair shop</option>
                <option>Real estate agency</option>
                <option>Home services (cleaning, salon, clinic)</option>
                <option>Online store / e-commerce</option>
                <option>Other business</option>
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="text-xs font-semibold text-slate-900">What do you need?</span>
              <select
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900"
              >
                <option>AI Receptionist (missed calls answered)</option>
                <option>FixKhata (repair-shop management)</option>
                <option>Custom automation for my business</option>
                <option>Not sure yet — I want advice</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">Preferred date *</span>
              <input
                type="date"
                value={date}
                min={todayISO}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-900">Preferred time (PKT) *</span>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900"
              >
                <option value="" disabled>
                  Pick a time
                </option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="text-xs font-semibold text-slate-900">
                Anything I should know before the call? (optional)
              </span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="For example: we miss 10+ calls a week, or our records are on paper."
                className="mt-1.5 w-full bg-slate-100 border border-slate-200 focus:border-neon-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500 resize-y"
              />
            </label>
          </div>
          {error && (
            <p className="text-sm font-semibold text-red-600">{error}</p>
          )}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-neon-500 hover:bg-neon-400 text-white text-sm font-bold px-7 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.25)] hover:scale-[1.01]"
          >
            Book my free call on WhatsApp →
          </button>
          <p className="text-xs text-slate-500 leading-relaxed text-center">
            Times are Pakistan Time (PKT). Your details go straight to my
            WhatsApp — no account, no payment, nothing stored on this site.
          </p>
        </form>
      </section>
    );
  }

  // Closed — compact teaser section on the homepage
  return (
    <section
      id="book"
      className="max-w-6xl w-full mx-auto px-6 py-16 border-b border-slate-200 gsap-reveal opacity-0 translate-y-10"
    >
      <div className="rounded-3xl bg-slate-100 border border-neon-500/40 p-8 sm:p-12 text-center space-y-5 shadow-2xl">
        <div className="font-mono text-[10px] tracking-[0.3em] text-slate-500 uppercase">
          Book a call // Free consultation
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900">
          Book a free call
        </h2>
        <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          A short call about your business — what is leaking, and what a smart
          system can fix. 30 minutes or 1 hour, both free.
        </p>
        <div>
          <button
            onClick={openPage}
            className="inline-flex items-center gap-2 bg-neon-500 hover:bg-neon-400 text-white text-sm font-bold px-7 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.25)] hover:scale-105"
          >
            Book a free call →
          </button>
        </div>
      </div>
    </section>
  );
}
