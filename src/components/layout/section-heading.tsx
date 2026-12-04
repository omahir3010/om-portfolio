import Typography from '@/components/general/typography';

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
};

const SectionHeading = ({ label, title, description }: SectionHeadingProps) => (
  <div className="flex flex-col items-center gap-3 text-center">
    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
      {label}
    </span>
    <Typography variant="h3" component="h2">
      {title}
    </Typography>
    {description ? (
      <Typography variant="body1" className="max-w-2xl">
        {description}
      </Typography>
    ) : null}
  </div>
);

export default SectionHeading;
