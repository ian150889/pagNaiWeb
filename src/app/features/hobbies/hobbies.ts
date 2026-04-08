import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { GSAPAnimations } from '../../shared/animations/gsap.animations';
import { AnimacionesHobbies } from '../../shared/animations/animaciones-hobbies';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ProjectsShowcaseComponent } from '../../shared/components/projects-showcase/projects-showcase';

/**
 * COMPONENTE HOBBIES
 * Visualiza galerías de fotos y música con transiciones de color inmersivas.
 */
@Component({
  selector: 'app-hobbies',
  standalone: true,
  imports: [CommonModule, ProjectsShowcaseComponent],
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.css',
})
export class Hobbies implements OnInit, OnDestroy {
  
  galleries: any[] = [];
  albums: any[] = [];
  bonsaiGallery: any = null;
  gamingItems: any[] = [];
  bookItems: any[] = [];
  bonsaiSteps: any[] = [];
  bonsaiTypes: any[] = [];

  activeModalType: 'gallery' | 'audio' | null = null;
  activeModalData: any = null;
  activeModalView: 'grid' | 'carousel' = 'grid'; 
  currentSlideIndex = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    try {
      const [galRes, audRes, portRes] = await Promise.all([
        fetch('assets/data/gallery.json'),
        fetch('assets/data/audio.json'),
        fetch('assets/data/portafolio.json')
      ]);
      const galData = await galRes.json();
      const audData = await audRes.json();
      const portData = await portRes.json();
      
      this.bonsaiGallery = galData.galleries?.find((g: any) => g.id === 'mis-bonsais');
      this.galleries = galData.galleries?.filter((g: any) => g.id !== 'mis-bonsais') || [];
      this.albums = audData.albums || [];
      
      // Extraer Gaming y Books de portafolio.json
      const hobbiesData = portData.hobbies || [];
      this.gamingItems = hobbiesData.find((h: any) => h.category === 'Gaming')?.items || [];
      this.bookItems = hobbiesData.find((h: any) => h.category === 'Books')?.items || [];
      this.bonsaiSteps = portData.bonsaiSteps || [];
      this.bonsaiTypes = portData.bonsaiTypes || [];
      
      // Inicializar animaciones centralizadas tras cargar datos
      setTimeout(() => {
        GSAPAnimations.initColorScroll('.hobbies-container', '.color-section');
        AnimacionesHobbies.animateHero();
        AnimacionesHobbies.animateSections();
        AnimacionesHobbies.animateProjects();
        // Garantizar que todo esté en su sitio
        ScrollTrigger.refresh();
      }, 800);

    } catch (e) {
      console.error('Error cargando hobbies:', e);
    }
  }

  // --- LÓGICA DE MODALES ---
  openGalleryModal(gallery: any) {
    this.activeModalData = gallery;
    this.activeModalType = 'gallery';
    this.activeModalView = 'grid';
    this.currentSlideIndex = 0;
    if (isPlatformBrowser(this.platformId)) document.body.style.overflow = 'hidden';
  }

  openAudioModal(album: any) {
    this.activeModalData = album;
    this.activeModalType = 'audio';
    this.activeModalView = 'carousel';
    this.currentSlideIndex = 0;
    if (isPlatformBrowser(this.platformId)) document.body.style.overflow = 'hidden';
  }

  openImageCarousel(index: number) {
    this.currentSlideIndex = index;
    this.activeModalView = 'carousel';
  }

  backToGrid() { this.activeModalView = 'grid'; }

  closeModal() {
    this.activeModalType = null;
    this.activeModalData = null;
    if (isPlatformBrowser(this.platformId)) document.body.style.overflow = '';
  }

  nextSlide() {
    if (!this.activeModalData) return;
    const max = this.activeModalType === 'gallery' ? this.activeModalData.images.length : this.activeModalData.tracks.length;
    this.currentSlideIndex = (this.currentSlideIndex + 1) % max;
  }

  playTrack(index: number) {
    this.currentSlideIndex = index;
  }

  prevSlide() {
    if (!this.activeModalData) return;
    const max = this.activeModalType === 'gallery' ? this.activeModalData.images.length : this.activeModalData.tracks.length;
    this.currentSlideIndex = (this.currentSlideIndex - 1 + max) % max;
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      ScrollTrigger.getAll().forEach(t => t.kill());
      document.body.style.overflow = '';
    }
  }
}
