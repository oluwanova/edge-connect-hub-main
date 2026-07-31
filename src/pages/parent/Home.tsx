import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wifi, GraduationCap, Sun, TrendingUp, Briefcase, ArrowRight,
  Building2, Users, Zap, Shield, Rocket, Target, Heart,
  CheckCircle, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';

const BRANDS = [
  {
    id: 'edgelinks', name: 'EdgeLinks', icon: Wifi,
    color: 'from-gold-500 to-amber-600', bgColor: 'bg-gradient-to-br from-gold-500/10 via-amber-500/5 to-transparent', borderColor: 'border-gold-500/30',
    description: 'Smart WiFi for dense communities. No more buffering.',
    mission: 'To provide reliable, unlimited, and affordable internet access to underserved communities across Africa.',
    vision: 'A world where every community has seamless connectivity, enabling education, business, and innovation to thrive.',
    href: '/edgelinks', stats: '8 Active Clusters', features: ['Unlimited Data', 'Volume Discounts', 'No Contracts'], cta: 'Explore EdgeLinks'
  },
  {
    id: 'edgelab', name: 'EdgeLab', icon: GraduationCap,
    color: 'from-blue-500 to-cyan-600', bgColor: 'bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent', borderColor: 'border-blue-500/30',
    description: 'Tech academy & innovation hub. Learn, build, innovate.',
    mission: 'To democratize tech education and empower the next generation of African innovators and developers.',
    vision: 'A thriving tech ecosystem where anyone can learn to code, build solutions, and shape the digital future.',
    href: '/edgelab', stats: '120+ Students Trained', features: ['Courses', 'Bootcamps', 'Mentorship'], cta: 'Explore EdgeLab'
  },
  {
    id: 'edgeworks', name: 'EdgeWorks', icon: Sun,
    color: 'from-emerald-500 to-green-600', bgColor: 'bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-transparent', borderColor: 'border-emerald-500/30',
    description: 'Solar & renewable energy solutions for Africa.',
    mission: 'To provide sustainable, affordable energy solutions that power communities and drive economic growth.',
    vision: 'A continent powered by clean, renewable energy where every home and business has reliable electricity.',
    href: '/edgeworks', stats: '2 Buildings Powered', features: ['Solar Solutions', 'Installations', 'Maintenance'], cta: 'Explore EdgeWorks'
  },
  {
    id: 'edgefunds', name: 'EdgeFunds', icon: TrendingUp,
    color: 'from-purple-500 to-pink-600', bgColor: 'bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-transparent', borderColor: 'border-purple-500/30',
    description: 'Earn 5% monthly returns. Invest in infrastructure.',
    mission: 'To democratize investment opportunities and enable community-driven infrastructure development.',
    vision: 'A future where everyone can participate in building their communities while earning sustainable returns.',
    href: '/edgefunds', stats: '₦2.1M Invested', features: ['5% Monthly Returns', '3-Month Lock-up', 'Revenue Share'], cta: 'Explore EdgeFunds'
  },
  {
    id: 'edgegigs', name: 'EdgeGigs', icon: Briefcase,
    color: 'from-orange-500 to-red-600', bgColor: 'bg-gradient-to-br from-orange-500/10 via-red-500/5 to-transparent', borderColor: 'border-orange-500/30',
    description: 'Find work or hire talent. Flexible freelance gigs.',
    mission: 'To create economic opportunities by connecting talent with meaningful work across Africa.',
    vision: 'A vibrant gig economy where anyone can earn, grow, and thrive on their own terms.',
    href: '/edgegigs', stats: '47 Active Freelancers', features: ['Find Gigs', 'Post Jobs', 'Flexible Work'], cta: 'Explore EdgeGigs'
  }
];

const STATS = [
  ['Communities Served', '8+', Building2], ['Students Trained', '120+', GraduationCap],
  ['Solar Projects', '2', Sun], ['Investments Raised', '₦2.1M+', TrendingUp],
  ['Active Freelancers', '47', Briefcase], ['Partner Network', 'Growing', Users]
] as const;

const TESTIMONIALS = [
  ['EdgeLinks changed everything for our hostel. Now all 50 rooms have fast, reliable internet.', 'Sarah Adebayo', 'Landlord, Ikeja', 'EdgeLinks'],
  ['The EdgeLab bootcamp gave me the skills I needed to land my first developer job in 6 months.', 'Chidi Okonkwo', 'Software Developer', 'EdgeLab'],
  ['EdgeWorks installed solar panels at our community center. Now we have power 24/7!', 'Grace Eze', 'Community Leader, Surulere', 'EdgeWorks']
];

