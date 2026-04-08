import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { GSAPAnimations } from '../../shared/animations/gsap.animations';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * COMPONENTE PORTAFOLIO / HOJA DE VIDA
 * Este componente carga los datos profesionales y gestiona tres líneas de tiempo interactivas:
 * 1. Certificaciones (Vertical)
 * 2. Proyectos (Horizontal GSAP Pinned)
 * 3. Experiencia Laboral (Vertical)
 */
@Component({
  selector: 'app-portafolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portafolio.html',
  styleUrl: './portafolio.css',
})
export class Portafolio implements OnInit, OnDestroy {
  
  // Datos
  portfolioData: any = null;
  proyectos: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      // Cargar ambos archivos JSON
      const [portRes, projRes] = await Promise.all([
        fetch('assets/data/portafolio.json'),
        fetch('assets/data/proyectos.json')
      ]);

      this.portfolioData = await portRes.json();
      const projData = await projRes.json();
      this.proyectos = projData.proyectos || [];
      
      // Forzar renderizado explícito en Angular para evitar que *ngFor quede en blanco
      this.cdr.detectChanges();
      
      // Inicializar animaciones de forma segura esperando que Angular monte el DOM real
      const checkInterval = setInterval(() => {
        const certCards = document.querySelectorAll('.cert-tree .cert-timeline-item');
        const expCards = document.querySelectorAll('.exp-tree .cert-timeline-item');
        const projCards = document.querySelectorAll('.proj-timeline-item');
        
        // Cuando todos los contenedores tienen hijos (ngFor teminó), inicializamos GSAP
        if (certCards.length > 0 && expCards.length > 0 && projCards.length > 0) {
          clearInterval(checkInterval);
          
          // Forzamos un recálculo pos-render de Angular
          ScrollTrigger.refresh();

          // 1. Linea de Certificaciones Vertical
          GSAPAnimations.initTimelineAnimation('.cert-tree', '.cert-path-lit');
          
          // 2. Linea de Proyectos Horizontal Anclada
          GSAPAnimations.initHorizontalPinnedTimeline('.proj-horizontal-wrapper', '.proj-horizontal-timeline', '.proj-path-lit');

          // 3. Linea de Experiencia Vertical
          GSAPAnimations.initTimelineAnimation('.exp-tree', '.exp-path-lit');

          // Refresco global tras montar todos los doms e inicializar triggers
          setTimeout(() => ScrollTrigger.refresh(), 200);
        }
      }, 100);

    } catch (error) {
      console.error('Error crítico al cargar el portafolio:', error);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      ScrollTrigger.getAll().forEach(t => t.kill());
    }
  }
}
