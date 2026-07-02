import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Experience } from './experience/experience';
import { Feats } from './feats/feats';

import { CursorService } from './cursor';


declare const lucide: any;
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Navbar, Hero, About, Skills, Projects, Contact, Footer, Experience, Feats],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements AfterViewInit {
  activeView: 'main' | 'experience' | 'feats' = 'main';
 
  constructor(private cursorService: CursorService) {}

  ngOnInit(): void {
    // Service auto-initializes
    console.log('🚀 App initialized with gun scope cursor');
  }

  ngAfterViewInit(): void {
    // Additional initialization if needed
  }

  setView(view: 'main' | 'experience' | 'feats'): void {
    this.activeView = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleExperience(): void {
    this.activeView = this.activeView === 'experience' ? 'main' : 'experience';
  }

  toggleFeats(): void {
    this.activeView = this.activeView === 'feats' ? 'main' : 'feats';
  }

  ngOnDestroy(): void {
    this.cursorService.destroy();
  }
}