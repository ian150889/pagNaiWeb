import { Component, OnInit, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AnimacionesServicios } from '../../shared/animations/animaciones-servicios';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * COMPONENTE SERVICIOS
 * Muestra el catálogo de servicios de NaiWeb y los logotipos de clientes.
 */
@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios implements OnInit, AfterViewInit, OnDestroy {
  
  // Catálogo de servicios hardcodeado
  serviciosList = [
    {
      title: 'Sistemas a medida',
      desc: 'Desarrollamos plataformas de software y aplicaciones empresariales estructuradas, enfocadas en la máxima escalabilidad y rendimiento.',
      icon: '💻',
      features: ['Arquitecturas Escalables', 'Gestión de Datos Puros', 'Automatización de Procesos', 'Integración Micro-servicios']
    },
    {
      title: 'Experiencias Web Inmersivas',
      desc: 'Desarrollo moderno con animaciones 3D, scroll interactivo y diseños vanguardistas para cautivar a tu audiencia.',
      icon: '🌐',
      features: ['Animaciones Interactivas', 'Diseño UI/UX Vanguardista', 'On-Page SEO Avanzado', 'Alto Impacto Visual']
    },
    {
      title: 'Modelos y Diseños 3D',
      desc: 'Conceptualización y creación de modelos tridimensionales fotorrealistas con herramientas profesionales.',
      icon: '🧊',
      features: ['Modelado Arquitectónico', 'Renderizado Fotorrealista', 'Conceptualización de Productos', 'Animaciones 3D Fluidas']
    },
    {
      title: 'Diseño de Logos',
      desc: 'Creación de identidades visuales únicas, impactantes y memorables que transmiten la esencia de tu marca.',
      icon: '✨',
      features: ['Conceptualización Creativa', 'Manual de Marca', 'Formatos Vectoriales', 'Identidad Memorable']
    },
    {
      title: 'Consultoría UI/UX',
      desc: 'Auditoría y rediseño de interfaces enfocado en la usabilidad y psicología del consumidor.',
      icon: '🎨',
      features: ['Investigación de Usuarios', 'Wireframes y Prototipos', 'Auditorías de Usabilidad', 'Diseño Inclusivo']
    },
    {
      title: 'Creación de Brochures',
      desc: 'Desarrollo de material publicitario de alto impacto, tanto impreso como digital, para proyectar una imagen profesional.',
      icon: '📖',
      features: ['Diseño Editorial Moderno', 'Optimización para Imprenta', 'Catálogos Digitales', 'Composición Estética']
    }
  ];

  clientes: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  /**
   * Inicialización: Carga de clientes desde JSON de proyectos
   */
  async ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      const response = await fetch('assets/data/proyectos.json');
      const data = await response.json();
      
      const proyectos = data.proyectos || [];
      const fetchedClientes = proyectos
        .filter((p: any) => p.logoCliente)
        .map((p: any) => p.logoCliente);
        
      this.clientes = fetchedClientes.length > 0 ? fetchedClientes : [
        'assets/img/material/c1.png',
        'assets/img/material/c2.png',
        'assets/img/material/c3.png'
      ];
      
      // Disparamos animaciones con retardo para estabilidad
      setTimeout(() => this.initAnimations(), 300);
    } catch (e) {
      console.error('Error cargando servicios:', e);
      // Fallback de imágenes de clientes
      this.clientes = ['assets/img/material/c1.png', 'assets/img/material/c2.png', 'assets/img/material/c3.png'];
      setTimeout(() => this.initAnimations(), 300);
    }
  }

  ngAfterViewInit() {}

  /**
   * Lógica de Animaciones centralizada
   */
  initAnimations() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    // Limpieza
    ScrollTrigger.getAll().forEach(t => t.kill()); 
    
    setTimeout(() => {
      ScrollTrigger.refresh();
      AnimacionesServicios.animateHero();
      AnimacionesServicios.animateCards();
      AnimacionesServicios.animateClientsAndTitles();
    }, 250);
  }

  /**
   * Limpieza al salir de la página
   */
  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      ScrollTrigger.getAll().forEach(t => t.kill());
    }
  }

  /**
   * Genera el enlace de WhatsApp dinámico para el servicio
   */
  getWhatsappLink(title: string): string {
    const defaultNumber = '51999999999';
    const message = `Hola NaiWeb, me gustaría solicitar más detalles sobre el servicio de: ${title}. ¡Espero su respuesta!`;
    return `https://wa.me/${defaultNumber}?text=${encodeURIComponent(message)}`;
  }
}
