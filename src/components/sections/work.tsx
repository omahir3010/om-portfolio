import { PROJECTS } from '@/lib/data';
import ProjectDetails from '@/components/data-display/project-details';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';

const WorkSection = () => {
  return (
    <Container id="work">
      <SectionHeading
        label="Projects"
        title="Things I have built"
        description="My own products and writing, plus public platforms I worked on."
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectDetails key={project.name} {...project} />
        ))}
      </div>
    </Container>
  );
};

export default WorkSection;
