import React from "react";
import { ShieldCheck, Info, Eye, Lock, RefreshCw, Mail, UserCheck, Cookie } from "lucide-react";

export default function PrivacyPolicy() {
  const sections = [
    { id: "intro", title: "Introduction", icon: <Info size={20} />, content: "At Teezy Club, we value your privacy. This policy explains how we collect, use, and protect your personal information." },
    { id: "collect", title: "Information We Collect", icon: <Eye size={20} />, list: ["Personal information: name, email, phone number, shipping address.", "Technical information: IP address, browser type, device info.", "Cookies and tracking data for analytics and marketing purposes."] },
    { id: "usage", title: "How We Use Your Information", icon: <UserCheck size={20} />, list: ["To process and deliver orders.", "To send newsletters, promotions, and important updates.", "To improve website experience and services.", "To prevent fraud and ensure security."] },
    { id: "sharing", title: "Sharing Information", icon: <ShieldCheck size={20} />, content: "We may share your information with trusted third-party service providers such as payment gateways and shipping companies to fulfill your orders. We do not sell your data to third parties." },
    { id: "cookies", title: "Cookies & Tracking", icon: <Cookie size={20} />, content: "We use cookies for analytics, personalization, and marketing. You can adjust your browser settings to manage cookies." },
    { id: "security", title: "Security", icon: <Lock size={20} />, content: "We implement industry-standard security measures to protect your personal information using encrypted protocols." },
    { id: "updates", title: "Policy Updates", icon: <RefreshCw size={20} />, content: "We may update this policy periodically. Please review it regularly for any changes." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Hero Header */}
      <header className="bg-white border-b border-slate-200 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Privacy Policy
          </h1>
         
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Quick Links Sidebar (Desktop) */}
        <aside className="hidden lg:block sticky top-8 h-fit space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 px-2">Contents</p>
          <nav className="flex flex-col space-y-1">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-white p-2 rounded-lg transition-all">
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-3 space-y-16">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-bold text-slate-800">{section.title}</h2>
              </div>
              
              {section.content && (
                <p className="text-slate-600 leading-relaxed">
                  {section.content}
                </p>
              )}

              {section.list && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Contact Card */}
          <section className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Mail className="text-blue-400" /> Have questions?
              </h3>
              <p className="text-slate-400 text-sm">Our legal team is here to help clarify any concerns.</p>
            </div>
            <a 
              href="/contact" 
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-medium transition-colors"
            >
              Contact Us
            </a>
          </section>
        </main>
      </div>
      
    </div>
  );
}