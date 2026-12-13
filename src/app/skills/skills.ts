import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss'],
})
export class Skills {
  readonly skillGroups = [
    {
      title: 'Backend Engineering',
      eyebrow: '01',
      icon: 'BR',
      accent: 'cyan',
      skills: ['Java', 'Spring Boot', 'Spring MVC', 'REST APIs', 'Microservices', 'JWT', 'RBAC']
    },
    {
      title: 'Frontend Engineering',
      eyebrow: '02',
      icon: 'FE',
      accent: 'blue',
      skills: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Angular Material', 'Reactive Forms']
    },
    {
      title: 'Data & Storage',
      eyebrow: '03',
      icon: 'DB',
      accent: 'violet',
      skills: ['MySQL', 'PostgreSQL', 'Firebase Realtime DB', 'Amazon S3']
    },
    {
      title: 'Cloud & DevOps',
      eyebrow: '04',
      icon: 'CD',
      accent: 'emerald',
      skills: ['Docker', 'GitHub', 'Linux', 'Maven', 'Postman']
    },
    {
      title: 'Engineering Fundamentals',
      eyebrow: '05',
      icon: 'EF',
      accent: 'amber',
      skills: ['Data Structures & Algorithms', 'OOP', 'MVC Architecture', 'System Design', 'API Security']
    },
    {
      title: 'Applied AI',
      eyebrow: '06',
      icon: 'AI',
      accent: 'rose',
      skills: ['RAG', 'MCP', 'Programming in C']
    }
  ];
}