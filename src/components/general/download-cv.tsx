'use client';

import Button from '@/components/general/button';
import { PROFILE } from '@/lib/data';

const DownloadCV = () => {
  return (
    <Button onClick={() => window?.open(PROFILE.resume, '_blank')}>
      Download CV
    </Button>
  );
};

export default DownloadCV;
