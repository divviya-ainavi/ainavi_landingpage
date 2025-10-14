import {
  ArrowRight,
  Zap,
  Award,
  TrendingUp,
  Target,
  Users,
  CheckCircle2,
  Play,
  DollarSign,
  Briefcase,
  BadgeCheck,
} from "lucide-react";
import { useState, useEffect } from "react";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsOfUse from "./TermsOfUse";

function App() {
  const [currentView, setCurrentView] = useState<"home" | "privacy" | "terms">(
    "home"
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const scrollToForm = () => {
    const formSection = document.getElementById("contact-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (currentView === "privacy") {
    return <PrivacyPolicy onBack={() => setCurrentView("home")} />;
  }

  if (currentView === "terms") {
    return <TermsOfUse onBack={() => setCurrentView("home")} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-black">
      <Hero scrollToForm={scrollToForm} />
      <Frustration />
      <ValueProposition />
      <ProblemWeSolve />
      <HowWeDoIt />
      <Credibility />
      <Story />
      <Founders />
      <CaseStudies />
      <ApplyGenius />
      <Partners />
      <ClosingCTA scrollToForm={scrollToForm} />
      <ContactForm />
      <Footer
        onPrivacyClick={() => setCurrentView("privacy")}
        onTermsClick={() => setCurrentView("terms")}
      />
    </div>
  );
}

function Hero({ scrollToForm }: { scrollToForm: () => void }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-stone-50 pt-20 pb-24 lg:pt-32 lg:pb-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
              Your First 100 Days. Measurable AI Wins. Zero Fluff.
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Your board wants AI results. Your team isn't ready.
              <br />
              We deliver credible outcomes in 90 days — without bureaucracy or
              risk.
            </p>
            <div className="pt-4">
              <button
                onClick={scrollToForm}
                className="px-8 py-4 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all duration-300"
              >
                Book Your Insights Call
              </button>
            </div>
          </div>

          <div className="relative lg:h-[500px] rounded-2xl overflow-hidden border border-gray-200">
            <img
              src="/Hero_Image.png"
              alt="AI Leadership Consultation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frustration() {
  return (
    <section id="frustration" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="border-l-4 border-[#8E3BFF] pl-8 space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            You've inherited an ambitious AI mandate and a legacy tech stack.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            The board expects proof of progress — fast.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Yet the data isn't clean, the team isn't confident, and every vendor
            promises magic.
          </p>
          <p className="text-xl font-semibold text-black pt-4">
            Your first 100 days shouldn't feel like career roulette.
          </p>
          <p className="text-xl font-semibold text-black">
            Let's turn the pressure into proof.
          </p>
        </div>
      </div>
    </section>
  );
}

function ValueProposition() {
  return (
    <section id="value" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            We help new-in-role CIOs and CTOs deliver board-ready AI results in
            90 days — without the politics or the PowerPoint.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
              <Zap className="w-8 h-8 text-[#8E3BFF]" />
            </div>
            <h3 className="text-2xl font-bold text-black">Speed</h3>
            <p className="text-gray-700">Visible impact in weeks, not years.</p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
              <Award className="w-8 h-8 text-[#8E3BFF]" />
            </div>
            <h3 className="text-2xl font-bold text-black">Credibility</h3>
            <p className="text-gray-700">
              Founder-led delivery your board can trust.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-[#8E3BFF]" />
            </div>
            <h3 className="text-2xl font-bold text-black">ROI</h3>
            <p className="text-gray-700">
              Tangible EBITDA and efficiency uplift.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemWeSolve() {
  return (
    <section id="problem" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-black leading-tight">
              The Problem We Solve
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              New-in-role CIOs and CTOs face immense pressure to deliver AI
              results quickly, but they're stuck between board expectations and
              team capabilities.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              You need credible, fast wins that prove you can execute — without
              the risk of expensive failures or vendor lock-in.
            </p>
            <a
              href="#how-we-do-it"
              className="inline-flex items-center gap-2 text-[#7F95D1] hover:text-[#8E3BFF] font-semibold transition-colors"
            >
              See How We Do It
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-red-400 pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">
                Board Pressure
              </h3>
              <p className="text-gray-600">Quarterly expectations for AI ROI</p>
            </div>
            <div className="border-l-4 border-amber-400 pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">Team Gap</h3>
              <p className="text-gray-600">
                Skills shortage and legacy thinking
              </p>
            </div>
            <div className="border-l-4 border-[#8E3BFF] pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">
                Delivery Risk
              </h3>
              <p className="text-gray-600">Vendor promises vs. real outcomes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeDoIt() {
  return (
    <section id="how-we-do-it" className="py-20 lg:py-28 bg-[#FFEBE7]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            The AI Navi Compass — 90 Days to Credible AI Results
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="bg-white rounded-xl p-8 shadow-lg relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#8E3BFF] text-white rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>
            <div className="mt-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#8E3BFF]" />
              </div>
              <h3 className="text-2xl font-bold text-black">
                Assess (10 Days)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Rapid readiness scan to expose quick wins and risks.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#8E3BFF] text-white rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>
            <div className="mt-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-[#8E3BFF]" />
              </div>
              <h3 className="text-2xl font-bold text-black">Align (30 Days)</h3>
              <p className="text-gray-700 leading-relaxed">
                Define a board-ready AI strategy with clear ROI.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#8E3BFF] text-white rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>
            <div className="mt-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#8E3BFF]" />
              </div>
              <h3 className="text-2xl font-bold text-black">
                Activate (60 Days)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Deliver fractional execution with founder-level oversight.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-xl font-semibold text-black">
            No juniors. No bureaucracy. Just outcomes.
          </p>
        </div>
      </div>
    </section>
  );
}

function Credibility() {
  return (
    <section id="credibility" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center space-y-8">
          <h2 className="text-4xl font-bold text-black">
            Trusted by Leaders Under Pressure
          </h2>

          <div className="grid md:grid-cols-3 gap-6 py-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex items-center justify-center gap-3">
              <DollarSign className="w-8 h-8 text-[#8E3BFF] flex-shrink-0" />
              <p className="text-center text-base leading-relaxed">
                <span className="text-gray-700">
                  £3B+ revenue enterprises transformed
                </span>
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex items-center justify-center gap-3">
              <Briefcase className="w-8 h-8 text-[#8E3BFF] flex-shrink-0" />
              <p className="text-center text-base leading-relaxed">
                <span className="text-gray-700">
                  Ex-Deloitte| Ex-CTO | Tech Nation Talent
                </span>
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex items-center justify-center gap-3">
              <BadgeCheck className="w-8 h-8 text-[#8E3BFF] flex-shrink-0" />
              <p className="text-center text-base leading-relaxed">
                <span className="text-gray-700">
                  Proven impact across CPG, PE-backed, and industrial businesses
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center pt-8 border-t border-gray-200">
            <div className="text-center text-gray-500 font-semibold">
              pladis
            </div>
            <div className="text-center text-gray-500 font-semibold">
              Deloitte
            </div>
            <div className="text-center text-gray-500 font-semibold">
              Buynomics
            </div>
            <div className="text-center text-gray-500 font-semibold">
              Tech Nation
            </div>
            <div className="text-center text-gray-500 font-semibold">AWS</div>
          </div>

          <p className="text-xl text-gray-700 max-w-3xl mx-auto pt-8">
            Because when your career credibility is on the line, you deserve
            operators who've been there before.
          </p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-black leading-tight">
              Our Story
            </h2>
            <div className="h-1 w-24 bg-[#FF82A9]"></div>
            <p className="text-lg text-gray-700 leading-relaxed">
              We built AI Navi after decades in global enterprise roles where AI
              was over-promised and under-delivered.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Boards wanted outcomes; teams got PowerPoint.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              So we took what worked in £3B businesses and made it accessible to
              the mid-market — fractional AI leadership that delivers real
              EBITDA impact without the consulting circus.
            </p>
            <p className="text-xl font-semibold text-black">
              We believe AI should be simple, credible, and profitable — not a
              buzzword on a slide.
            </p>
          </div>

          <div className="relative h-[400px] rounded-2xl overflow-hidden border border-gray-200">
            <img
              src="/Gemini_Generated_Image_mg3vy0mg3vy0mg3v.png"
              alt="AI Strategy Development"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section id="founders" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black">Meet the Founders</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="border border-gray-200 rounded-xl p-8 hover:border-[#8E3BFF] transition-all duration-300 hover:shadow-xl">
            <div className="space-y-6">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-100">
                <img
                  src="/HD_RM_JC_0701_0074 V1 Hi (1).jpg"
                  alt="Haja Deen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-2">
                  Haja Deen
                </h3>
                <p className="text-[#7F95D1] font-semibold mb-4">Co-Founder</p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  25+ years leading transformative technology initiatives
                  worldwide.
                </p>
                <p>Former Global Data & AI Director for a £3B CPG business.</p>
                <p>
                  Startup founder × 2 | Tech Nation Exceptional Talent | Author.
                </p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-black font-semibold italic">
                    "I simplify AI so leaders can move fast with confidence."
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-8 hover:border-[#8E3BFF] transition-all duration-300 hover:shadow-xl">
            <div className="space-y-6">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-100">
                <img
                  src="/Abhishek-4.jpg"
                  alt="Abhishek Choudhury"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-2">
                  Abhishek Choudhury
                </h3>
                <p className="text-[#7F95D1] font-semibold mb-4">Co-Founder</p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  C-level AI & Analytics Advisor with 18+ years driving
                  enterprise AI innovation.
                </p>
                <p>Ex-Deloitte | Ex-CPG.</p>
                <p>Delivered 30+ AI products yearly with lean teams.</p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-black font-semibold italic">
                    "AI should serve business results — not the other way
                    around."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black">Case Studies</h2>
          <p className="text-xl text-gray-700 mt-4">
            Real results. Real speed. Real impact.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div className="relative h-64">
              <iframe
                src="https://player.vimeo.com/video/1115541548?h=0&title=0&byline=0&portrait=0"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold text-[#8E3BFF] z-10">
                SalesGenius.ai
              </div>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-bold text-black">
                SalesGenius.ai Case Study
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Built and launched an AI sales platform that turns conversations
                into conversion insights in 4 weeks.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From concept to live MVP in under 30 days — fractional CTO
                delivery at start-up speed.
              </p>
              <button className="flex items-center gap-2 text-[#7F95D1] hover:text-[#8E3BFF] font-semibold transition-colors">
                <Play className="w-5 h-5" />
                Watch the 2-Minute Case Study
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ApplyGenius() {
  return (
    <section id="applygenius" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black">ApplyGenius.ai</h2>
          <p className="text-xl text-gray-700 mt-4">
            AI-Powered Hiring. Simplified.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-stone-50 rounded-xl overflow-hidden shadow-lg">
            <div className="relative h-64">
              <img
                src="/jmiHtnnF39R2iiY7FcsA4626qtg (1).avif"
                alt="ApplyGenius.ai Platform"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold text-[#8E3BFF]">
                ApplyGenius.ai
              </div>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-bold text-black">
                Transforming Talent Acquisition
              </h3>
              <p className="text-gray-700 leading-relaxed">
                AI-powered talent matching platform that helps SMBs hire faster
                and smarter.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Delivered MVP and go-to-market strategy within 6 weeks, cutting
                manual screening time by 70%.
              </p>
              <button className="flex items-center gap-2 text-[#7F95D1] hover:text-[#8E3BFF] font-semibold transition-colors">
                <Play className="w-5 h-5" />
                Learn More About ApplyGenius
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-black mb-12">
          Technology Partners
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 items-center mb-12">
          <div className="flex items-center justify-center h-16 relative group">
            <svg
              className="h-12"
              viewBox="0 0 304 182"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill="#9ca3af">
                <path d="M86.4 66.4c0 3.7.4 6.7 1.1 8.9.8 2.3 1.8 4.6 3.2 6.7.5.8.7 1.6.7 2.3 0 1-.6 2-1.9 3l-6.3 4.2c-.9.6-1.8.9-2.6.9-1 0-2-.5-3-1.4-1.4-1.5-2.6-3.1-3.6-4.7-1-1.7-2-3.6-3.1-5.9-7.8 9.2-17.6 13.8-29.4 13.8-8.4 0-15.1-2.4-20-7.2s-7.4-11.2-7.4-19.2c0-8.5 3-15.4 9.1-20.6s14.2-7.8 24.5-7.8c3.4 0 6.9.3 10.6.8 3.7.5 7.5 1.3 11.5 2.2v-7.3c0-7.6-1.6-12.9-4.7-16-3.2-3.1-8.6-4.6-16.3-4.6-3.5 0-7.1.4-10.8 1.3s-7.3 2-10.8 3.4c-1.6.7-2.8 1.1-3.5 1.3s-1.2.3-1.6.3c-1.4 0-2.1-1-2.1-3.1v-4.9c0-1.6.2-2.8.7-3.5s1.4-1.4 2.8-2.1c3.5-1.8 7.7-3.3 12.6-4.5 4.9-1.3 10.1-1.9 15.6-1.9 11.9 0 20.6 2.7 26.2 8.1 5.5 5.4 8.3 13.6 8.3 24.6v32.4zm-40.6 15.2c3.3 0 6.7-.6 10.3-1.8s6.8-3.4 9.5-6.4c1.6-1.9 2.8-4 3.4-6.4s1-5.3 1-8.7v-4.2c-2.9-.7-6-1.3-9.2-1.7s-6.3-.6-9.4-.6c-6.7 0-11.6 1.3-14.9 4s-4.9 6.5-4.9 11.5c0 4.7 1.2 8.2 3.7 10.6 2.4 2.5 5.9 3.7 10.5 3.7zm80.3 10.8c-1.8 0-3-.3-3.8-1-.8-.6-1.5-2-2.1-3.9L96.7 10.2c-.6-2-.9-3.3-.9-4 0-1.6.8-2.5 2.4-2.5h9.8c1.9 0 3.2.3 3.9 1 .8.6 1.4 2 2 3.9l16.8 66.2 15.6-66.2c.5-2 1.1-3.3 1.9-3.9s2.2-1 4-1h8c1.9 0 3.2.3 4 1 .8.6 1.5 2 1.9 3.9l15.8 67.1 17.3-67.1c.6-2 1.3-3.3 2-3.9.8-.6 2.1-1 3.9-1h9.3c1.6 0 2.5.8 2.5 2.5 0 .5-.1 1-.2 1.6-.1.6-.3 1.4-.7 2.5l-24.1 77.3c-.6 2-1.3 3.3-2.1 3.9s-2.1 1-3.8 1h-8.6c-1.9 0-3.2-.3-4-1s-1.5-2-1.9-4L156 23l-15.4 64.4c-.5 2-1.1 3.3-1.9 4s-2.2 1-4 1h-8.6zm128.5 2.7c-5.2 0-10.4-.6-15.4-1.8s-8.9-2.5-11.5-4c-1.6-.9-2.7-1.9-3.1-2.8s-.6-1.9-.6-2.8v-5.1c0-2.1.8-3.1 2.3-3.1.6 0 1.2.1 1.8.3s1.5.6 2.5 1c3.4 1.5 7.1 2.7 11 3.5 4 .8 7.9 1.2 11.9 1.2 6.3 0 11.2-1.1 14.6-3.3s5.2-5.4 5.2-9.5c0-2.8-.9-5.1-2.7-7s-5.2-3.6-10.1-5.2l-14.5-4.5c-7.3-2.3-12.7-5.7-16-10.2-3.3-4.4-5-9.3-5-14.5 0-4.2.9-7.9 2.7-11.1s4.2-6 7.2-8.2c3-2.3 6.4-4 10.4-5.2s8.2-1.7 12.6-1.7c2.2 0 4.5.1 6.7.4 2.3.3 4.4.7 6.5 1.1 2 .5 3.9 1 5.7 1.6s3.2 1.2 4.2 1.8c1.4.8 2.4 1.6 3 2.5s.9 2 .9 3.3v4.7c0 2.1-.8 3.2-2.3 3.2-.8 0-2.1-.4-3.8-1.2-5.7-2.6-12.1-3.9-19.2-3.9-5.7 0-10.2.9-13.3 2.8s-4.7 4.8-4.7 8.9c0 2.8 1 5.2 3 7.1s5.7 3.8 11 5.5l14.2 4.5c7.2 2.3 12.4 5.5 15.5 9.6s4.6 8.8 4.6 14c0 4.3-.9 8.2-2.6 11.6-1.8 3.4-4.2 6.4-7.3 8.8-3.1 2.5-6.8 4.3-11.1 5.6-4.5 1.4-9.2 2.1-14.3 2.1z" />
                <path
                  d="M273.4 143.3c-32.5 24-79.7 36.7-120.3 36.7-56.9 0-108.1-21-146.8-55.9-3-2.7-.3-6.4 3.3-4.3 41.5 24.2 92.9 38.7 146 38.7 35.8 0 75.2-7.4 111.4-22.8 5.5-2.3 10.1 3.6 4.8 7.6z"
                  fill="#9ca3af"
                />
                <path
                  d="M287.2 127.7c-4.1-5.3-27.4-2.5-37.8-1.3-3.2.4-3.7-2.4-.8-4.4 18.5-13 48.9-9.3 52.4-4.9s-.9 34.9-18.4 49.5c-2.7 2.2-5.2 1-4-1.9 3.9-9.7 12.7-31.5 8.6-37z"
                  fill="#9ca3af"
                />
              </g>
            </svg>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              AWS
            </div>
          </div>
          <div className="flex items-center justify-center h-16 relative group">
            <svg
              className="h-10"
              viewBox="0 0 96 96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#9ca3af"
                d="M33.338 6.544h26.038l-27.03 80.087a4.152 4.152 0 0 1-3.933 2.824H8.149a4.145 4.145 0 0 1-3.928-5.47L29.404 9.368a4.152 4.152 0 0 1 3.934-2.825z"
              />
              <path
                fill="#9ca3af"
                d="M71.175 60.261h-41.29a1.911 1.911 0 0 0-1.305 3.309l26.532 24.764a4.171 4.171 0 0 0 2.846 1.121h23.38z"
              />
              <path
                fill="#9ca3af"
                opacity="0.8"
                d="M33.338 6.544a4.118 4.118 0 0 0-3.943 2.879L4.252 83.917a4.14 4.14 0 0 0 3.908 5.538h20.787a4.443 4.443 0 0 0 3.41-2.9l5.014-14.777 17.91 16.705a4.237 4.237 0 0 0 2.666.972H81.24L71.024 60.261l-29.781.007L59.47 6.544z"
              />
              <path
                fill="#9ca3af"
                opacity="0.9"
                d="M66.595 9.364a4.145 4.145 0 0 0-3.928-2.82H33.648a4.146 4.146 0 0 1 3.928 2.82l25.184 74.62a4.146 4.146 0 0 1-3.928 5.472h29.02a4.146 4.146 0 0 0 3.927-5.472z"
              />
            </svg>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Microsoft Azure
            </div>
          </div>
          <div className="flex items-center justify-center h-16 relative group">
            <svg
              className="h-10"
              viewBox="0 -25 256 256"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g>
                <path
                  d="M170.2517,56.8186 L192.5047,34.5656 L193.9877,25.1956 C153.4367,-11.6774 88.9757,-7.4964 52.4207,33.9196 C42.2667,45.4226 34.7337,59.7636 30.7167,74.5726 L38.6867,73.4496 L83.1917,66.1106 L86.6277,62.5966 C106.4247,40.8546 139.8977,37.9296 162.7557,56.4286 L170.2517,56.8186 Z"
                  fill="#9ca3af"
                />
                <path
                  d="M224.2048,73.9182 C219.0898,55.0822 208.5888,38.1492 193.9878,25.1962 L162.7558,56.4282 C175.9438,67.2042 183.4568,83.4382 183.1348,100.4652 L183.1348,106.0092 C198.4858,106.0092 210.9318,118.4542 210.9318,133.8052 C210.9318,149.1572 198.4858,161.2902 183.1348,161.2902 L127.4638,161.2902 L121.9978,167.2242 L121.9978,200.5642 L127.4638,205.7952 L183.1348,205.7952 C223.0648,206.1062 255.6868,174.3012 255.9978,134.3712 C256.1858,110.1682 244.2528,87.4782 224.2048,73.9182"
                  fill="#9ca3af"
                  opacity="0.95"
                />
                <path
                  d="M71.8704,205.7957 L127.4634,205.7957 L127.4634,161.2897 L71.8704,161.2897 C67.9094,161.2887 64.0734,160.4377 60.4714,158.7917 L52.5844,161.2117 L30.1754,183.4647 L28.2234,191.0387 C40.7904,200.5277 56.1234,205.8637 71.8704,205.7957"
                  fill="#9ca3af"
                  opacity="0.9"
                />
                <path
                  d="M71.8704,61.4255 C31.9394,61.6635 -0.2366,94.2275 0.0014,134.1575 C0.1344,156.4555 10.5484,177.4455 28.2234,191.0385 L60.4714,158.7915 C46.4804,152.4705 40.2634,136.0055 46.5844,122.0155 C52.9044,108.0255 69.3704,101.8085 83.3594,108.1285 C89.5244,110.9135 94.4614,115.8515 97.2464,122.0155 L129.4944,89.7685 C115.7734,71.8315 94.4534,61.3445 71.8704,61.4255"
                  fill="#9ca3af"
                  opacity="0.85"
                />
              </g>
            </svg>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Google Cloud Platform
            </div>
          </div>
          <div className="flex items-center justify-center h-16 relative group">
            <div className="text-gray-400 font-bold text-3xl tracking-tight">
              OpenAI
            </div>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              OpenAI
            </div>
          </div>
          <div className="flex items-center justify-center h-16 relative group">
            <div className="text-gray-400 font-semibold text-2xl tracking-wide">
              ANTHROPIC
            </div>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Anthropic
            </div>
          </div>
        </div>
        <p className="text-lg text-gray-700">
          We design AI solutions that fit your stack — secure, compliant,
          board-ready.
        </p>
      </div>
    </section>
  );
}

function ClosingCTA({ scrollToForm }: { scrollToForm: () => void }) {
  return (
    <section id="cta" className="py-20 lg:py-32 bg-[#FFEBE7]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight">
          Ready to show AI results your board can see in 90 days?
        </h2>
        <p className="text-xl text-gray-700">
          Founder-led. No sales pitch. Just value.
        </p>
        <div className="flex justify-center pt-6">
          <button
            onClick={scrollToForm}
            className="px-8 py-4 border-2 border-[#8E3BFF] text-[#8E3BFF] font-semibold rounded-lg hover:bg-[#8E3BFF] hover:text-white transition-all duration-300"
          >
            Book a 30-Minute Insights Call
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <section id="contact-form" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">
            Book Your 30-Minute Insights Call
          </h2>
          <p className="text-xl text-gray-700">
            Let's discuss how we can deliver measurable AI results in 90 days.
          </p>
        </div>
        <div className="bg-stone-50 rounded-xl p-8 shadow-lg">
          <iframe
            width="100%"
            height="800"
            src="https://sibforms.com/serve/MUIFAEtvYPPLOvZMbv2i1WgxGiBVxvqLlxr9CcteRowS-l_BL4MR-LzB2z3G28_nkzXRz2BfJWXrmvxBNpc3-JYGPw2tUXhLCi0tNNWZu4FU5mEW4IIx_5iE7qtAQQ7R6xE3ITA9sOg9AVDrAQUbAApMnjFeK0NuD3g7IA7MHh4pXlE4cWaXELVJdpmfGIEBOs_VgVsmmwzICaSv"
            frameBorder="0"
            scrolling="auto"
            allowFullScreen
            style={{
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
              maxWidth: "100%",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Footer({
  onPrivacyClick,
  onTermsClick,
}: {
  onPrivacyClick: () => void;
  onTermsClick: () => void;
}) {
  return (
    <footer className="py-12 bg-stone-100 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-600 text-sm">
            © AI Navi — Business-First AI. Zero Fluff. All Outcomes.
          </div>
          <div className="flex gap-6 text-sm">
            <button
              onClick={onPrivacyClick}
              className="text-gray-600 hover:text-[#8E3BFF] transition-colors"
            >
              Privacy
            </button>
            <button
              onClick={onTermsClick}
              className="text-gray-600 hover:text-[#8E3BFF] transition-colors"
            >
              Terms
            </button>
            <a
              href="mailto:info@ainavi.co.uk"
              className="text-gray-600 hover:text-[#8E3BFF] transition-colors"
            >
              info@ainavi.co.uk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;
