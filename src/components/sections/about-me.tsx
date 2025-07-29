import Image from 'next/image';

import OmCoverPicture from '/public/images/logos/om-back-pic.jpg';
import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';
import { EXTERNAL_LINKS } from '@/lib/data';

const AboutMeSection = () => {
  return (
    <Container className="bg-gray-50" id="about">
      <div className="self-center">
        <Tag label="About me" />
      </div>

      <div className="flex w-full flex-col justify-between gap-12 md:flex-row">
        {/* Image */}
        <div className="flex justify-center md:order-first md:justify-end">
          <div className="relative h-[380px] w-[320px] md:h-[460px] md:w-[380px] lg:h-[520px] lg:w-[440px]">
            <Image
              src={OmCoverPicture}
              unoptimized={true}
              alt="Fullpose of Om"
              className="absolute z-10 h-[360px] w-[280px] border-8 border-gray-50 max-md:left-5 md:right-0 md:top-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"
              style={{ objectFit: 'cover' }}
            ></Image>
            <div className="absolute h-[360px] w-[320px] border-8 border-transparent bg-gray-200 max-md:top-5 md:bottom-0 md:left-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex max-w-xl flex-col gap-6">
          <Typography variant="h3">
            Curious about me? Here you have it:
          </Typography>
          <Typography>
            I&apos;m a AI Cloud Full-Stack Engineer with 3.6+ years of experience building intelligent, cloud-native systems. My passion lies in creating autonomous agent architectures and leveraging AI to solve complex business problems through innovative cloud solutions.
          </Typography>
          <Typography>
          At Cisco and Biz2X, I&apos;ve pioneered the implementation of AI-powered services on AWS, developing intelligent systems that process and analyze data at scale. I specialize in designing serverless architectures that integrate machine learning models, creating responsive systems that adapt to user needs while maintaining enterprise-grade security and compliance.
          </Typography>
          <Typography>
          My recent work focuses on autonomous cloud agents that can self-heal infrastructure, optimize resource allocation, and provide predictive analytics. I&apos;m particularly excited about the intersection of Large Language Models with cloud infrastructure, where I&apos;ve developed systems that use natural language processing to simplify cloud operations and enhance developer productivity.
          </Typography>
          <Typography>Here are my professional certifications that validate my expertise:</Typography>
          <div className="flex flex-col gap-2 md:flex-row md:gap-6">
            <ul className="flex list-inside list-disc flex-col gap-2">
            <Typography component="li" className='font-semibold'>
              HashiCorp Certified: Terraform Associate
              </Typography>
              <Typography component="li" className='font-semibold'>AWS Certified Cloud Practitioner Certified
              </Typography>
              <Typography component="li" className='font-semibold'>
              AWS Certified AI Practitioner Certified
              </Typography>
              <Typography component="li" className='font-semibold'>
              AWS Certified Solutions Architect - Associate Certified
              </Typography>
             
              <Typography component="li" className='font-semibold'>
              AZ-900: Microsoft Azure Certified
              </Typography>
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AboutMeSection;
