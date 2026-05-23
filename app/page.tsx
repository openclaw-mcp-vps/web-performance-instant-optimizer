export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Web Performance
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          One-click website{" "}
          <span className="text-[#58a6ff]">speed optimization</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Add a single script tag. InstantOpt analyzes your visitors&apos; behavior and automatically applies intelligent prefetching, image optimization, and caching — no code changes required.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $29/month
          </a>
          <a href="#faq" className="text-[#58a6ff] hover:underline text-sm">
            How does it work?
          </a>
        </div>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-left max-w-lg mx-auto">
          <p className="text-xs text-[#8b949e] mb-2 font-mono">Add to your site &lt;head&gt;</p>
          <code className="text-[#58a6ff] text-sm font-mono break-all">
            {`<script src="https://cdn.instantopt.io/v1.js" data-site="YOUR_ID" defer></script>`}
          </code>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-extrabold text-white">$29</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to make your site blazing fast</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Intelligent link prefetching",
              "Automatic image lazy-loading",
              "Smart caching headers",
              "Real-time performance dashboard",
              "Up to 10 websites",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does InstantOpt work?",
              a: "You add our lightweight script tag to your site. It monitors which links users hover over and prefetches those pages in the background, so navigation feels instant. It also applies image lazy-loading and optimal cache headers automatically."
            },
            {
              q: "Will it slow down my site?",
              a: "No. The script is under 1 KB gzipped and loads with the defer attribute, so it never blocks rendering. Prefetching only happens when the browser is idle and the user shows intent to navigate."
            },
            {
              q: "Do I need to change my existing code?",
              a: "Not at all. One script tag is all it takes. InstantOpt works with any website — WordPress, Webflow, custom HTML, or any framework."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} InstantOpt. All rights reserved.
      </footer>
    </main>
  );
}
