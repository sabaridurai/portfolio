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

  ngAfterViewInit() {
    if (typeof window !== 'undefined' && typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  setView(view: 'main' | 'experience' | 'feats'): void {
    this.activeView = view;
  }

  toggleExperience(): void {
    this.activeView = this.activeView === 'experience' ? 'main' : 'experience';
  }

  toggleFeats(): void {
    this.activeView = this.activeView === 'feats' ? 'main' : 'feats';
  }

  
}
