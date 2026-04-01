/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Calendar, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Rocket, 
  Handshake, 
  CheckCircle,
  School,
  Building2,
  Quote,
  Megaphone,
  Brain,
  Network,
  Globe,
  Mail,
  ArrowUpRight
} from 'lucide-react';

// --- Types ---
type Page = 'archive' | 'event' | 'about' | 'tickets';

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => (
  <nav className="bg-slate-50/70 backdrop-blur-xl fixed top-0 w-full z-50 shadow-xl shadow-purple-500/5">
    <div className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto">
      <div 
        className="text-xl font-extrabold tracking-tighter text-slate-900 cursor-pointer font-headline"
        onClick={() => setCurrentPage('archive')}
      >
        ATC Africa
      </div>
      <div className="hidden md:flex items-center space-x-8">
        <button 
          onClick={() => setCurrentPage('archive')}
          className={`${currentPage === 'archive' ? 'text-primary font-bold border-b-2 border-primary' : 'text-slate-600'} hover:text-primary transition-colors font-headline text-sm uppercase tracking-wider`}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentPage('event')}
          className={`${currentPage === 'event' ? 'text-primary font-bold border-b-2 border-primary' : 'text-slate-600'} hover:text-primary transition-colors font-headline text-sm uppercase tracking-wider`}
        >
          Speaker
        </button>
        <button 
          onClick={() => setCurrentPage('about')}
          className={`${currentPage === 'about' ? 'text-primary font-bold border-b-2 border-primary' : 'text-slate-600'} hover:text-primary transition-colors font-headline text-sm uppercase tracking-wider`}
        >
          About
        </button>
        <button 
          onClick={() => setCurrentPage('about')}
          className="text-slate-600 hover:text-primary transition-colors font-headline text-sm uppercase tracking-wider"
        >
          Involve
        </button>
      </div>
      <button 
        onClick={() => setCurrentPage('tickets')}
        className="gradient-bg text-on-primary px-8 py-3 rounded-full font-bold font-headline scale-95 active:scale-90 duration-200 shadow-lg shadow-purple-500/20"
      >
        Get Ticket
      </button>
    </div>
  </nav>
);

const Footer = () => (
  <footer className="bg-slate-100 py-16">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
      <div className="col-span-1">
        <div className="text-lg font-bold text-slate-800 mb-6 font-headline">ATC Africa</div>
        <p className="text-slate-500 text-sm leading-relaxed">
          Curating the innovation landscape across the continent. One meetup at a time.
        </p>
      </div>
      <div>
        <h4 className="font-headline text-sm uppercase tracking-widest text-slate-900 font-bold mb-6">Explore</h4>
        <ul className="space-y-4">
          <li><a className="text-slate-500 hover:text-slate-900 transition-all font-headline text-xs uppercase tracking-widest" href="#">Community</a></li>
          <li><a className="text-slate-500 hover:text-slate-900 transition-all font-headline text-xs uppercase tracking-widest" href="#">Sponsorship</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-headline text-sm uppercase tracking-widest text-slate-900 font-bold mb-6">Support</h4>
        <ul className="space-y-4">
          <li><a className="text-slate-500 hover:text-slate-900 transition-all font-headline text-xs uppercase tracking-widest" href="#">Privacy Policy</a></li>
          <li><a className="text-slate-500 hover:text-slate-900 transition-all font-headline text-xs uppercase tracking-widest" href="#">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-headline text-sm uppercase tracking-widest text-slate-900 font-bold mb-6">Newsletter</h4>
        <div className="relative">
          <input 
            className="w-full bg-transparent border-b border-outline-variant/30 py-2 focus:outline-none focus:border-primary transition-all font-headline text-xs tracking-widest" 
            placeholder="YOUR@EMAIL.COM" 
            type="email"
          />
          <button className="absolute right-0 top-1 text-primary">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-slate-200">
      <p className="text-slate-400 font-headline text-xs uppercase tracking-widest">© 2024 ATC Africa. All rights reserved.</p>
    </div>
  </footer>
);

