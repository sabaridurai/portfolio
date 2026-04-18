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
  readonly tech = [
    'Java','Programming in C',
    'Spring Boot',
    'Angular',
    'Express.js',
    'MySQL',
    'Docker',
    'REST APIs',
  ];
}