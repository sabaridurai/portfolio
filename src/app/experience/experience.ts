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
  role: 'Full Stack Developer',
  company: 'Code Metric',
  location: 'Trichy',
  duration: '2025 - Present',
  description: 'Developed and maintained a Banking Loan Origination System (LOS) to streamline the loan application process, customer onboarding, document verification, and loan approval workflows.',
  highlights: [
    'Developed frontend modules using Angular for customer loan applications and loan processing workflows',
    'Built RESTful APIs using Java and Spring Boot to manage loan application business logic',
    'Implemented loan application lifecycle management, including application submission, validation, verification, and approval status tracking',
    'Integrated backend APIs with Angular frontend to enable seamless data exchange',
    'Designed and managed relational database operations using MySQL and Spring Data JPA / Hibernate',
    'Implemented validation, exception handling, and business rules for loan processing',
    'Participated in requirements analysis, development, testing, debugging, and application maintenance'
  ]
}

   
  ];

  get experiencesAsc() {
    return [...this.experiences].reverse();
  }
}