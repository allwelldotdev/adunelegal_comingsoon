
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 relative overflow-hidden bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none opacity-20">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-900 blur-[100px]"></div>
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-indigo-900 blur-[100px]"></div>
      </div>

      <div className="z-10 flex flex-col items-center text-center max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
        {/* Logo / Brand Name */}
        <div className="mb-12">
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
            Adune Legal
          </h1>
          <div className="h-1 w-24 bg-amber-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-light text-slate-300 tracking-wide">
            Something exceptional is in the works.
          </h2>

          <p className="text-slate-400 text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
            We are currently building our new digital experience to serve you better.
            Adune Legal is committed to providing excellence in legal services.
          </p>
        </div>

        {/* Contact CTA */}
        <div className="mt-16">
          <p className="text-slate-500 mb-4 text-sm uppercase tracking-widest font-semibold">
            Get in touch
          </p>
          <a
            href="mailto:hello@adunelegal.com"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <span className="text-lg text-slate-200 group-hover:text-white font-medium">
              hello@adunelegal.com
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-amber-600 group-hover:translate-x-1 transition-transform"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 left-0 w-full text-center text-slate-600 text-sm">
        &copy; {new Date().getFullYear()} Adune Legal. All rights reserved.
      </footer>
    </main>
  );
}
