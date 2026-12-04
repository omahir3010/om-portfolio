import Image, { ImageProps, StaticImageData } from 'next/image';

import { mergeClasses } from '@/lib/utils';

type ImageWrapperProps = ImageProps & {
  srcForDarkMode?: string | StaticImageData;
};

// The theme is applied with CSS so the correct image shows on the first paint.
const ImageWrapper = ({
  srcForDarkMode,
  src,
  alt,
  className,
  ...props
}: ImageWrapperProps) => {
  if (!srcForDarkMode) {
    return <Image src={src} alt={alt} className={className} {...props} />;
  }

  return (
    <>
      <Image
        src={src}
        alt={alt}
        className={mergeClasses(className, 'dark:hidden')}
        {...props}
      />
      <Image
        src={srcForDarkMode}
        alt={alt}
        className={mergeClasses(className, 'hidden dark:block')}
        {...props}
      />
    </>
  );
};

export default ImageWrapper;
