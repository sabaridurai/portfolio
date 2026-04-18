import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';



export interface ExperienceStep {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  highlights: string[];
}




@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss'],
})
export class Experience { 
    
    experiences: ExperienceStep[] = [
     {
      role: 'Intern Full Stack',
      company: 'Navil Software Solutions',
      location: 'Thanjavur, India',
      duration: '2022',
      description: 'Working on complete end-to-end applications.',
      highlights: [
        'Handled frontend and backend development',
        'Query optimization and performance tuning'
      ]
    },{
      role: 'Android Developer',
      company: 'Papl corp',
      location: 'Chennai, India',
      duration: '2023',
      description: 'Started my career building mobile applications.',
      highlights: [
        'Developed real-time Android applications',
        'Worked with REST APIs and Firebase',
        'Handled UI/UX improvements'
      ]
    },
    {
      role: 'Software Engineer - R&D (Fullstack)',
      company: 'Papl Corp',
      location: 'Chennai, India',
      duration: '2023-2025',
      description: 'Built modern web UI using Angular and Spring Boot.',
      highlights: [
        'Created reusable components',
        'Built responsive UI',
        'Implemented animations'
      ]
    },
    {
  role: 'Career Break',
  company: '',
  location: '',
  duration: '2025',
  description: 'Focused on upskilling and personal growth.',
  highlights: [
    'Learned advanced system design concepts',
    'Improved problem-solving (DSA)',
    'Worked on personal full-stack projects',
    'Enhanced communication and technical skills'
  ]
}

   
  ];

  get experiencesAsc() {
    return [...this.experiences].reverse();
  }
}