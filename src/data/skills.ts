import { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Ant Design',
      'Shadcn UI',
    ],
  },
  {
    title: 'State Management',
    skills: ['Context API', 'Redux Toolkit', 'Recoil'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'npm', 'pnpm'],
  },
  {
    title: 'Performance',
    skills: [
      'Lazy Loading',
      'Code Splitting',
      'Responsive UI',
      'Optimization',
      'Reusable Components',
    ],
  },
];