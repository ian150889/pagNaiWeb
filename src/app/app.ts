import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Header } from './features/layout/header/header';
import { Footer } from './features/layout/footer/footer';
import { FloatingWhatsappComponent } from './shared/components/floating-whatsapp/floating-whatsapp';
import { ChatbotComponent } from './shared/components/chatbot/chatbot';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, FloatingWhatsappComponent, ChatbotComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('pagNaiWeb');
  showFooter = signal(true);

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Ocultar footer si la ruta es '/' o '/home'
      const isHomeUrl = event.urlAfterRedirects === '/' || event.urlAfterRedirects === '/home';
      this.showFooter.set(!isHomeUrl);

      // Refrescar ScrollTrigger tras cada navegación para evitar elementos invisibles
      if (typeof window !== 'undefined') {
        const refresh = () => {
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        };
        // Múltiples intentos para asegurar que el DOM cargó (especialmente imágenes pesadas)
        setTimeout(refresh, 500);
        setTimeout(refresh, 1500);
        setTimeout(refresh, 3000);
      }
    });

    // Escuchar el cambio de tamaño de ventana para recalcular animaciones (importante en móvil/responsive)
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }, { passive: true });
    }
  }
}
