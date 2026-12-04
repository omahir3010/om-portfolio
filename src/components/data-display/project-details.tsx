import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { ProjectDetails as ProjectDetailsProps } from '@/lib/types';
import Typography from '@/components/general/typography';
import Chip from '@/components/data-display/chip';
import Card from '@/components/layout/card';

const ProjectDetails = ({
  name,
  kind,
  description,
  technologies,
  url,
  previewImage,
}: ProjectDetailsProps) => {
  return (
    <Card className="group flex flex-col overflow-hidden hover:-translate-y-1">
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name}`}>
        <div className="aspect-[2/1] w-full overflow-hidden border-b border-gray-200">
          {previewImage ? (
            <Image
              unoptimized
              src={previewImage}
              alt={`${name} preview`}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-600 to-cyan-500 transition duration-500 group-hover:scale-105">
              <span className="text-3xl font-bold text-white">{name}</span>
            </div>
          )}
        </div>
      </a>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
          {kind}
        </span>
        <Typography variant="subtitle" component="h3" className="font-semibold text-gray-900">
          {name}
        </Typography>
        <Typography>{description}</Typography>
        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <Chip key={technology} label={technology} />
          ))}
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center gap-1 self-start font-medium text-indigo-600 hover:underline dark:text-indigo-300"
        >
          Visit <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Card>
  );
};

export default ProjectDetails;
