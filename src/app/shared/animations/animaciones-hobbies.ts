import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AnimacionesHobbies = {
  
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
            span.classList.add('char-anim-hobs');
            fragment.appendChild(span);
          });
          node.parentNode?.replaceChild(fragment, node);
        } else if (node.nodeType === 1) { 
          Array.from(node.childNodes).forEach(walk);
        }
      };
      
      Array.from(el.childNodes).forEach(walk);

      const chars = el.querySelectorAll('.char-anim-hobs');
      gsap.from(chars, {
        scrollTrigger: {
          trigger: el,
          start: 'top 95%'
        },
        duration: 1.5,
        opacity: 0,
        x: () => (Math.random() - 0.5) * 500,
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
    this.splitHTMLText('.hobbies-hero .page-title');

    gsap.fromTo('.hobbies-hero .subtitle', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1 }
    );
    gsap.fromTo('.scroll-indicator', 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: 'bounce.out', delay: 1.2 }
    );
  },

  animateSections() {
    if (typeof window === 'undefined') return;
    
    this.splitHTMLText('.section-title');

    // Animaciones interactivas de flote continuo para las tarjetas
    gsap.utils.toArray('.cover-card').forEach((card: any) => {
      gsap.fromTo(card, 
        { scale: 0.7, y: 80, opacity: 0 },
        {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'elastic.out(1, 0.7)',
          immediateRender: false
        }
      );

      // Animación pasiva iterativa de levitación
      gsap.to(card, {
        y: -15,
        rotation: () => Math.random() * 2 - 1, // Pequeña oscilación lateral
        duration: 2 + Math.random(),
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        delay: Math.random() * 2 // Desfase asíncrono aleatorio
      });
    });
  },

  animateProjects() {
    if (typeof window === 'undefined') return;
    
    // Animar el header (Título y Subtítulo)
    this.splitHTMLText('.hobbies-portfolio-section .section-title');
    gsap.fromTo('.hobbies-portfolio-section .subtitle', 
      { opacity: 0, y: 30 },
      {
        scrollTrigger: { trigger: '.hobbies-portfolio-section .subtitle', start: 'top 90%' },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
      }
    );

    // Animar las tarjetas asíncronas de proyectos (Páginas Web y Programas)
    setTimeout(() => {
      gsap.utils.toArray('.project-card').forEach((card: any) => {
        gsap.fromTo(card, 
          { scale: 0.7, y: 80, opacity: 0 },
          {
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
            scale: 1, y: 0, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.7)',
            immediateRender: false
          }
        );
        gsap.to(card, {
          y: -15, rotation: () => Math.random() * 2 - 1,
          duration: 2 + Math.random(), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: Math.random() * 2
        });
      });
      this.animateBonsaiSteps();
      this.animateBonsaiTypes();
      ScrollTrigger.refresh();
    }, 100);
  },

  animateBonsaiTypes() {
    if (typeof window === 'undefined') return;
    
    gsap.utils.toArray('.type-card').forEach((card: any) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });
  },

  animateBonsaiSteps() {
    if (typeof window === 'undefined') return;
    
    gsap.utils.toArray('.step-row').forEach((row: any) => {
      const isReverse = row.classList.contains('reverse');
      
      gsap.to(row, {
        scrollTrigger: {
          trigger: row,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1.2,
        ease: 'power3.out'
      });

      // Animación interna de los elementos
      const content = row.querySelector('.step-content');
      const image = row.querySelector('.step-image-wrap');

      if (content) {
        gsap.fromTo(content, 
          { x: isReverse ? 100 : -100, opacity: 0 },
          {
            scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none reverse' },
            x: 0, opacity: 1, duration: 1.5, ease: 'expo.out', delay: 0.2, immediateRender: false
          }
        );
      }

      if (image) {
        gsap.fromTo(image, 
          { x: isReverse ? -100 : 100, opacity: 0, scale: 0.8 },
          {
            scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none reverse' },
            x: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'expo.out', delay: 0.4, immediateRender: false
          }
        );
      }
    });
  }
};