const Home = () => {
  const navigate = useNavigate();
  const brandsRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white overflow-x-hidden">
      <Navbar />
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300"><Zap className="h-3 w-3 mr-2" />5 Brands, One Mission</Badge>
            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 tracking-tighter uppercase leading-tight">
              Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">Communities</span><br />Through Innovation
            </h1>
            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Showball's Edge is a family of 5 innovative brands delivering internet, education, energy, investment, and freelance solutions across Africa.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <Button onClick={() => brandsRef.current?.scrollIntoView({ behavior: 'smooth' })} className="bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-oswald-black h-14 px-10 text-lg uppercase">
                Explore Our Brands <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button onClick={() => navigate('/story')} variant="outline" className="border-slate-700 hover:border-gold-500 text-white h-14 px-10 text-lg uppercase">Our Story</Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
              <span className="flex items-center gap-2"><Shield className="h-4 w-4 text-emerald-400" />5 Trusted Brands</span>
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-blue-400" />200+ Community Members</span>
              <span className="flex items-center gap-2"><Rocket className="h-4 w-4 text-gold-400" />Built in Lagos, Nigeria</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {STATS.map(([label, value, Icon]) => (
            <div key={label} className="text-center">
              <Icon className="h-6 w-6 text-gold-400 mx-auto mb-3" />
              <p className="font-oswald-black text-2xl md:text-3xl text-white">{value}</p>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={brandsRef} className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gold-500/20 border-gold-500/30 text-gold-300"><Target className="h-3 w-3 mr-2" />Our 5 Pillars</Badge>
            <h2 className="font-oswald-black text-3xl md:text-5xl uppercase">The <span className="text-gold-400">Showball's Edge</span> Ecosystem</h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto text-lg mt-4">Five innovative brands working together to empower communities and drive growth.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 items-stretch">
            {BRANDS.map((brand) => (
              <article key={brand.id} onClick={() => navigate(brand.href)} className={`group ${brand.bgColor} border ${brand.borderColor} rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-transform duration-200 flex h-full flex-col`}>
                <div className="flex items-center gap-3 mb-5">
                  <div className={`shrink-0 p-2.5 rounded-xl bg-gradient-to-br ${brand.color}`}><brand.icon className="h-6 w-6 text-white" /></div>
                  <div className="min-w-0"><h3 className="font-oswald-black text-xl uppercase">{brand.name}</h3><p className="text-[11px] leading-tight text-gold-500/80 font-bold uppercase">{brand.stats}</p></div>
                </div>
                <p className="text-slate-300 mb-4 text-sm leading-relaxed">{brand.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">{brand.features.map(feature => <span key={feature} className="text-[10px] font-bold uppercase text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full">{feature}</span>)}</div>
                <div className="space-y-3 pt-4 border-t border-slate-800/50">
                  <p className="text-[11px] leading-relaxed text-slate-400"><Target className="inline h-3.5 w-3.5 text-gold-500 mr-1.5" /><b className="text-gold-500/80">Mission:</b> {brand.mission}</p>
                  <p className="text-[11px] leading-relaxed text-slate-400"><Heart className="inline h-3.5 w-3.5 text-amber-500 mr-1.5" /><b className="text-amber-500/80">Vision:</b> {brand.vision}</p>
                </div>
                <p className="text-gold-500 font-bold uppercase text-xs mt-auto pt-6">{brand.cta} <ArrowRight className="inline h-4 w-4 ml-1" /></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900/50 border-y border-slate-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Badge className="mb-4 bg-gold-500/20 text-gold-300"><Heart className="h-3 w-3 mr-2" />Our Why</Badge>
          <h2 className="font-oswald-black text-3xl md:text-5xl uppercase mb-6">Unified <span className="text-gold-400">Mission</span></h2>
          <p className="text-xl text-slate-300/90 leading-relaxed">
            At Showball's Edge, we believe that access to technology, education, energy, capital, and opportunity are the building blocks of thriving communities.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14"><h2 className="font-oswald-black text-3xl md:text-5xl uppercase">Real Stories. <span className="text-gold-400">Real Impact.</span></h2></div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(([quote, author, role, brand]) => (
              <div key={author} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">{[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />)}</div>
                <p className="text-slate-300">“{quote}”</p>
                <div className="mt-5 pt-4 border-t border-slate-800"><p className="font-bold text-white">{author}</p><p className="text-xs text-slate-500">{role} · {brand}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-oswald-black text-3xl md:text-5xl uppercase">Ready to Find Your <span className="text-gold-400">Edge?</span></h2>
          <p className="text-slate-300 mt-4 mb-8">Explore our ecosystem and join a growing community building Africa's future.</p>
          <Button onClick={() => navigate('/signup')} className="bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-black uppercase h-14 px-10">
            Get Started <CheckCircle className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
