'use client';

import { useState } from 'react';

import { SKILLS } from '@/lib/data';
import Chip from '@/components/data-display/chip';
import Typography from '@/components/general/typography';
import Card from '@/components/layout/card';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import { mergeClasses } from '@/lib/utils';

const SkillsSection = () => {
  const [active, setActive] = useState(0);
  const group = SKILLS[active];

  return (
    <Container id="skills">
      <SectionHeading
        label="Skills"
        title="What I work with"
        description="Pick an area to see the tools I use there."
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div className="flex flex-wrap justify-center gap-2">
          {SKILLS.map((item, index) => (
            <button
              key={item.category}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={mergeClasses(
                'flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium transition hover:border-indigo-500',
                index === active &&
                  'border-indigo-600 bg-indigo-600 text-white hover:border-indigo-600'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.category}
            </button>
          ))}
        </div>

        <Card className="flex min-h-[240px] flex-col gap-6 p-6 md:p-8">
          <Typography variant="body1">{group.summary}</Typography>
          {group.sets.map((set) => (
            <div key={set.title} className="flex flex-col gap-2 md:flex-row md:gap-4">
              <Typography className="shrink-0 pt-1 text-sm font-semibold text-gray-900 md:w-36">
                {set.title}
              </Typography>
              <div className="flex flex-wrap gap-2">
                {set.skills.map((skill) => (
                  <Chip key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Container>
  );
};

export default SkillsSection;
