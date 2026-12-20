import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react';

import OmHeadShot from '/public/images/logos/om-front-pic-1.png';
import SocialIcons from '@/components/data-display/social-icons';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import { FOCUS_AREAS, PROFILE } from '@/lib/data';

const HeroSection = () => {
  return (
    <Container id="hero" className="hero-grid relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between">
        <div className="flex max-w-2xl flex-col items-start gap-6 lg:order-first">
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray px-4 py-1.5 text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.currentTitle} at {PROFILE.currentCompany}
          </div>

          <Typography variant="h1">
            Hi, I&apos;m Om{' '}
            <span className="inline-block animate-waving-hand">👋</span>
            <span className="mt-2 block bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
              {PROFILE.role}
            </span>
          </Typography>

          <Typography variant="body1">
            I build cloud-native enterprise platforms, AI-powered document
            workflows and event-driven services on AWS, with Amazon Bedrock,
            SageMaker, RAG, Terraform, Python and Node.js.
          </Typography>

          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-500"
            >
              View my work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resume}
              download
              className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray px-5 py-3 font-medium text-gray-900 transition hover:border-indigo-500"
            >
              <Download className="h-4 w-4" /> Download resume
            </a>
            <a
              href="https://blog.omahir.com"
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray px-5 py-3 font-medium text-gray-900 transition hover:border-indigo-500"
            >
              Read my blog <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <SocialIcons />
            <span className="flex items-center gap-1.5 text-sm">
              <MapPin className="h-4 w-4" /> {PROFILE.location}
            </span>
          </div>
        </div>

        <div className="relative shrink-0">
          <div className="absolute -inset-3 rotate-3 rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-500 opacity-60" />
          <Image
            unoptimized
            priority
            src={OmHeadShot}
            alt="Headshot of Om"
            className="relative h-[320px] w-[270px] rounded-3xl object-cover md:h-[420px] md:w-[350px]"
          />
        </div>
      </div>

      <div className="relative flex flex-col gap-4">
        <p className="text-center text-xs font-semibold uppercase tracking-widest">
          What I have worked on
        </p>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_AREAS.map((area) => (
            <li
              key={area.title}
              className="flex flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-gray/70 p-5 text-center backdrop-blur"
            >
              <area.icon className="h-6 w-6 text-indigo-500" />
              <span className="font-semibold text-gray-900">{area.title}</span>
              <span className="text-sm">{area.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
};

export default HeroSection;
