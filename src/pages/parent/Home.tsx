import { Link } from 'react-router-dom';
import {
  ArrowRight, Briefcase, Check, GraduationCap, Sun,
  TrendingUp, Users, Wifi
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';

const services = [
  {
    name: 'Internet',
    brand: 'EdgeLinks',
    description: 'Reliable WiFi and flexible vouchers for residents, hostels and growing communities.',
    action: 'Get connected',
    href: '/edgelinks',
    icon: Wifi,
    tone: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'Learning',
    brand: 'EdgeLab',
    description: 'Practical courses, bootcamps and mentorship designed for real opportunities.',
    action: 'Explore learning',
    href: '/edgelab',
    icon: GraduationCap,
    tone: 'bg-blue-50 text-blue-700',
  },
  {
    name: 'Energy',
    brand: 'EdgeWorks',
    description: 'Solar, inverter and maintenance services for homes, businesses and communities.',
    action: 'Find a solution',
    href: '/edgeworks',
    icon: Sun,
    tone: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Investments',
    brand: 'EdgeFunds',
    description: 'Participate in infrastructure projects and monitor your investments in one place.',
    action: 'View opportunities',
    href: '/edgefunds',
    icon: TrendingUp,
    tone: 'bg-violet-50 text-violet-700',
  },
  {
    name: 'Work',
    brand: 'EdgeGigs',
    description: 'Find flexible work, offer your skills or hire trusted talent from the community.',
    action: 'Find opportunities',
    href: '/edgegigs',
    icon: Briefcase,
    tone: 'bg-orange-50 text-orange-700',
  },
];

const steps = [
  ['Choose what you need', 'Start with internet, learning, energy, investment or work.'],
  ['Create one account', 'Your account adapts as you use more services.'],
  ['Manage it in one place', 'Track vouchers, requests, earnings and investments from your dashboard.'],
];

const Home = () => (
  <div className="brand-page min-h-screen bg-slate-950 text-white">
    <Navbar />

    <main>
      <section className="border-b border-slate-200 pt-16">
        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold text-amber-700">Built for growing communities</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
              Everyday services. One connected ecosystem.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Get reliable internet, learn practical skills, access clean energy, find work and participate in community investments—all through one account.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-xl bg-slate-950 px-6 text-white hover:bg-slate-800">
                <Link to="/signup">Get started <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-slate-300 bg-white px-6 text-slate-800">
                <Link to="/edgelinks/voucher">Buy a WiFi voucher</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              {['One account', 'Five connected services', 'Local support'].map(item => (
                <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600" />{item}</span>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_25px_80px_-35px_rgba(15,23,42,.3)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-medium text-slate-500">What do you need today?</p>
                <p className="mt-1 text-xl font-semibold">Choose a service</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-slate-100"><Users className="h-5 w-5" /></span>
            </div>
            <div className="mt-3 divide-y divide-slate-100">
              {services.map(({ name, href, icon: Icon, tone }) => (
                <Link key={href} to={href} className="group flex items-center gap-4 rounded-xl px-2 py-4 hover:bg-slate-50">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                  <span className="flex-1 font-medium">{name}</span>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-slate-700" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-700">Our services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Start with what matters to you.</h2>
          <p className="mt-4 text-lg text-slate-600">Each service works on its own. Together, they help communities connect, learn, earn and grow.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ name, brand, description, action, href, icon: Icon, tone }) => (
            <Link key={href} to={href} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">{brand}</p>
              <h3 className="mt-1 text-xl font-semibold">{name}</h3>
              <p className="mt-3 min-h-20 leading-6 text-slate-600">{description}</p>
              <span className="mt-6 flex items-center text-sm font-semibold text-slate-900">{action}<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold text-amber-700">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Simple from the first click.</h2>
              <p className="mt-4 leading-7 text-slate-600">You do not need to understand our internal roles or business structure. Tell us what you want to do and we will guide you.</p>
              <Button asChild variant="outline" className="mt-7 rounded-xl"><Link to="/how-it-works">See how it works</Link></Button>
            </div>
            <div className="space-y-3">
              {steps.map(([title, body], index) => (
                <div key={title} className="flex gap-5 rounded-2xl bg-[#fbfaf7] p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white">{index + 1}</span>
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 leading-6 text-slate-600">{body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="rounded-[2rem] bg-slate-950 px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to get started?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Create one account, choose the service you need and manage everything from your dashboard.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300"><Link to="/signup">Create an account</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl border-slate-700 bg-transparent text-white hover:bg-slate-800"><Link to="/contact">Talk to us</Link></Button>
          </div>
        </div>
      </section>
    </main>
  </div>
);

export default Home;
