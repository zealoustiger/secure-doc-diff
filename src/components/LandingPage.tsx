import { FileText, Lock, Zap, FileSpreadsheet, Check, Shield, Clock, ChevronDown } from 'lucide-react';
import DocumentDiff from './DocumentDiff';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">SnapDiff Pro</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How it Works</a>
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</a>
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors">
            Upgrade to Pro
          </button>
        </div>
      </nav>

      {/* Hero Section with Embedded Tool */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Background gradient decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-blue-100">
            <Shield className="w-4 h-4" />
            100% Client-Side Processing. Zero Server Uploads.
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Compare Documents Online Free.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Instantly. Securely.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            SnapDiff Pro is the fastest client-side redline tool. Compare Word, Excel, and text files side-by-side directly in your browser. Zero uploads, zero tracking, 100% private.
          </p>
        </div>

        {/* The Actual Tool */}
        <div className="relative max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl shadow-indigo-100 border border-slate-200 overflow-hidden">
            <DocumentDiff />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">
            Trusted by professionals who handle sensitive data
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-slate-700 font-bold text-lg"><Shield className="w-6 h-6" /> Legal Firms</div>
            <div className="flex items-center gap-2 text-slate-700 font-bold text-lg"><FileSpreadsheet className="w-6 h-6" /> Accounting</div>
            <div className="flex items-center gap-2 text-slate-700 font-bold text-lg"><FileText className="w-6 h-6" /> HR Departments</div>
            <div className="flex items-center gap-2 text-slate-700 font-bold text-lg"><Zap className="w-6 h-6" /> Startups</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              No accounts, no uploads, no waiting. Just pure, instant comparison.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileText className="w-8 h-8 text-blue-600" />,
                title: "1. Drop Your Files",
                desc: "Select your original and revised documents (.docx, .xlsx, .txt, or .csv)."
              },
              {
                icon: <Zap className="w-8 h-8 text-blue-600" />,
                title: "2. Instant Redline",
                desc: "Our browser-based engine instantly highlights additions in emerald and deletions in red."
              },
              {
                icon: <Lock className="w-8 h-8 text-blue-600" />,
                title: "3. Zero Trace Left",
                desc: "Close the tab. Your files were never uploaded to any server. Complete privacy guaranteed."
              }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Why professionals choose <span className="text-blue-600">SnapDiff Pro</span>
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Military-Grade Privacy", desc: "Unlike free online tools, we don't have a backend server to store your files. Processing happens locally via WebAssembly." },
                  { title: "Blazing Fast Performance", desc: "No upload or download wait times. Large documents are parsed and compared in milliseconds." },
                  { title: "Universal Format Support", desc: "Native support for Word (.docx), Excel (.xlsx), CSV, and plain text files." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                        <Check className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <p className="text-slate-600">The <span className="bg-red-100 text-red-700 line-through px-1 rounded">quarterly revenue</span> <span className="bg-green-100 text-green-700 px-1 rounded">annual profit</span> increased by 15%.</p>
                  <p className="text-slate-600">Please review the attached <span className="bg-green-100 text-green-700 px-1 rounded">updated financial</span> statements.</p>
                </div>
              </div>
              <p className="text-center text-sm text-slate-500 italic">
                "Finally, a tool I can use for client NDAs without worrying about data leaks." 
                <br/>— Sarah J., Corporate Attorney
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
          {[
          {
            q: "Is my document really safe? Do you store it?",
            a: "Absolutely not. SnapDiff Pro runs 100% in your browser using client-side JavaScript. Your file is never uploaded to our servers, and we have no database to store it. Once you close the tab, it's gone forever."
          },
          {
            q: "What file formats are supported?",
            a: "We currently support Microsoft Word (.docx), Excel (.xlsx, .xls), CSV, and plain text (.txt) files. PDF support is coming soon for Pro users."
          },
          {
            q: "Is there a limit to the free version?",
            a: "Yes, the free tier allows up to 3 document comparisons per day. For unlimited comparisons, larger file sizes (up to 50MB), and priority support, you can upgrade to Pro for $9/month."
          }
          ].map((faq, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-start gap-3">
              <span className="text-blue-600 font-bold">Q:</span> {faq.q}
            </h3>
            <p className="text-slate-600 pl-7">{faq.a}</p>
          </div>
          ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">SnapDiff Pro</span>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} SnapDiff Pro. All rights reserved. Built with privacy first.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
