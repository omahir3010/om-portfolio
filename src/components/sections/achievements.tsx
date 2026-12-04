import { GraduationCap, Trophy } from 'lucide-react';

import { AWARDS, EDUCATION } from '@/lib/data';
import Card from '@/components/layout/card';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import Typography from '@/components/general/typography';

const AchievementsSection = () => {
  return (
    <Container id="achievements">
      <SectionHeading label="Recognition" title="Awards, community and education" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((award) => (
          <Card key={award.title} className="flex flex-col gap-3 p-6">
            <Trophy className="h-6 w-6 text-amber-500" />
            <Typography component="h3" className="font-semibold text-gray-900">
              {award.title}
            </Typography>
            <Typography variant="body3">{award.detail}</Typography>
            <Typography variant="body3" className="mt-auto font-medium">
              {award.date}
            </Typography>
          </Card>
        ))}
        <Card className="flex flex-col gap-3 p-6 sm:col-span-2 md:flex-row md:items-center md:gap-6 lg:col-span-4">
          <GraduationCap className="h-8 w-8 shrink-0 text-indigo-500" />
          <div>
            <Typography component="h3" className="font-semibold text-gray-900">
              {EDUCATION.degree}
            </Typography>
            <Typography>{EDUCATION.school}</Typography>
            <Typography variant="body3">{EDUCATION.detail}</Typography>
          </div>
        </Card>
      </div>
    </Container>
  );
};

export default AchievementsSection;
