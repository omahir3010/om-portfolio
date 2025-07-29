import { Award, Calendar, ExternalLink } from 'lucide-react';

import { CERTIFICATIONS } from '@/lib/data';
import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';

const CertificationsSection = () => {
  return (
    <Container id="certifications">
      <div className="flex flex-col items-center gap-4">
        <div className="self-center">
          <Tag label="Certifications" />
        </div>
        <Typography variant="subtitle" className="max-w-xl text-center">
          Professional certifications that validate my expertise in cloud technologies and DevOps practices.
        </Typography>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 rounded-xl border border-gray-200 p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/20">
                <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <Typography variant="subtitle" className="font-semibold">
                  {cert.name}
                </Typography>
                <Typography className="text-gray-600 dark:text-gray-400">
                  {cert.issuer}
                </Typography>
              </div>
            </div>
            
            <Typography className="text-gray-700 dark:text-gray-500">
              {cert.description}
            </Typography>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="h-4 w-4" />
                <span>{cert.date}</span>
              </div>
              <Typography className="text-sm text-green-600 dark:text-green-400 font-medium">
                {cert.credentialId}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default CertificationsSection;