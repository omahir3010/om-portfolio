import Image from 'next/image';
import { MapPin } from 'lucide-react';

import OmHeadShot from '/public/images/logos/om-front-pic-1.png';
import SocialIcons from '@/components/data-display/social-icons';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
const HeroSection = () => {

  return (
    <Container id="hero">
      <div className="flex flex-col gap-12 md:flex-row">
        {/* Image */}
        <div className="flex items-center justify-center md:order-last md:flex-grow md:justify-end">
          <div className="relative h-[300px] w-[280px] md:h-[360px] md:w-[320px]">

            <Image
              unoptimized={true}
              src={OmHeadShot}
              alt="Headshot of Om"
              className="absolute z-10 h-[280px] w-[240px] border-8 border-gray max-md:left-5 md:left-0 md:top-0 md:h-[320px] md:w-[280px]"
              style={{ objectFit: 'cover' }}
            ></Image>
            <div className="absolute h-[280px] w-[280px] border-8 border-transparent bg-gray-200 max-md:top-5 md:bottom-0 md:right-0 md:h-[320px] md:w-[280px]"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex max-w-3xl flex-grow flex-col justify-center gap-8 md:order-first md:items-start md:justify-center 2xl:gap-12">
          <div className="flex flex-col gap-2">
            <Typography variant="h1">
              Hi, I&apos;m Om{' '}
              <span className="inline-block animate-waving-hand">👋</span>
            </Typography>
            <Typography>
              AI Cloud Full-Stack Engineer with <span className="font-semibold">3.6+ years of experience</span> building secure, scalable applications at the intersection of full-stack development and cloud infrastructure.
              Proven expertise in <span className="font-semibold">AWS, Terraform, Serverless architecture, CI/CD automation, DevOps, AI and Development. </span> 
              Successfully delivered cloud-native solutions across enterprise platforms at <span className="font-semibold">Cisco and Biz2X</span>.
              Recognized for deploying AI-driven services, leading cloud migrations, and creating impactful digital learning tools.
              Active contributor through personal cloud projects and technical blogging at <span className="font-semibold">blog.omahir.com</span>.
            </Typography>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="https://blog.omahir.com" target="_blank" rel="noopener noreferrer">
              <div className="flex items-center rounded-full bg-gray-200 px-4 py-1.5 text-sm font-medium transition-all duration-300 hover:bg-gray-300 hover:shadow-md hover:scale-105 hover:text-gray-800 active:scale-95">
                <span>Visit My Blogs</span>
              </div>
            </a>
          </div>
      
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <MapPin className="stroke-gray-600" />
              <Typography>Pune, India</Typography>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
                </span>
              </div>
              <Typography>Available</Typography>
            </div>
          </div>
          <SocialIcons />
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
