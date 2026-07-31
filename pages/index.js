import Link from "next/link";
import Footer from "../components/Footer";
import { 
  FaBuilding, 
  FaSignInAlt, 
  FaUserPlus, 
  FaUserShield, 
  FaCalendarCheck, 
  FaBullhorn, 
  FaChartLine, 
  FaArrowRight, 
  FaLaptopCode, 
  FaLock, 
  FaCheckCircle 
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-blue-600 selection:text-white font-sans">
      {/* Dynamic Header Navbar */}
      <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <FaBuilding className="text-white text-xl" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">
                NexaMind
              </span>
              <span className="text-xs sm:text-sm font-semibold text-blue-400 block -mt-1 tracking-wider uppercase">
                Technologies
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#modules" className="hover:text-blue-400 transition-colors">Modules</a>
            <a href="#stats" className="hover:text-blue-400 transition-colors">Overview</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link 
              href="/login" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all"
            >
              <FaSignInAlt className="text-blue-400" /> Sign In
            </Link>
            <Link 
              href="/register" 
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <FaUserPlus /> Register
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
          {/* Ambient Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
          <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-medium mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              Empowering Next-Gen Workforce Solutions
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
              Smart Enterprise Portal for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500 bg-clip-text text-transparent">
                NexaMind Technologies
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Streamline employee onboarding, automated leave approvals, centralized announcements, and enterprise workflows in one intuitive unified platform.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
              <Link 
                href="/login" 
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Access Portal Login <FaArrowRight className="text-sm" />
              </Link>
              <Link 
                href="/register" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all"
              >
                New Employee Register
              </Link>
            </div>

            {/* Interactive Preview Mockup Card */}
            <div className="mt-16 max-w-5xl mx-auto p-4 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-slate-400 ml-2 font-mono">nexamind.portal/dashboard</span>
                </div>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                  Live System Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80 bg-slate-800/40">
                  <div className="text-xs text-slate-400 mb-1">Active Workforce</div>
                  <div className="text-2xl font-bold text-white">NexaMind Team</div>
                  <div className="text-xs text-blue-400 mt-2 flex items-center gap-1">
                    <FaCheckCircle /> Encrypted Auth
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80 bg-slate-800/40">
                  <div className="text-xs text-slate-400 mb-1">Leave Requests</div>
                  <div className="text-2xl font-bold text-emerald-400">Automated Sync</div>
                  <div className="text-xs text-emerald-400/80 mt-2 flex items-center gap-1">
                    <FaCheckCircle /> Multi-tier Approvals
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-850 border border-slate-800/80 bg-slate-800/40">
                  <div className="text-xs text-slate-400 mb-1">Security Standard</div>
                  <div className="text-2xl font-bold text-indigo-400">Role-Based Access</div>
                  <div className="text-xs text-indigo-400/80 mt-2 flex items-center gap-1">
                    <FaCheckCircle /> Admin / Manager / User
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Bar */}
        <section id="stats" className="border-y border-slate-800/80 bg-slate-900/40 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-400">99.9%</div>
                <div className="text-sm text-slate-400 mt-1">Platform Uptime</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-indigo-400">24/7</div>
                <div className="text-sm text-slate-400 mt-1">Cloud Portal Access</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400">100%</div>
                <div className="text-sm text-slate-400 mt-1">Role Security</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-purple-400">Instant</div>
                <div className="text-sm text-slate-400 mt-1">Email Notifications</div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Modules Grid */}
        <section id="modules" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm font-semibold tracking-widest text-blue-400 uppercase">
              Integrated Enterprise Modules
            </h2>
            <p className="mt-3 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Designed to Powers NexaMind Technologies Operations
            </p>
            <p className="mt-4 text-slate-400 text-base">
              Explore the core modules engineered for effortless team management, employee self-service, and executive oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaUserShield />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Smart Onboarding & RBAC</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Role-based authorization for Admin, Manager, and Employee tiers with secure account approval workflows.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaCalendarCheck />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Leave & Attendance System</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Apply for leaves, upload supporting documentation, and track approval status seamlessly with manager review tools.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaBullhorn />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Announcements & Holidays</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Stay informed with broadcasted company announcements, holiday calendars, and organization-wide bulletins.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaLaptopCode />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Profile & Document Management</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Maintain complete employee records, profile details, avatar uploads, and official document attachments.
              </p>
            </div>

            {/* Card 5 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaChartLine />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Analytics & Reporting</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Real-time dashboard metrics, staff headcount summaries, and downloadable excel reporting for management.
              </p>
            </div>

            {/* Card 6 */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform">
                <FaLock />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Resignation & Clearance</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Structured offboarding workflows, resignation submittals, notice period tracking, and department clearance.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-blue-900/60 via-indigo-900/60 to-slate-900 border border-blue-500/30 p-8 sm:p-12 overflow-hidden text-center shadow-2xl">
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Get Started with NexaMind Technologies?
            </h2>
            <p className="mt-4 text-slate-300 max-w-xl mx-auto text-base sm:text-lg">
              Sign in to your account or register as a new team member to access your enterprise portal immediately.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/login" 
                className="px-8 py-3.5 rounded-xl text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30"
              >
                Sign In to Account
              </Link>
              <Link 
                href="/register" 
                className="px-8 py-3.5 rounded-xl text-base font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 transition-all"
              >
                Create New Account
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Component */}
      <Footer />
    </div>
  );
}

