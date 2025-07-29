import { Trophy, Users, Code, Cloud } from 'lucide-react';

import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';

const achievements = [
  {
    icon: Cloud,
    title: '40% Cost Reduction',
    description: 'Achieved through serverless architecture migration at Cisco',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/20',
  },
  {
    icon: Code,
    title: 'AI-Driven Services',
    description: 'Deployed scalable AI solutions at Biz2X for financial services',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/20',
  },
  {
    icon: Users,
    title: 'Enterprise Platforms',
    description: 'Built solutions serving thousands across Cisco U and Biz2X',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/20',
  },
  {
    icon: Trophy,
    title: '4 Cloud Certifications',
    description: 'AWS Solutions Architect, Terraform Associate, Azure Certified',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/20',
  },
];

const AchievementsSection = () => {
  return (
    <Container className="bg-gray-50" id="achievements">
      <div className="flex flex-col items-center gap-4">
        <div className="self-center">
          <Tag label="Key Achievements" />
        </div>
        <Typography variant="subtitle" className="max-w-xl text-center">
          Measurable impact and professional milestones achieved throughout my career.
        </Typography>
      </div>


    </Container>
  );
};

export default AchievementsSection;