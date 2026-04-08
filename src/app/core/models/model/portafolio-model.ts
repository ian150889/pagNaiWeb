// Definición para la sección de Perfil
export interface Profile {
  name: string;
  headline: string;
  about: string; 
  mainFocus: string[]; 
}

// Definición para la Experiencia
export interface Experience {
  company: string;
  role: string;
  period: string; // Actualizado a period
  description: string;
}

// Definición para los Certificados
export interface Certificate {
  id: number;
  name: string;
  issuer: string;
  year: string; // Actualizado a year
  status: 'Completed' | 'Pending'; // Union type: Angular solo aceptará estas dos palabras exactas
}

// Definición para los Hobbies
export interface HobbyGroup {
  category: string;
  items: string[];
}

// Interfaz principal que agrupa todo
export interface PortfolioData {
  profile: Profile;
  experience: Experience[];
  certificates: Certificate[];
  hobbies: HobbyGroup[];
}