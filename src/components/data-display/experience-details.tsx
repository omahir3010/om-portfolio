import { ChevronDown } from 'lucide-react';

import Typography from '@/components/general/typography';
import ImageWrapper from '@/components/data-display/image-wrapper';
import Chip from '@/components/data-display/chip';
import Card from '@/components/layout/card';
import { ExperienceDetails as ExperienceDetailsProps } from '@/lib/types';

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short' }).format(
    date
  );

const ExperienceDetails = ({
  company,
  logo,
  darkModeLogo,
  logoIsMark,
  position,
  positionHistory,
  currentlyWorkHere,
  startDate,
  endDate,
  projects,
}: ExperienceDetailsProps) => {
  return (
    <li className="relative pl-6 md:pl-10">
      <span className="absolute -left-[7px] top-8 h-3.5 w-3.5 rounded-full border-2 border-indigo-500 bg-gray" />
      <Card className="flex flex-col gap-5 p-5 md:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div className="flex flex-col gap-3">
            <div className="flex h-10 items-center gap-3">
              <ImageWrapper
                src={logo}
                srcForDarkMode={darkModeLogo}
                alt={`${company} logo`}
                unoptimized
                className={logoIsMark ? 'h-9 w-9' : 'h-auto max-h-10 w-[120px] object-contain object-left'}
              />
              {logoIsMark ? (
                <span className="text-xl font-bold text-gray-900">{company}</span>
              ) : null}
            </div>
            <Typography variant="subtitle" component="h3" className="font-semibold text-gray-900">
              {position}
            </Typography>
            {logoIsMark ? null : (
              <Typography className="font-medium">{company}</Typography>
            )}
            {positionHistory ? (
              <Typography variant="body3">{positionHistory}</Typography>
            ) : null}
          </div>
          <span className="self-start whitespace-nowrap rounded-full bg-indigo-500/10 px-4 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-300">
            {formatDate(startDate)} -{' '}
            {currentlyWorkHere || !endDate ? 'Present' : formatDate(endDate)}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {projects.map((project, index) => (
            <details
              key={project.name}
              open={index === 0}
              className="group rounded-xl border border-gray-200 p-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                {project.name}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-col gap-4 pt-3">
                <Typography>{project.summary}</Typography>
                <ul className="flex list-outside list-disc flex-col gap-2 pl-5 marker:text-indigo-500">
                  {project.description.map((item) => (
                    <Typography component="li" key={item}>
                      {item}
                    </Typography>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <Chip key={technology} label={technology} />
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </Card>
    </li>
  );
};

export default ExperienceDetails;
