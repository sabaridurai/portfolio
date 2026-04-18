import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';



export interface Feat {
  title: string;
  description: string;
  icon: string;
  year: string;
}


@Component({
  selector: 'app-feats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feats.html',
  styleUrls: ['./feats.scss'],
})
export class Feats {
     feats: Feat[] = [
    {
      title: 'Advance Java',
      description: 'Certification of Advance Java from Infosystems',
      icon: '🚀',
      year: '2020'
    },
    {
      title: 'Android App Development',
      description: 'Certification in Android app development using Java and Firebase/ www.Learnmall.in',
      icon: '🧑‍💻',
      year: '2022'
    },
    {
      title: 'Python AI/ML Programming',
      description: 'Certification in Python AI/ML Programming/ from pantech solutions',
      icon: '⚙️',
      year: '2024'
    },
    {
      title: 'Java-Fullstack, Spring Boot',
      description: 'Udemy certification in Java-Fullstack, Java Spring Framework, Spring Boot, Spring AI - Gen AI', 
      icon: '📱',
      year: '2026'
    },

  ];

  // 🔥 DESCENDING ORDER (latest first)
  get featsDesc() {
    return [...this.feats].reverse();
  }
}