// --- Pages ---

const ArchivePage = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-32 pb-20"
  >
    <section className="max-w-7xl mx-auto px-8 mb-32">
      <div className="editorial-grid">
        <div className="col-span-12 md:col-span-8">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Archive 2023-2024</span>
          <h1 className="font-headline font-extrabold text-7xl tracking-tighter text-on-background leading-none mb-8">
            Look back at where <br/><span className="text-primary">we've been</span>
          </h1>
          <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl">
            From the bustling tech hubs of Lagos to the policy corridors of Abuja and the academic heartbeat of Ibadan, ATC Africa has been weaving a tapestry of innovation across Nigeria. Each meetup is more than a gathering; it’s a catalyst for local ecosystems.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 flex items-end justify-end">
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary">
            <p className="font-headline font-bold text-4xl text-primary">12+</p>
            <p className="text-sm uppercase tracking-widest text-on-surface-variant">Cities Connected</p>
          </div>
        </div>
      </div>
    </section>

    {/* Lagos */}
    <section className="max-w-7xl mx-auto px-8 mb-20">
      <div className="editorial-grid items-center">
        <div className="col-span-12 md:col-span-7 relative group">
          <div className="absolute -inset-4 bg-primary/5 rounded-2xl group-hover:bg-primary/10 transition-colors"></div>
          <img 
            className="w-full aspect-[16/9] object-cover rounded-xl relative z-10 ambient-shadow grayscale hover:grayscale-0 transition-all duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7JkHQkjHfh0E6XM8upfumeVFSMzPTvA2wPscMrK6I819GzWa4OFUSgcVOxSjdlq7g_kLQgyg8tputizQ4rLI1kDoNr1OmXhfWIaJ0A-RbfPqIeOrnJm6x-2maeXAVxVWDB4BeOUmQFNkxlaoUqgsjrHblaKGsQXKjd1LV08VW7IkWT0f4L9prLCXSKi6mZeABi2daB9PPOqpzmt_uT0H1cKxvg4dG9TTkh31TOu9k34wR-6tFpc2BGcvm6U6_Yt09yJVii9GFC1aP"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="col-span-12 md:col-span-5 md:pl-12">
          <div className="flex items-center gap-4 mb-6">
            <MapPin className="text-primary" size={20} />
            <span className="text-sm font-bold tracking-widest uppercase">Lagos, Nigeria</span>
          </div>
          <h2 className="font-headline font-bold text-5xl tracking-tight mb-6">The Innovation Summit</h2>
          <p className="text-on-surface-variant mb-8 leading-loose">
            The flagship event where 500+ developers, founders, and investors converged to map out the future of FinTech in West Africa. A day of raw talent and high-stakes networking.
          </p>
          <div className="flex flex-wrap gap-2">
            {['FinTech', 'Venture Capital', 'Scale'].map(tag => (
              <span key={tag} className="bg-secondary-container px-4 py-1 rounded-full text-xs font-semibold text-on-secondary-container">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Abuja */}
    <section className="max-w-7xl mx-auto px-8 mb-20">
      <div className="editorial-grid items-center">
        <div className="col-span-12 md:col-span-5 order-2 md:order-1 md:pr-12 text-right">
          <div className="flex items-center gap-4 mb-6 justify-end">
            <span className="text-sm font-bold tracking-widest uppercase">Abuja, FCT</span>
            <Building2 className="text-primary" size={20} />
          </div>
          <h2 className="font-headline font-bold text-5xl tracking-tight mb-6">Governance & Tech</h2>
          <p className="text-on-surface-variant mb-8 leading-loose">
            Bridging the gap between policy makers and software engineers. We discussed data privacy, digital infrastructure, and the regulatory frameworks needed for a billion-dollar ecosystem.
          </p>
          <div className="flex flex-wrap gap-2 justify-end">
            {['Policy', 'Infrastructure', 'Data'].map(tag => (
              <span key={tag} className="bg-secondary-container px-4 py-1 rounded-full text-xs font-semibold text-on-secondary-container">{tag}</span>
            ))}
          </div>
        </div>
        <div className="col-span-12 md:col-span-7 order-1 md:order-2 relative group">
          <div className="absolute -inset-4 bg-tertiary/5 rounded-2xl group-hover:bg-tertiary/10 transition-colors"></div>
          <img 
            className="w-full aspect-[16/9] object-cover rounded-xl relative z-10 ambient-shadow grayscale hover:grayscale-0 transition-all duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvWnmWBjCgBKievoT8UIBj6Cld2OXChzH2W9I2sIsD0n1AlATMaqLnB9PKaN6vNezh3nOdYN11_WAhpsqUurVEt3541xya2SgrZ4XW4jLZdRbMfHBilcvSXPUO9epHeX6HjCeT94rvEIEq18wx9W1aDRjy1cOAAYB_9fiMFBGaizsgJuAC2afBBg7HEam-GokpXsLlccST5fBnkoS5wbz2pGpjabRArISLexqZ_iT5X4PslUUdV4RhBHFypKqkQqbNF7pnASDOTbkL"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>

    {/* Ibadan */}
    <section className="max-w-7xl mx-auto px-8 mb-32">
      <div className="editorial-grid items-center">
        <div className="col-span-12 md:col-span-7 relative group">
          <div className="absolute -inset-4 bg-primary/5 rounded-2xl group-hover:bg-primary/10 transition-colors"></div>
          <img 
            className="w-full aspect-[16/9] object-cover rounded-xl relative z-10 ambient-shadow grayscale hover:grayscale-0 transition-all duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPy3xLXpS6uj7-sNa-bDyJD3pgOrdZNVTAGDEQ52hw6ITXIDsCj6hpTVpAqsq1c-IGpxkH79vYx807Vx7rsL2ypS4eYBFzlDYZQmu-AghAqrkLeevQXi6AR22FK3U78RAM8BYcWpMrbWDxz1u8VG4OPr_vhCQrqHC7g9_dq82T6R1JVMk37mrqoTjfsvwH1RtJA0LZb2ILgwcTsHVIrvgXFOQt8xgxp3dVX9zTYof_9NLKs6AIGsHue86ueec3fgaIEn_BGZKkQDo5"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="col-span-12 md:col-span-5 md:pl-12">
          <div className="flex items-center gap-4 mb-6">
            <School className="text-primary" size={20} />
            <span className="text-sm font-bold tracking-widest uppercase">Ibadan, Oyo</span>
          </div>
          <h2 className="font-headline font-bold text-5xl tracking-tight mb-6">The Developer Ecosystem</h2>
          <p className="text-on-surface-variant mb-8 leading-loose">
            Tapping into the brilliant minds of the oldest tech community. A focus on open-source contributions, developer advocacy, and local talent retention strategies.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Open Source', 'Advocacy', 'Talent'].map(tag => (
              <span key={tag} className="bg-secondary-container px-4 py-1 rounded-full text-xs font-semibold text-on-secondary-container">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Quote */}
    <section className="bg-surface-container-low py-32 mb-32 overflow-hidden relative">
      <div className="absolute -right-20 -top-20 text-[20rem] font-black text-surface-container opacity-20 pointer-events-none">“</div>
      <div className="max-w-4xl mx-auto px-8 relative z-10">
        <p className="font-headline font-extrabold text-5xl italic text-on-background leading-tight text-center">
          "The future of tech in Africa isn't just about code—it's about the <span className="text-primary">human networks</span> we build across every city line."
        </p>
        <div className="mt-12 flex flex-col items-center">
          <div className="w-16 h-1 bg-primary mb-6"></div>
          <p className="font-bold text-lg">ATC Africa Community Voice</p>
          <p className="text-on-surface-variant uppercase tracking-widest text-sm">Collective Wisdom</p>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="max-w-7xl mx-auto px-8">
      <div className="gradient-bg rounded-3xl p-16 editorial-grid items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" fill="transparent" r="150" stroke="white" strokeWidth="2"></circle>
            <circle cx="200" cy="200" fill="transparent" r="100" stroke="white" strokeWidth="2"></circle>
            <circle cx="200" cy="200" fill="transparent" r="50" stroke="white" strokeWidth="2"></circle>
          </svg>
        </div>
        <div className="col-span-12 md:col-span-8 relative z-10">
          <h2 className="font-headline font-extrabold text-6xl text-on-primary mb-6">Hungry for more?</h2>
          <p className="text-xl text-on-primary opacity-80 max-w-xl mb-0">
            Dive deep into our full historical archive. We have documented every keynote, breakout session, and gallery since our inception in 2018.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 flex justify-end relative z-10">
          <button 
            onClick={onCtaClick}
            className="bg-white text-primary px-10 py-5 rounded-full font-extrabold font-headline text-lg hover:translate-y-[-4px] transition-transform shadow-2xl"
          >
            View Full Archive
          </button>
        </div>
      </div>
    </section>
  </motion.div>
);

