import React from "react";

const About = () => {
  return (
    <section id="about" className="pt-4 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 mb-5 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300/80">
            About Me
          </span>
        </div>

        {/* Glass card */}
        <p className="text-sm sm:text-base sm:text-justify text-slate-300/90 leading-relaxed mb-3">
  Hi, I’m Arafat Al Sani, a web developer who focuses on building fast, scalable, and user-friendly web applications.
</p>

<p className="text-sm sm:text-base sm:text-justify text-slate-300/90 leading-relaxed mb-3">
  For me, web development is more than just writing code. A well-built website improves user experience, performance, accessibility, and real business outcomes.
</p>

<p className="text-sm sm:text-base sm:text-justify text-slate-300/90 leading-relaxed mb-3">
  I work with <span className="text-[#ffc600]">business owners, startups, and creators</span> who want modern, reliable, and high-performing web solutions. From responsive landing pages to full-stack web applications, my goal is simple:
  <br />
  <span className="text-[#ffc600]">
    BUILD WEBSITES THAT PERFORM, SCALE, AND DRIVE RESULTS.
  </span>
</p>

<p className="text-sm sm:text-base sm:text-justify text-slate-300/90 leading-relaxed">
  If you’re serious about building a strong digital presence, I’d be happy to work together.
</p>

      </div>
    </section>
  );
};

export default About;
