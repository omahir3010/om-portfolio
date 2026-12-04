import { Award } from 'lucide-react';

import { CERTIFICATIONS, TRAINING } from '@/lib/data';
import Card from '@/components/layout/card';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import Typography from '@/components/general/typography';

const CertificationsSection = () => {
  return (
    <Container id="certifications" className="bg-gray-50 dark:bg-gray">
      <SectionHeading
        label="Certifications"
        title={`${CERTIFICATIONS.length} cloud certifications`}
        description="Across AWS, HashiCorp and Microsoft."
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <Card key={cert.name} className="flex gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
              <Award className="h-6 w-6 text-indigo-500" />
            </div>
            <div className="flex flex-col gap-1">
              <Typography component="h3" className="font-semibold text-gray-900">
                {cert.name}
              </Typography>
              <Typography variant="body3">{cert.issuer}</Typography>
              <Typography variant="body3">{cert.description}</Typography>
              <span className="text-sm font-medium text-indigo-600 dark:text-indigo-300">
                {cert.date}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <Typography className="font-semibold text-gray-900">Additional training</Typography>
        {TRAINING.map((item) => (
          <Typography key={item} variant="body3">
            {item}
          </Typography>
        ))}
      </div>
    </Container>
  );
};

export default CertificationsSection;