const EventPage = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-20"
  >
    <section className="relative overflow-hidden pt-24 pb-32 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 z-10">
          <span className="text-primary font-bold tracking-widest uppercase mb-4 block">July 12, 2025 • Port Harcourt</span>
          <h1 className="font-headline font-extrabold text-7xl lg:text-8xl text-on-background tracking-tighter leading-[0.9] mb-8">
            Level Up <br/> <span className="text-primary">Port Harcourt</span>
          </h1>
          <p className="text-on-surface-variant text-xl max-w-xl mb-12 leading-relaxed">
            Join Port Harcourt's premier gathering of tech visionaries, creators, and innovators. A day dedicated to pushing the boundaries of what's possible in the digital landscape.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="gradient-bg text-on-primary px-10 py-5 rounded-full font-bold text-lg ambient-shadow transition-transform hover:-translate-y-1">Register Now</button>
            <button className="bg-transparent border border-outline-variant/30 text-on-surface px-10 py-5 rounded-full font-bold text-lg hover:bg-surface-container transition-colors">View Agenda</button>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="absolute -top-12 -right-12 w-64 h-64 gradient-bg rounded-full blur-3xl opacity-20"></div>
          <div className="rounded-3xl overflow-hidden ambient-shadow rotate-3 transform translate-y-8">
            <img 
              className="w-full h-[500px] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8Yk97zOcB7Qei9HqqFE73VRdTjX01ymF4E1tSblpYQo2f9EJ3CaWIlWqI85-aAIAVVhHt2PTx0ZCd3jfhCAfLo_ZkWYxCZRY2anpWxrgfnJCLa8JPgmFV5akHQDfDdoj2XnwQ8ZcXwvAAjeOXqU5pJ83eYGHyArBvwWzKijbY1UtpN4kk4y71qusd_j9PTXFYBKTgYRJy0SOYFLU2KiYeOksgRuiI95RWnRCnKF7TRprlYuW3L5XLrRhZvNQ8nGLJxDKD4hiITXpw"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-surface-container-lowest p-6 rounded-2xl shadow-xl border border-outline-variant/10 z-20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container">
                <Users size={24} />
              </div>
              <div>
                <p className="font-bold text-2xl">500+</p>
                <p className="text-sm text-on-surface-variant">Attendees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-surface-container-low py-32 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <Quote className="text-primary mx-auto mb-8" size={48} fill="currentColor" />
        <h2 className="font-headline font-bold text-4xl md:text-5xl text-on-background leading-tight italic">
          "ATC Africa is a <span className="text-primary">digital sanctuary</span> where innovation meets execution, fostering a community that builds the future of the continent's tech ecosystem."
        </h2>
        <div className="mt-12 w-24 h-1 bg-primary-container mx-auto rounded-full"></div>
      </div>
    </section>

    <section className="py-32 px-8 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="font-headline font-extrabold text-5xl tracking-tight mb-4">Event Highlights</h2>
        <p className="text-on-surface-variant text-lg">Four pillars of high-impact learning and networking.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-3xl ambient-shadow flex flex-col justify-between group hover:-translate-y-2 transition-transform">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
              <Megaphone className="text-primary" size={32} />
            </div>
            <h3 className="font-headline font-bold text-3xl mb-4">Visionary Keynote</h3>
            <p className="text-on-surface-variant text-lg">Deep dive into the 2025 tech roadmap with industry leaders redefining the African narrative.</p>
          </div>
          <div className="mt-12 flex items-center gap-2 text-primary font-bold">
            Learn More <ArrowRight size={20} />
          </div>
        </div>
        <div className="bg-primary p-10 rounded-3xl flex flex-col justify-between text-on-primary group hover:-translate-y-2 transition-transform">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
            <Users className="text-white" size={32} />
          </div>
          <div>
            <h3 className="font-headline font-bold text-2xl mb-4">Expert Panels</h3>
            <p className="text-on-primary/80">Real talk on scaling startups in the Niger Delta.</p>
          </div>
        </div>
        <div className="bg-surface-container-highest p-10 rounded-3xl flex flex-col justify-between group hover:-translate-y-2 transition-transform">
          <div className="w-16 h-16 rounded-2xl bg-on-surface/5 flex items-center justify-center mb-8">
            <Brain className="text-on-surface" size={32} />
          </div>
          <div>
            <h3 className="font-headline font-bold text-2xl mb-4">Breakout</h3>
            <p className="text-on-surface-variant">Intimate technical deep-dives and workshops.</p>
          </div>
        </div>
        <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant/10 rounded-3xl p-1 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 flex flex-col justify-center">
              <div className="w-16 h-16 rounded-2xl bg-tertiary/10 flex items-center justify-center mb-8">
                <Network className="text-tertiary" size={32} />
              </div>
              <h3 className="font-headline font-bold text-3xl mb-4">Elite Networking</h3>
              <p className="text-on-surface-variant text-lg">Curated sessions designed to connect founders with investors and talent with opportunity.</p>
            </div>
            <div className="h-64 lg:h-auto">
              <img 
                className="w-full h-full object-cover rounded-2xl lg:rounded-l-none" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZOEdsOaZ6JGAdMcQZWMnm1H2lR0utnM-o5s8uaBAGlnN7kKOjFKlU6OPpe8WlsgrIYQ2JV5ukpl5Q1N_CAwZjlgF8ZawVohibFH5P3Fs42RcoUsOhFt9SsvgA6oGZyiYCI53FQ4aks4V-7j4K1kLaVq8o1JW7zCAElfUTvGhGLwPAM_AAg5Mi8OHOpDerAWF48rD7vAd-7obZjXoXN_u9AZ-TiSoonVSOtTd2d6VAXc9sFARNzG6f1mDh99EplZ9DRnisqkr_bAsC"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-24 px-8 max-w-7xl mx-auto border-t border-outline-variant/10">
      <p className="text-center text-on-surface-variant font-semibold tracking-widest uppercase mb-12 text-sm">Proudly Supported By</p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
        <span className="font-headline font-extrabold text-2xl text-on-surface">GDG Port Harcourt</span>
        <span className="font-headline font-extrabold text-2xl text-on-surface">Friends of Figma PH</span>
        <span className="font-headline font-extrabold text-2xl text-on-surface">Pyale WorkHub</span>
      </div>
    </section>
  </motion.div>
);

