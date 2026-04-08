import { Component } from '@angular/core';

@Component({
  selector: 'app-floating-whatsapp',
  standalone: true,
  templateUrl: './floating-whatsapp.html',
  styleUrl: './floating-whatsapp.css'
})
export class FloatingWhatsappComponent {
  // Número comercial ficticio/real. Reemplazar luego
  whatsappNumber = '51932009354';
  whatsappMessage = 'Hola%20NaiWeb,%20me%20gustaria%20saber%20mas%20informacion.';

  get whatsappUrl(): string {
    return `https://wa.me/${this.whatsappNumber}?text=${this.whatsappMessage}`;
  }
}
