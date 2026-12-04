import { SOCIAL_LINKS } from '@/lib/data';

const SocialIcons = () => {
  return (
    <div className="flex gap-2">
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-500"
        >
          <social.icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
