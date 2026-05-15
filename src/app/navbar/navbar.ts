import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ThemeOption {
  value: 'dark' | 'light' | 'violet';
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class Navbar {

  menuOpen = false;

toggleMenu() {
  this.menuOpen = !this.menuOpen;
}


  @Output() viewChange = new EventEmitter<'main' | 'experience' | 'feats'>();
  readonly themeOptions: ThemeOption[] = [
    { value: 'dark', label: 'Dark' },
    { value: 'light', label: 'Light' },
    { value: 'violet', label: 'Violet' },
  ];

  readonly theme = signal<'dark' | 'light' | 'violet'>('dark');

  constructor() {
    const savedTheme = typeof window !== 'undefined' && typeof localStorage !== 'undefined'
      ? (localStorage.getItem('portfolio-theme') as ThemeOption['value'] | null)
      : null;

    this.theme.set(savedTheme ?? 'dark');

    if (typeof document !== 'undefined') {
      this.applyThemeClass(this.theme());
    }
  }

  setTheme(value: ThemeOption['value']) {
    if (!this.themeOptions.some((option) => option.value === value)) {
      value = 'dark';
    }

    this.theme.set(value);
    this.applyThemeClass(value);

    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('portfolio-theme', value);
    }
  }

  navigate(view: 'main' | 'experience' | 'feats'): void {
    this.viewChange.emit(view);
  }

  private applyThemeClass(value: ThemeOption['value']) {
    if (typeof document === 'undefined') {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    this.themeOptions.forEach((option) => {
      html.classList.remove(option.value);
      body.classList.remove(option.value);
    });

    html.classList.add(value);
    body.classList.add(value);
  }
}
