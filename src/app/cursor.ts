import { Injectable, Renderer2, RendererFactory2, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class CursorService {
  private renderer: Renderer2;
  private cursorDot: HTMLElement | null = null;
  private cursorRing: HTMLElement | null = null;
  private cursorTrail: HTMLElement | null = null;
  private isBrowser: boolean;
  private animationFrame: number | null = null;
  private mouseX: number = 0;
  private mouseY: number = 0;
  private trailX: number = 0;
  private trailY: number = 0;
  private isInitialized: boolean = false;
  private isHovering: boolean = false;
  private hoveredElements: Set<Element> = new Set();

  constructor(
    private rendererFactory: RendererFactory2,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      // Initialize after DOM is ready
      if (document.readyState === 'complete') {
        this.initCursor();
        this.initEventListeners();
      } else {
        window.addEventListener('load', () => {
          this.initCursor();
          this.initEventListeners();
        });
      }
    }
  }

  private initCursor(): void {
    if (this.isInitialized) return;
    
    try {
      const body = this.document.body;
      if (!body) {
        console.error('❌ Body not found');
        return;
      }

      // Create cursor trail
      this.cursorTrail = this.renderer.createElement('div');
      this.renderer.addClass(this.cursorTrail, 'cursor-trail');
      this.renderer.appendChild(body, this.cursorTrail);

      // Create cursor ring with scope elements
      this.cursorRing = this.renderer.createElement('div');
      this.renderer.addClass(this.cursorRing, 'cursor-ring');

      // Add scope lines
      ['top', 'bottom', 'left', 'right'].forEach(position => {
        const line = this.renderer.createElement('span');
        this.renderer.addClass(line, 'scope-line');
        this.renderer.addClass(line, position);
        this.renderer.appendChild(this.cursorRing, line);
      });

      // Add diagonal lines
      ['diag-tl', 'diag-tr', 'diag-bl', 'diag-br'].forEach(position => {
        const line = this.renderer.createElement('span');
        this.renderer.addClass(line, 'diagonal');
        this.renderer.addClass(line, position);
        this.renderer.appendChild(this.cursorRing, line);
      });

      // Add mil-dots
      ['mil-top', 'mil-bottom', 'mil-left', 'mil-right'].forEach(position => {
        const dot = this.renderer.createElement('span');
        this.renderer.addClass(dot, 'mil-dot');
        this.renderer.addClass(dot, position);
        this.renderer.appendChild(this.cursorRing, dot);
      });

      this.renderer.appendChild(body, this.cursorRing);

      // Create cursor dot
      this.cursorDot = this.renderer.createElement('div');
      this.renderer.addClass(this.cursorDot, 'cursor-dot');
      this.renderer.appendChild(body, this.cursorDot);
      
      this.isInitialized = true;
      
      console.log('✅ Gun scope cursor initialized');
    } catch (error) {
      console.error('❌ Error initializing cursor:', error);
    }
  }

  private initEventListeners(): void {
    // Use passive event listeners for better performance
    window.addEventListener('mousemove', this.handleMouseMove.bind(this), { passive: true });
    window.addEventListener('mouseleave', this.handleMouseLeave.bind(this), { passive: true });
    window.addEventListener('mouseenter', this.handleMouseEnter.bind(this), { passive: true });
    window.addEventListener('mousedown', this.handleMouseDown.bind(this), { passive: true });
    window.addEventListener('mouseup', this.handleMouseUp.bind(this), { passive: true });
    
    // Track hoverable elements
    setTimeout(() => {
      this.trackHoverableElements();
    }, 100);
    
    // Observe DOM changes
    if (this.isBrowser) {
      const observer = new MutationObserver(() => {
        this.trackHoverableElements();
      });
      observer.observe(this.document.body, {
        childList: true,
        subtree: true
      });
    }
  }

  private trackHoverableElements(): void {
    try {
      // Select all interactive elements
      const selectors = [
        'a', 'button', '.btn', '.card', '.tech-tag', 
        '[role="button"]', '.panel-btn', '.social-btn', 
        '.nav-link', '[class*="btn"]', '[class*="button"]',
        '.clickable', '.hoverable', '.interactive',
        'input', 'select', 'textarea'
      ];
      
      const hoverElements = this.document.querySelectorAll(selectors.join(','));
      
      hoverElements.forEach((element: Element) => {
        // Skip if already tracked
        if (this.hoveredElements.has(element)) {
          return;
        }
        
        // Add hover listeners
        element.addEventListener('mouseenter', () => {
          this.onElementHover(true);
        });
        element.addEventListener('mouseleave', () => {
          this.onElementHover(false);
        });
        
        this.hoveredElements.add(element);
      });
    } catch (error) {
      console.error('Error tracking hoverable elements:', error);
    }
  }

  private handleMouseMove(event: MouseEvent): void {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
    
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }

    this.animationFrame = requestAnimationFrame(() => {
      this.updateCursorPosition();
    });
  }

  private updateCursorPosition(): void {
    if (!this.isInitialized) return;

    try {
      // Update ring position
      if (this.cursorRing) {
        this.renderer.setStyle(this.cursorRing, 'left', this.mouseX + 'px');
        this.renderer.setStyle(this.cursorRing, 'top', this.mouseY + 'px');
      }

      // Update trail with smooth follow
      this.trailX += (this.mouseX - this.trailX) * 0.15;
      this.trailY += (this.mouseY - this.trailY) * 0.15;
      
      if (this.cursorTrail) {
        this.renderer.setStyle(this.cursorTrail, 'left', this.trailX + 'px');
        this.renderer.setStyle(this.cursorTrail, 'top', this.trailY + 'px');
      }

      // Update dot position
      if (this.cursorDot) {
        this.renderer.setStyle(this.cursorDot, 'left', this.mouseX + 'px');
        this.renderer.setStyle(this.cursorDot, 'top', this.mouseY + 'px');
      }
    } catch (error) {
      // Silently handle errors
    }
  }

  private handleMouseLeave(): void {
    // Hide cursor elements
    if (this.cursorRing) {
      this.renderer.setStyle(this.cursorRing, 'opacity', '0');
    }
    if (this.cursorDot) {
      this.renderer.setStyle(this.cursorDot, 'opacity', '0');
    }
    if (this.cursorTrail) {
      this.renderer.setStyle(this.cursorTrail, 'opacity', '0');
    }
    this.isHovering = false;
  }

  private handleMouseEnter(): void {
    // Show cursor elements
    if (this.cursorRing) {
      this.renderer.setStyle(this.cursorRing, 'opacity', '1');
    }
    if (this.cursorDot) {
      this.renderer.setStyle(this.cursorDot, 'opacity', '1');
    }
    if (this.cursorTrail) {
      this.renderer.setStyle(this.cursorTrail, 'opacity', '1');
    }
  }

  private handleMouseDown(): void {
    if (this.cursorDot && this.cursorRing) {
      this.renderer.setStyle(this.cursorDot, 'width', '4px');
      this.renderer.setStyle(this.cursorDot, 'height', '4px');
      this.renderer.setStyle(this.cursorRing, 'width', '30px');
      this.renderer.setStyle(this.cursorRing, 'height', '30px');
    }
  }

  private handleMouseUp(): void {
    if (this.cursorDot && this.cursorRing) {
      this.renderer.setStyle(this.cursorDot, 'width', '6px');
      this.renderer.setStyle(this.cursorDot, 'height', '6px');
      this.renderer.setStyle(this.cursorRing, 'width', '40px');
      this.renderer.setStyle(this.cursorRing, 'height', '40px');
    }
  }

  private onElementHover(isHovering: boolean): void {
    if (!this.cursorRing || !this.cursorDot || !this.cursorTrail) {
      return;
    }

    this.isHovering = isHovering;

    if (isHovering) {
      // Add scope classes
      this.renderer.addClass(this.cursorRing, 'scope-cursor');
      this.renderer.addClass(this.cursorDot, 'scope-dot');
      this.renderer.addClass(this.cursorTrail, 'scope-trail');
      
      // Subtle scale animation
      this.renderer.setStyle(this.cursorRing, 'transform', 'translate(-50%, -50%) scale(0.92)');
      setTimeout(() => {
        if (this.cursorRing) {
          this.renderer.setStyle(this.cursorRing, 'transform', 'translate(-50%, -50%) scale(1)');
        }
      }, 150);
    } else {
      // Remove scope classes
      this.renderer.removeClass(this.cursorRing, 'scope-cursor');
      this.renderer.removeClass(this.cursorDot, 'scope-dot');
      this.renderer.removeClass(this.cursorTrail, 'scope-trail');
      
      // Reset transform
      this.renderer.setStyle(this.cursorRing, 'transform', 'translate(-50%, -50%)');
    }
  }

  public destroy(): void {
    try {
      if (this.cursorTrail) {
        this.renderer.removeChild(this.document.body, this.cursorTrail);
      }
      if (this.cursorRing) {
        this.renderer.removeChild(this.document.body, this.cursorRing);
      }
      if (this.cursorDot) {
        this.renderer.removeChild(this.document.body, this.cursorDot);
      }
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame);
      }
      
      // Clean up hover listeners
      this.hoveredElements.forEach(element => {
        element.removeEventListener('mouseenter', () => {});
        element.removeEventListener('mouseleave', () => {});
      });
      this.hoveredElements.clear();
    } catch (error) {
      console.error('Error destroying cursor:', error);
    }
  }
}