import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AnimacionesServicios = {
  
  // Función para reventar texto en letras y animarlas desde todos lados ("por todo lado")
  splitHTMLText(selector: string) {
    if (typeof window === 'undefined') return;
    const elements = document.querySelectorAll(selector);
    
    elements.forEach(el => {
      if (el.classList.contains('text-split-done')) return;
      el.classList.add('text-split-done');

      const walk = (node: Node) => {
        if (node.nodeType === 3) { 
          const text = node.nodeValue || '';
          if (!text.trim()) return; 
          
          const fragment = document.createDocumentFragment();
          text.split('').forEach(char => {
            if (char === ' ') {
              fragment.appendChild(document.createTextNode(' '));
              return;
            }
            const span = document.createElement('span');
            span.textContent = char;
            span.style.display = 'inline-block';
            span.classList.add('char-anim-srv');
            fragment.appendChild(span);
          });
          node.parentNode?.replaceChild(fragment, node);
        } else if (node.nodeType === 1) { 
          Array.from(node.childNodes).forEach(walk);
        }
      };
      
      Array.from(el.childNodes).forEach(walk);

      const chars = el.querySelectorAll('.char-anim-srv');
      gsap.from(chars, {
        scrollTrigger: {
          trigger: el,
          start: 'top 95%'
        },
        duration: 1.5,
        opacity: 0,
        x: () => (Math.random() - 0.5) * 500, // Movimientos extremos por toda la pantalla
        y: () => (Math.random() - 0.5) * 500,
        rotation: () => (Math.random() - 0.5) * 720,
        scale: () => Math.random() * 3,
        ease: 'expo.out',
        stagger: 0.03
      });
    });
  },

  animateHero() {
    if (typeof window === 'undefined') return;
    this.splitHTMLText('.hero-content .page-title');

    gsap.fromTo('.hero-content .subtitle', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1 }
    );
    gsap.fromTo('.scroll-indicator', 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: 'bounce.out', delay: 1.2 }
    );
  },

  animateCards() {
    if (typeof window === 'undefined') return;
    gsap.fromTo('.srv-card', 
      { y: 100, opacity: 0, rotationX: -15 },
      {
        scrollTrigger: { trigger: '.srv-grid', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, rotationX: 0, transformOrigin: 'top center',
        stagger: 0.15, duration: 0.9, ease: 'power3.out',
        immediateRender: false
      }
    );
  },

  animateClientsAndTitles() {
    if (typeof window === 'undefined') return;
    // Animar los títulos "Confían en NaiWeb" e interiores con la misma explosión de texto
    this.splitHTMLText('.section-title');

    gsap.fromTo('.cliente-logo-wrap', 
      { scale: 0.5, opacity: 0, y: 50, rotation: 5 },
      {
        scrollTrigger: { trigger: '.clientes-grid', start: 'top 85%', toggleActions: 'play none none reverse' },
        scale: 1, opacity: 1, y: 0, rotation: 0,
        stagger: 0.1, duration: 0.8, ease: 'back.out(1.5)',
        immediateRender: false
      }
    );
  }
};
