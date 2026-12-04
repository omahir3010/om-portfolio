import { mergeClasses } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = ({ className, children, ...props }: CardProps) => {
  return (
    <div
      className={mergeClasses(
        'rounded-2xl border border-gray-200/70 bg-gray shadow-sm transition duration-300 hover:border-indigo-500/50 hover:shadow-lg dark:bg-gray-50',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
