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
    'Java',
    'Spring Boot',
    'Angular',
    'MySQL',
    'Docker',
    'REST APIs','PWA',
  ];
}