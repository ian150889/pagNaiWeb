import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar el plugin solo en el cliente (SSR Safety)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  
  // Configuración de estabilidad para móviles
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true // Evita recalcular en cada pequeño cambio de altura por la barra de direcciones
  });

  // Normalizar el scroll puede ayudar con los saltos en dispositivos táctiles
  // ScrollTrigger.normalizeScroll(true);
}

/**
 * SERVICIO CENTRALIZADO DE ANIMACIONES GSAP
 * Contiene todas las lógicas de scroll y efectos visuales de la aplicación.
 */
export const GSAPAnimations = {

  /**
   * Animación básica de aparición (Fade Up)
   */
  fadeUp(element: any, delay = 0) {
    if (typeof window === 'undefined') return;
    return gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 85%'
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay
    });
  },

  /**
   * Animación escalonada para grupos de elementos (Grids, Listas)
   */
  staggerFadeUp(elements: any, stagger = 0.2, triggerElement?: any) {
    if (typeof window === 'undefined') return;
    return gsap.from(elements, {
      scrollTrigger: {
        trigger: triggerElement || elements,
        start: 'top 90%'
      },
      y: 30,
      opacity: 0,
      stagger,
      duration: 0.8,
      ease: 'power2.out'
    });
  },

  /**
   * LÓGICA DE LA LÍNEA DE TIEMPO CURVA (VERTICAL)
   */
  initTimelineAnimation(triggerSelector: string, pathSelector: string) {
    if (typeof window === 'undefined') return;
    
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.trigger === triggerSelector) t.kill();
    });

    const containerElement = document.querySelector(triggerSelector);
    const pathLit = document.querySelector(pathSelector) as SVGPathElement;
    if (!containerElement || !pathLit) return;

    let length = 1000;
    try {
      if (pathLit.getTotalLength) {
        length = pathLit.getTotalLength();
      }
    } catch(e) {
      console.warn('SVG length calculation skipped (element might be display:none)');
    }
    
    gsap.set(pathLit, { 
      strokeDasharray: length, 
      strokeDashoffset: length,
      opacity: 1 // Forzamos visibilidad 
    });

    gsap.to(pathLit, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerSelector,
        start: 'top 70%', // Inicia a dibujar antes de llegar muy arriba, ideal para primer contenedor de página
        end: 'bottom 80%', 
        scrub: true 
      }
    });

    // Animar las tarjetas (Aparición progresiva conectada al trigger)
    gsap.utils.toArray('.cert-timeline-item', containerElement).forEach((item: any) => {
      
      const content = item.querySelector('.cert-card');
      const dot = item.querySelector('.cert-timeline-dot');

      // Animación de aparición
      gsap.fromTo(content, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0,
          duration: 0.1, // Aún más rápido (0.1)
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Efecto Glow Hover via GSAP
      gsap.to(content, {
        scrollTrigger: {
          trigger: item,
          start: 'top center',
          end: 'bottom center',
          onToggle: self => {
            if (self.isActive) {
              gsap.to(content, { border: '3px solid var(--primary-green)', boxShadow: '0 10px 40px rgba(18, 208, 129, 0.4)', scale: 1.05, duration: 0.3 });
              gsap.to(dot, { backgroundColor: 'var(--primary-green)', transform: 'translate(-50%, -50%) scale(1.5)', boxShadow: '0 0 10px var(--primary-green)', duration: 0.3 });
              item.classList.add('glow-active');
            } else {
              gsap.to(content, { border: '3px solid transparent', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.05)', scale: 1, duration: 0.3 });
              gsap.to(dot, { backgroundColor: 'var(--white)', transform: 'translate(-50%, -50%) scale(1)', boxShadow: 'none', duration: 0.3 });
              item.classList.remove('glow-active');
            }
          }
        }
      });
    });

    ScrollTrigger.refresh();
  },

  /**
   * LÓGICA DE CAMBIO DE COLOR DE FONDO (HOBBIES)
   */
  initColorScroll(containerSelector: string, sectionSelector: string) {
    if (typeof window === 'undefined') return;

    const container = document.querySelector(containerSelector);
    if (!container) return;

    const sections = gsap.utils.toArray(sectionSelector);
    sections.forEach((section: any) => {
      const color = section.getAttribute('data-bg-color');
      
      ScrollTrigger.create({
        trigger: section,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => {
          gsap.to(container, { backgroundColor: color, duration: 1.4, ease: 'sine.inOut', overwrite: 'auto' });
        },
        onEnterBack: () => {
          gsap.to(container, { backgroundColor: color, duration: 1.4, ease: 'sine.inOut', overwrite: 'auto' });
        }
      });
    });
  },

  /**
   * ANIMACIÓN DE CLIENTES (SERVICIOS)
   */
  initServiciosAnimations(triggerSelector: string, logoSelector: string) {
    if (typeof window === 'undefined') return;

    gsap.from(logoSelector, {
      scrollTrigger: {
        trigger: triggerSelector,
        start: 'top 80%'
      },
      x: -50,
      opacity: 0,
      rotationY: -45,
      stagger: 0.1,
      duration: 0.8,
      ease: 'back.out(1.5)'
    });
  },

  /**
   * LÓGICA DE LA LÍNEA DE TIEMPO HORIZONTAL ANCLADA (CERTIFICACIONES)
   */
  initHorizontalPinnedTimeline(wrapperSelector: string, timelineSelector: string, pathSelector: string) {
    if (typeof window === 'undefined') return;

    const wrapper = document.querySelector(wrapperSelector) as HTMLElement;
    const timeline = document.querySelector(timelineSelector) as HTMLElement;
    const pathLit = document.querySelector(pathSelector) as SVGPathElement;

    if (!wrapper || !timeline || !pathLit) return;

    // Matar triggers previos para este wrapper para evitar glitches al recargar
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.trigger === wrapperSelector) t.kill();
    });

    // Calcular distancia a desplazar: ancho total del contenido - ancho visible
    // Esto asegura que la tarjeta se deslice hasta el extremo izquierdo/derecho
    const scrollWidth = timeline.scrollWidth - wrapper.offsetWidth + window.innerWidth * 0.05; 

    // Ocultar línea
    let length = 13000;
    try {
      if (pathLit.getTotalLength) length = pathLit.getTotalLength();
    } catch(e) {}
    
    gsap.set(pathLit, { 
      strokeDasharray: length, 
      strokeDashoffset: length,
      opacity: 1 
    });

    // 1. PIN THE WRAPPER AND MOVE TIMELINE ON X AXIS
    let pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperSelector,
        pin: true,
        start: 'center center',
        end: () => `+=${scrollWidth}`,
        scrub: 1,
      }
    });

    // Desplazar las tarjetas
    pinTl.to(timelineSelector, {
      x: -scrollWidth,
      ease: 'none'
    }, 0);

    // 2. Animar dibujado de la línea basado en el progreso EXACTO del pinTl (misma sincronización)
    pinTl.to(pathLit, {
      strokeDashoffset: 0,
      ease: 'none'
    }, 0);

    // 3. Efectos de iluminación al cruzar el centro
    gsap.utils.toArray(wrapperSelector + ' .cert-timeline-item').forEach((item: any) => {
      const card = item.querySelector('.cert-card');
      const dot = item.querySelector('.cert-timeline-dot');
      
      gsap.to(dot, { // Solo activador
        scrollTrigger: {
          trigger: item,
          containerAnimation: pinTl, // Vinculado a la línea de tiempo horizontal (MAGIA)
          start: 'left center', // Activa cuando el item toca el centro visual del viewport
          end: 'right center',
          onToggle: self => {
            const isActive = self.isActive;

            gsap.to(card, { 
              borderColor: isActive ? '#12d081' : 'transparent',
              boxShadow: isActive ? '0 0 50px rgba(18, 208, 129, 0.4)' : '0 10px 30px rgba(0,0,0,0.05)',
              y: isActive ? -15 : 0,
              scale: isActive ? 1.05 : 1,
              duration: 0.6,
              ease: 'back.out(1.7)', 
              overwrite: 'auto'
            });

            gsap.to(dot, {
              backgroundColor: isActive ? '#12d081' : '#fff',
              borderColor: isActive ? '#12d081' : '#eee',
              scale: isActive ? 1.6 : 1,
              boxShadow: isActive ? '0 0 30px rgba(18, 208, 129, 0.7)' : 'none',
              duration: 0.4,
              overwrite: 'auto'
            });
          }
        }
      });
    });
  }
};
