import jobPortalThumb from '../assets/thumbnails/jobportal.svg';
import smsThumb from '../assets/thumbnails/sms.svg';
import beuVisionThumb from '../assets/thumbnails/beuvision.svg';
import portfolioThumb from '../assets/thumbnails/portfolio.svg';

export const featuredProjects = [
  {
    id: 'job-portal',
    title: 'JobPortal',
    category: 'Full-Stack Laravel Application',
    shortDescription:
      'A full-stack job portal application that connects students and companies with an administrative management system.',
    fullDescription:
      'Built on Laravel 12 with multi-role authentication and dedicated dashboards for students, companies, and administrators. Supports end-to-end hiring workflows including job postings, resume uploads, application tracking, and admin company approval.',
    thumbnail: jobPortalThumb,
    techStack: ['Laravel 12', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'Vite'],
    features: [
      'Student Authentication',
      'Company Authentication',
      'Admin Authentication',
      'Student Dashboard',
      'Company Dashboard',
      'Job Posting and Management',
      'Job Search and Application',
      'Resume Upload',
      'Application Status Tracking',
      'Admin Management',
      'Company Approval System',
    ],
    githubUrl: 'https://github.com/kushkumar7632-sys/job-portal',
    liveUrl: null,
    verificationNote: 'Repository verified from GitHub profile (kushkumar7632-sys/job-portal).',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Academic Management System',
    shortDescription:
      'A Laravel-based student management application designed to manage student information and academic records.',
    fullDescription:
      'A structured academic records platform built with Laravel and MySQL to centralize student profiles, course enrollments, attendance logs, and marks management with fast search and an administrative dashboard.',
    thumbnail: smsThumb,
    techStack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
    features: [
      'Student Management',
      'Course Management',
      'Attendance Management',
      'Marks Management',
      'Search Functionality',
      'Dashboard',
      'Database Integration',
    ],
    githubUrl: null,
    liveUrl: null,
    verificationNote: 'Public GitHub repository not yet linked on kushkumar7632-sys.',
  },
  {
    id: 'beu-vision',
    title: 'BEU Vision',
    category: 'Educational Resource Platform',
    shortDescription:
      'An educational platform designed to help engineering students access academic resources.',
    fullDescription:
      'An engineering student portal focused on organizing semester-wise and branch-wise study materials, question papers, notes, syllabus documents, and PDF resources in one accessible place.',
    thumbnail: beuVisionThumb,
    techStack: [],
    techStackNote: 'Tech stack pending repository verification',
    features: [
      'Semester-wise Study Materials',
      'Branch-wise Resources',
      'Question Papers',
      'Notes and Syllabus',
      'PDF Access',
      'Educational Content',
    ],
    githubUrl: null,
    liveUrl: null,
    verificationNote:
      'Repository and exact tech stack will be linked once the BEU Vision repository is published on GitHub.',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Developer Portfolio',
    shortDescription:
      'A responsive personal portfolio showcasing my development skills, projects, technical experience, and professional journey.',
    fullDescription:
      'Designed and engineered to present featured software projects, live GitHub repository integration, academic timeline, DSA practice, and direct contact pathways in a fast, accessible, responsive interface.',
    thumbnail: portfolioThumb,
    techStack: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Vite'],
    features: [
      'Dark & Light Theme Support',
      'Live GitHub REST API Integration',
      'Modular Data-Driven Architecture',
      'Accessible Project Details Modal',
      'Responsive Navigation & Scroll Reveal',
      'SEO & Open Graph Metadata',
    ],
    githubUrl: 'https://github.com/kushkumar7632-sys/portfolio',
    liveUrl: null,
    verificationNote: 'Repository linked to kushkumar7632-sys/portfolio.',
  },
];
