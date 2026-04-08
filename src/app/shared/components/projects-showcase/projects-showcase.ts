import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AnimacionesHobbies } from '../../animations/animaciones-hobbies';

@Component({
  selector: 'app-projects-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-showcase.html',
  styleUrl: './projects-showcase.css'
})
export class ProjectsShowcaseComponent implements OnInit {
  proyectos: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      const response = await fetch('assets/data/proyectos.json');
      const data = await response.json();
      this.proyectos = data.proyectos || [];
      // Animar las tarjetas una vez que el DOM de NgFor se renderice
      setTimeout(() => AnimacionesHobbies.animateProjects(), 100);
    } catch (e) {
      console.error('Error cargando proyectos:', e);
    }
  }
}