const AboutPage = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-32 pb-20"
  >
    <section className="max-w-7xl mx-auto px-8 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs">
            <span className="w-10 h-[2px] bg-primary"></span>
            The Movement
          </div>
          <h1 className="text-7xl font-extrabold font-headline leading-[0.95] tracking-tighter text-on-surface">
            Shaping the <br/> <span className="text-primary">African Tech</span> <br/> Landscape.
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed max-w-xl">
            ATC Africa isn't just a series of meetups; it's a high-velocity innovation engine. We bridge the gap between untapped potential and global excellence, curating a space where the next generation of African tech leaders finds their voice, their network, and their stage.
          </p>
          <div className="pt-4 flex gap-4">
            <div className="w-1 h-16 bg-primary-container rounded-full"></div>
            <p className="italic text-on-secondary-container max-w-sm">
              "Our mission is to turn Port Harcourt into a beacon of digital sovereignty for the entire continent."
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="rounded-xl overflow-hidden shadow-2xl relative z-10 aspect-[4/5] bg-surface-container">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsAChh44oL8R9LWEbUc34Z_UYFsFWUQ7_0yxoJeQ7Ye-Jy866Iz2aiIqIkQiWstRUuUBywk46MUeA9EKIEqYYQCQm8ss42eb1N5fTM3-oKCLJEqt2oQICS0qN68IDZjJTjtaP8VZpFMt9okivFD9guczdVJK9Znar_6pNQDoXGojG8ZNQjgNga2v1pUdFsW22PzFBsRQ-M0UDMKCKIOWyLKfVoed7ZiTCNzq_ZGxpiIVAE__gnE3dTmehsTCfuf0QjA4rHpDfn9MLE"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-8 rounded-xl shadow-2xl z-20 border border-outline-variant/10">
            <p className="text-primary font-headline text-4xl font-extrabold leading-none">2024</p>
            <p className="text-on-surface-variant font-headline text-sm font-semibold tracking-widest mt-1">THE VISION YEAR</p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-surface-container-low py-24 mb-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-headline font-extrabold tracking-tight">Ecosystem Impact</h2>
          <p className="text-on-surface-variant mt-2">Numbers that define our collective growth.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-xl ambient-shadow group hover:bg-primary transition-colors duration-500">
            <p className="text-primary group-hover:text-on-primary font-headline text-7xl font-extrabold tracking-tighter">5K+</p>
            <p className="text-on-surface font-bold group-hover:text-on-primary text-xl mt-4">Developers Empowered</p>
            <p className="text-on-surface-variant group-hover:text-on-primary/80 mt-2">Connecting talent from Port Harcourt to the global stage.</p>
          </div>
          <div className="bg-surface-container-lowest p-10 rounded-xl ambient-shadow flex flex-col justify-between">
            <Rocket className="text-primary mb-8" size={40} />
            <div>
              <p className="text-on-surface font-headline text-5xl font-extrabold tracking-tighter">120+</p>
              <p className="text-on-surface-variant font-semibold mt-2 uppercase text-xs tracking-widest">Startups Supported</p>
            </div>
          </div>
          <div className="bg-primary p-10 rounded-xl ambient-shadow flex flex-col justify-between text-on-primary">
            <Handshake className="mb-8" size={40} />
            <div>
              <p className="font-headline text-5xl font-extrabold tracking-tighter">45+</p>
              <p className="text-on-primary/80 font-semibold mt-2 uppercase text-xs tracking-widest">Global Partners</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-8 mb-32">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-headline font-extrabold tracking-tight mb-4">Choose Your Track</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Whether you're looking to scale your brand, give back, or grow with us—there's a seat at the table.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            title: "Become a Sponsor",
            desc: "Align your brand with Africa's fastest-growing tech hub. Gain exclusive access to top-tier talent and innovation leaders.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUdUwoZX0MUd4L3fSmt1Mj-SJwhnjO22Ct-qm9GiDubEg8AZd39Nk2y-sttiFxtRvOgNm0vdWVTHVjSdsh6xilXAfYLOQ1PCdeJZ_oPTxsM94Se-nK_QqUarw4bPrNVDVQwq7dowzecAce3J8IIoX5TnfQm4cHMvAm7omTxnHqdjSLvniNkvF5bEZ_bQve8ZT72qIoCbnkDdmW93jQeMW7qDxDp04A5hcBvsXu2SBJDvgM13UFf_3QwS6N_raw6Y_e04tdhBMnB6iV",
            btn: "Download Pitch Deck"
          },
          {
            title: "Become a Volunteer",
            desc: "Join the engine room. Shape the experience, build your network, and gain behind-the-scenes access to the meetup.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuALuC17M6PIWjmSZ5zdPeOk3kFArtDIUMwWiSs9D3aW44eQpGWQJJxEMIV0LaoWT-3ekT4gWf2kkaMVXEqTEYCNCOxw67i7pyUj97ShYV8TpN0mt3uaTwFSBpiCkHuwKj0upAJ4QrhK_Oga7kUK3-cgSSEebipag8kLtOXvpLKQnBEBrAWIve2DY3x5ZMs9--DJsxhrI7l8Lhp1jBv5X0vfsljigrSmcJ68w3ZfyhR55w8INlGUBcax6nnNcyPTJ-LW6z6JIehvCX_Z",
            btn: "Apply to Volunteer",
            featured: true
          },
          {
            title: "Community Partner",
            desc: "For tech hubs, NGOs, and student groups looking to collaborate on high-impact initiatives across the continent.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm3aetJFI6-LFL3s1V5WBnnV3lZXCotZRVoJ15UZx6fnOF0mov4TH-wxkKGCwMFOMv7x0meFVlA7CBZyVj3w4X9k5E-muOKRUqgyY_bdpQouf3Ig0_-NQh5cmT6zO_5aGnH2coiyTdsYMfEitG6tdkXTyXg3vZlXqBUqZz-gtcQJ8ZVWH_cPXLK6mBuGFRaAo0o6IUiKChNR_DQ6GKM7nFDUp5GrwPouTsgsvj7iPpzrYKqaasTnn3qfqWsFsPmbTSadsw2Y1o-NyB",
            btn: "Let's Collaborate"
          }
        ].map((track, idx) => (
          <div key={idx} className={`flex flex-col h-full bg-surface-container-lowest rounded-xl overflow-hidden ambient-shadow group ${track.featured ? 'border-t-4 border-primary' : ''}`}>
            <div className="h-48 overflow-hidden">
              <img 
                src={track.img} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <h3 className="text-2xl font-headline font-bold mb-4">{track.title}</h3>
              <p className="text-on-surface-variant mb-8 flex-grow">{track.desc}</p>
              <button className={`w-full py-4 rounded-full font-bold transition-all duration-300 ${track.featured ? 'bg-primary text-on-primary shadow-lg' : 'border-2 border-primary text-primary hover:bg-primary hover:text-on-primary'}`}>
                {track.btn}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const TicketsPage = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="pt-20"
  >
    <section className="relative min-h-[614px] flex items-center overflow-hidden bg-surface">
      <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            <span>Tickets Now Available</span>
          </div>
          <h1 className="font-headline font-extrabold text-6xl md:text-8xl text-on-surface tracking-tighter leading-[0.9] text-left">
            Grab Your <span className="text-primary italic">Ticket</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-md leading-relaxed">
            Join the most influential tech gathering in Port Harcourt. Secure your spot to shape the future of African innovation.
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 rounded-xl blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
          <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsp7-hfbzD2ZPy0FECrtwA4AxHUqKKmedsBJSRWkScaivDmighQm-qF6B1cNsawLJdlL0iMBLUfxwIRnr0NJNGypRWF24lRd6W-aHt-01rraPuUGPMf8toD3K95f2OfQO9orUfwtcgBfUmhAfFgr0uaosC9amBxjGRkuhZi64wQsmS4Uhp2mPGpQLLlJbRcfLXwp_m64H96NG62ptqmailFIbgxsLoIHrWrl7ZgFePSelYN9FEhJqZh8IG7JrGoMdfj8dAEyBw6krU"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-xl ambient-shadow border border-outline-variant/10 max-w-[240px]">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-on-primary">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs text-on-surface-variant font-semibold">EVENT DATE</p>
                <p className="font-headline font-bold text-on-surface">July 12, 2025</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-on-surface-variant font-semibold">LOCATION</p>
                <p className="font-headline font-bold text-on-surface">Port Harcourt, NG</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -skew-x-12 translate-x-1/2"></div>
    </section>

    <section className="py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-20 text-left border-l-4 border-primary pl-8">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-4">Choose Your Experience</h2>
          <p className="text-on-surface-variant font-body">Tailored access for enthusiasts and professionals alike.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          <div className="group bg-surface-container-low rounded-xl p-10 flex flex-col transition-all duration-300 hover:bg-surface-container-high border border-transparent">
            <div className="mb-8">
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Basic Ticket</h3>
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-extrabold text-on-surface">Free</span>
              </div>
            </div>
            <div className="space-y-6 flex-grow">
              <p className="text-sm font-semibold uppercase tracking-widest text-on-surface-variant">What's Included</p>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 text-on-surface">
                  <CheckCircle2 className="text-primary" size={20} />
                  <span>Standard Breakout Sessions</span>
                </li>
                <li className="flex items-center space-x-3 text-on-surface">
                  <CheckCircle2 className="text-primary" size={20} />
                  <span>Networking Area Access</span>
                </li>
                <li className="flex items-center space-x-3 text-outline-variant opacity-50">
                  <XCircle size={20} />
                  <span className="line-through">Official Participation Certificates</span>
                </li>
                <li className="flex items-center space-x-3 text-outline-variant opacity-50">
                  <XCircle size={20} />
                  <span className="line-through">Conference Swags & Kits</span>
                </li>
              </ul>
            </div>
            <button className="mt-12 w-full py-4 rounded-full border border-outline-variant/30 text-on-surface-variant font-bold uppercase tracking-widest text-xs cursor-not-allowed" disabled>
              Coming Soon
            </button>
          </div>
          <div className="relative group bg-surface-container-lowest rounded-xl p-10 flex flex-col ambient-shadow transform lg:-translate-y-8 border border-primary/10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-tertiary text-on-primary text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
              Most Popular
            </div>
            <div className="mb-8">
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Premium Ticket</h3>
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-extrabold text-primary">₦5,000</span>
              </div>
            </div>
            <div className="space-y-6 flex-grow">
              <p className="text-sm font-semibold uppercase tracking-widest text-on-surface-variant">Elite Perks</p>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 text-on-surface">
                  <div className="w-1 h-8 bg-primary-container rounded-full"></div>
                  <span className="font-semibold">Priority Breakout Access</span>
                </li>
                <li className="flex items-center space-x-3 text-on-surface">
                  <CheckCircle className="text-primary" size={20} />
                  <span>Official Participation Certificates</span>
                </li>
                <li className="flex items-center space-x-3 text-on-surface">
                  <Globe className="text-primary" size={20} />
                  <span>Exclusive Conference Swags</span>
                </li>
                <li className="flex items-center space-x-3 text-on-surface">
                  <Mail className="text-primary" size={20} />
                  <span>Lunch & Refreshments</span>
                </li>
              </ul>
            </div>
            <button className="mt-12 w-full py-4 rounded-full gradient-bg text-on-primary font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform uppercase tracking-widest text-sm">
              Register Now
            </button>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('archive');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'archive' && (
            <div key="archive">
              <ArchivePage onCtaClick={() => setCurrentPage('event')} />
            </div>
          )}
          {currentPage === 'event' && (
            <div key="event">
              <EventPage />
            </div>
          )}
          {currentPage === 'about' && (
            <div key="about">
              <AboutPage />
            </div>
          )}
          {currentPage === 'tickets' && (
            <div key="tickets">
              <TicketsPage />
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
