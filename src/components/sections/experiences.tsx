import { EXPERIENCES } from '@/lib/data';
import ExperienceDetails from '@/components/data-display/experience-details';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';

const ExperienceSection = () => {
  return (
    <Container className="bg-gray-50 dark:bg-gray" id="experience">
      <SectionHeading
        label="Experience"
        title="Where I have worked"
        description="Open a project to see what I did on it."
      />

      <ol className="mx-auto flex w-full max-w-5xl flex-col gap-8 border-l border-gray-200">
        {EXPERIENCES.map((experience) => (
          <ExperienceDetails {...experience} key={experience.company} />
        ))}
      </ol>
    </Container>
  );
};

export default ExperienceSection;
