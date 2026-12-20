import Image from 'next/image';

import OmCoverPicture from '/public/images/om-dubai.jpg';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import Typography from '@/components/general/typography';
import Card from '@/components/layout/card';
import { HIGHLIGHTS, PROFILE } from '@/lib/data';

const AboutMeSection = () => {
  return (
    <Container className="bg-gray-50 dark:bg-gray" id="about">
      <SectionHeading label="About me" title="Curious about me? Here you have it" />

      <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start">
        <Image
          src={OmCoverPicture}
          unoptimized
          alt="Om by the waterfront in Dubai at night"
          className="h-[420px] w-full max-w-sm rounded-3xl object-cover shadow-xl lg:h-[520px]"
        />

        <div className="flex flex-1 flex-col gap-5">
          <Typography variant="body1">
            I&apos;m a {PROFILE.role} from Pune with {PROFILE.experience} of
            experience. Today I&apos;m a {PROFILE.currentTitle} at{' '}
            {PROFILE.currentCompany}, working on DIAL / DocIQ: a platform that
            ingests, classifies and extracts data from financial documents using
            machine learning, vector search and LLMs, with people reviewing the
            uncertain cases.
          </Typography>
          <Typography variant="body1">
            Before that I built AI-enabled lending workflows at Biz2X. I started
            at Persistent Systems as an intern and grew into a Senior Software
            Engineer, working on Cisco U, Cisco&apos;s E-Service Training
            platform and more, including their move to AWS serverless.
          </Typography>
          <Typography variant="body1">
            I like systems that are reliable, cost-aware and simple to operate.
            Outside work I build products such as InfraAI and Dreamora, write
            about cloud and AI on my blog, and keep learning: my latest
            certification is AWS Machine Learning Engineer - Associate.
          </Typography>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <Card key={item.title} className="flex flex-col gap-2 p-5">
                <item.icon className="h-6 w-6 text-indigo-500" />
                <Typography component="h3" className="font-semibold text-gray-900">
                  {item.title}
                </Typography>
                <Typography variant="body3">{item.text}</Typography>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AboutMeSection;
