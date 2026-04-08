// Define cómo se ve una categoría de la galería
export interface GalleryCategory {
  id: string;
  title: string;
  description: string;
  folderPath: string; // La ruta base donde viven las fotos
  images: string[];   // Un array simple con los nombres de los archivos
}

// Define la estructura raíz
export interface GalleryDatabase {
  galleries: GalleryCategory[];
}