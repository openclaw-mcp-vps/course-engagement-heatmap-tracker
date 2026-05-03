export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Online Course Creators
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See Exactly Where Students{" "}
          <span className="text-[#58a6ff]">Drop Off</span> in Your Courses
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Embed a lightweight tracking script into your Teachable videos. Instantly visualize pause, rewind, and quit events as a heatmap — so you can fix the parts that lose students.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $9/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to try. Cancel anytime.</p>

        {/* Heatmap mockup */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#6e7681] mb-3 uppercase tracking-widest">Engagement Heatmap — Lesson 3: Advanced Concepts</p>
          <div className="flex items-end gap-1 h-20">
            {[90,88,85,80,75,70,60,45,30,20,18,22,40,55,60,58,50,42,35,28,20,15,12,10,8,10,14,18,22,20].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${v}%`,
                  backgroundColor: v > 70 ? "#238636" : v > 40 ? "#e3b341" : "#da3633"
                }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#6e7681] mt-2">
            <span>0:00</span><span>2:30</span><span>5:00</span><span>7:30</span><span>10:00</span>
          </div>
          <div className="flex gap-4 mt-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#238636] inline-block"></span>High engagement</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#e3b341] inline-block"></span>Drop-off risk</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#da3633] inline-block"></span>Students quit</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">All-Inclusive</p>
          <p className="text-5xl font-bold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#6e7681] text-sm mb-6">Everything you need to stop losing students</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited courses & videos",
              "Play, pause, rewind & quit tracking",
              "Visual heatmap dashboard",
              "Drop-off alerts via email",
              "Embeddable script for Teachable",
              "30-day data history"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started — $9/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the tracking script work?</h3>
            <p className="text-[#8b949e] text-sm">You paste a small JavaScript snippet into your Teachable course settings. It listens for video events (play, pause, rewind, quit) and sends them to our dashboard — no coding required.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Does it work with platforms other than Teachable?</h3>
            <p className="text-[#8b949e] text-sm">The script works with any platform that lets you embed custom HTML/JS, including Thinkific, Podia, and self-hosted courses. Teachable is our primary focus with dedicated docs.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel from your account dashboard at any time. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Course Engagement Heatmap Tracker. All rights reserved.
      </footer>
    </main>
  );
}
