// Define cómo se ve una sola canción
export interface Track {
  title: string;
  fileUrl: string;
}

// Define cómo se ve un disco entero
export interface Album {
  id: string;
  title: string;
  coverUrl: string;
  tracks: Track[]; // Un array que contiene múltiples 'Tracks'
}

// Define la estructura global del archivo JSON
export interface AudioDatabase {
  albums: Album[];
}