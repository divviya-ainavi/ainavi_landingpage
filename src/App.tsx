import { ArrowRight, Zap, Award, TrendingUp, Target, Users, CheckCircle2, Play } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-black">
      <Hero />
      <Frustration />
      <ValueProposition />
      <ProblemWeSolve />
      <HowWeDoIt />
      <Credibility />
      <Story />
      <Founders />
      <CaseStudies />
      <Partners />
      <ClosingCTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-stone-50 pt-20 pb-24 lg:pt-32 lg:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
              Your First 100 Days. Measurable AI Wins. Zero Fluff.
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Your board wants AI results. Your team isn't ready.<br />
              We deliver credible outcomes in 90 days — without bureaucracy or risk.
            </p>
            <div className="pt-4">
              <button className="px-8 py-4 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all duration-300">
                Book Your Insights Call
              </button>
            </div>
          </div>

          <div className="relative lg:h-[500px] rounded-2xl overflow-hidden border border-gray-200">
            <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-12">
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="text-sm text-gray-500 mb-2">ROI Impact</div>
                  <div className="text-3xl font-bold text-slate-700">£3B+</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="text-sm text-gray-500 mb-2">Delivery Time</div>
                  <div className="text-3xl font-bold text-slate-700">90 Days</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="text-sm text-gray-500 mb-2">Experience</div>
                  <div className="text-3xl font-bold text-slate-700">25+ Yrs</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="text-sm text-gray-500 mb-2">Success Rate</div>
                  <div className="text-3xl font-bold text-slate-700">100%</div>
                </div>
              </div>
            </div>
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
            Yet the data isn't clean, the team isn't confident, and every vendor promises magic.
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
            We help new-in-role CIOs and CTOs deliver board-ready AI results in 90 days — without the politics or the PowerPoint.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#8E3BFF] bg-opacity-10 flex items-center justify-center">
              <Zap className="w-8 h-8 text-[#8E3BFF]" />
            </div>
            <h3 className="text-2xl font-bold text-black">Speed</h3>
            <p className="text-gray-700">
              Visible impact in weeks, not years.
            </p>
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
              New-in-role CIOs and CTOs face immense pressure to deliver AI results quickly, but they're stuck between board expectations and team capabilities.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              You need credible, fast wins that prove you can execute — without the risk of expensive failures or vendor lock-in.
            </p>
            <a href="#how-we-do-it" className="inline-flex items-center gap-2 text-[#7F95D1] hover:text-[#8E3BFF] font-semibold transition-colors">
              See How We Do It
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-red-400 pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">Board Pressure</h3>
              <p className="text-gray-600">Quarterly expectations for AI ROI</p>
            </div>
            <div className="border-l-4 border-amber-400 pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">Team Gap</h3>
              <p className="text-gray-600">Skills shortage and legacy thinking</p>
            </div>
            <div className="border-l-4 border-[#8E3BFF] pl-6 py-4">
              <h3 className="font-bold text-xl text-black mb-2">Delivery Risk</h3>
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
              <h3 className="text-2xl font-bold text-black">Assess (10 Days)</h3>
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
              <h3 className="text-2xl font-bold text-black">Activate (60 Days)</h3>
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

          <div className="grid md:grid-cols-3 gap-8 py-8">
            <div className="space-y-2">
              <div className="text-5xl font-bold text-[#8E3BFF]">£3B+</div>
              <p className="text-gray-700">Transformations delivered in 90 days</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-[#8E3BFF]">Ex-Deloitte</div>
              <p className="text-gray-700">Ex-CPG | Tech Nation Exceptional Talent</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-[#8E3BFF]">Proven</div>
              <p className="text-gray-700">CPG, Energy, Manufacturing, Property</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center pt-8 border-t border-gray-200">
            <div className="text-center text-gray-500 font-semibold">Pladis</div>
            <div className="text-center text-gray-500 font-semibold">Deloitte</div>
            <div className="text-center text-gray-500 font-semibold">Buynomics</div>
            <div className="text-center text-gray-500 font-semibold">Tech Nation</div>
            <div className="text-center text-gray-500 font-semibold">AWS</div>
          </div>

          <p className="text-xl text-gray-700 max-w-3xl mx-auto pt-8">
            Because when your career credibility is on the line, you deserve operators who've been there before.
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
              We built AI Navi after decades in global enterprise roles where AI was over-promised and under-delivered.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Boards wanted outcomes; teams got PowerPoint.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              So we took what worked in £3B businesses and made it accessible to the mid-market — fractional AI leadership that delivers real EBITDA impact without the consulting circus.
            </p>
            <p className="text-xl font-semibold text-black">
              We believe AI should be simple, credible, and profitable — not a buzzword on a slide.
            </p>
          </div>

          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <div className="w-full h-full bg-gradient-to-br from-[#8E3BFF] to-[#7F95D1] opacity-20 flex items-center justify-center">
              <Users className="w-40 h-40 text-black opacity-50" />
            </div>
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
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center">
                <span className="text-4xl font-bold text-[#8E3BFF]">HD</span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-2">Haja Deen</h3>
                <p className="text-[#7F95D1] font-semibold mb-4">Co-Founder</p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>25+ years leading transformative technology initiatives worldwide.</p>
                <p>Former Global Data & AI Director for a £3B CPG business.</p>
                <p>Startup founder × 2 | Tech Nation Exceptional Talent.</p>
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
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center">
                <span className="text-4xl font-bold text-[#8E3BFF]">AC</span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-2">Abhishek Choudhury</h3>
                <p className="text-[#7F95D1] font-semibold mb-4">Co-Founder</p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>C-level AI & Analytics Advisor with 18+ years driving enterprise AI innovation.</p>
                <p>Ex-Deloitte | Ex-CPG | Author.</p>
                <p>Delivered 30+ AI products yearly with lean teams.</p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-black font-semibold italic">
                    "AI should serve business results — not the other way around."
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
          <p className="text-xl text-gray-700 mt-4">Real results. Real speed. Real impact.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div className="relative h-64 bg-gradient-to-br from-[#8E3BFF] to-[#7F95D1] flex items-center justify-center">
              <Play className="w-16 h-16 text-white opacity-80" />
              <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold text-[#8E3BFF]">
                SalesGenius.ai
              </div>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-bold text-black">SalesGenius.ai Case Study</h3>
              <p className="text-gray-700 leading-relaxed">
                Built and launched an AI sales platform that turns conversations into conversion insights in 4 weeks.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From concept to live MVP in under 30 days — fractional CTO delivery at start-up speed.
              </p>
              <button className="flex items-center gap-2 text-[#7F95D1] hover:text-[#8E3BFF] font-semibold transition-colors">
                <Play className="w-5 h-5" />
                Watch the 2-Minute Case Study
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div className="relative h-64 bg-gradient-to-br from-[#FF82A9] to-[#FFC0BE] flex items-center justify-center">
              <Play className="w-16 h-16 text-white opacity-80" />
              <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold text-[#8E3BFF]">
                ApplyGenius.ai
              </div>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-2xl font-bold text-black">ApplyGenius.ai Case Study</h3>
              <p className="text-gray-700 leading-relaxed">
                AI-powered talent matching platform that helps SMBs hire faster and smarter.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Delivered MVP and go-to-market strategy within 6 weeks, cutting manual screening time by 70%.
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

function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-black mb-8">Technology Partners</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center mb-8">
          <div className="text-gray-500 font-bold text-2xl">AWS</div>
          <div className="text-gray-500 font-bold text-2xl">Azure</div>
          <div className="text-gray-500 font-bold text-2xl">GCP</div>
          <div className="text-gray-500 font-bold text-2xl">OpenAI</div>
          <div className="text-gray-500 font-bold text-2xl">Anthropic</div>
        </div>
        <p className="text-lg text-gray-700">
          We design AI solutions that fit your stack — secure, compliant, board-ready.
        </p>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section id="cta" className="py-20 lg:py-32 bg-[#FFEBE7]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-black leading-tight">
          Ready to show AI results your board can see in 90 days?
        </h2>
        <p className="text-xl text-gray-700">
          Founder-led. No sales pitch. Just value.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <button className="px-8 py-4 bg-[#8E3BFF] text-white font-semibold rounded-lg hover:bg-[#FF82A9] transition-all duration-300 shadow-lg hover:shadow-xl">
            Get Your AI Launchpad Playbook
          </button>
          <button className="px-8 py-4 border-2 border-[#8E3BFF] text-[#8E3BFF] font-semibold rounded-lg hover:bg-[#8E3BFF] hover:text-white transition-all duration-300">
            Book a 30-Minute Insights Call
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-stone-100 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-600 text-sm">
            © AI Navi — Business-First AI. Zero Fluff. All Outcomes.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="text-gray-600 hover:text-[#8E3BFF] transition-colors">Privacy</a>
            <a href="#terms" className="text-gray-600 hover:text-[#8E3BFF] transition-colors">Terms</a>
            <a href="mailto:info@ainavi.co.uk" className="text-gray-600 hover:text-[#8E3BFF] transition-colors">
              info@ainavi.co.uk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;
