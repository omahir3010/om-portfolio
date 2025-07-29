'use client';

import Button from '@/components/general/button';

const DownloadCV = () => {
  return (
    <Button onClick={() => window?.open('/Om_Ahir_Cloud_Engineer_3.6.pdf', '_blank')}>
      Download CV
    </Button>
  );
};

export default DownloadCV;
