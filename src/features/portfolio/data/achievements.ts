import type { Achievement } from '../types';

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'aws_cert',
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023-08-15',
    description: 'Validated expertise in designing distributed systems on AWS.',
    type: 'certificate',
    credentialUrl: '#'
  },
  {
    id: 'hackathon_win',
    title: '1st Place - Global AI Hackathon',
    issuer: 'TechCorp',
    date: '2024-02-10',
    description: 'Built an AI-powered accessibility tool for visually impaired users in 48 hours.',
    type: 'award'
  }
];
