import { Component, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ChatMessage {
  text: string;
  sender: 'bot' | 'user';
  isButton?: boolean;
  link?: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css'
})
export class ChatbotComponent implements AfterViewChecked {
  isOpen = signal(false);
  
  @ViewChild('chatBody') private chatBody!: ElementRef;

  messages = signal<ChatMessage[]>([
    { text: '¡Hola! Bienvenido a NaiWeb 🚀. ¿En qué podemos ayudarte hoy?', sender: 'bot' }
  ]);

  options = [
    { label: '¿Qué servicios ofrecen?', action: 'servicios' },
    { label: '¿Tienen portafolio de proyectos?', action: 'portafolio' },
    { label: 'Quiero una cotización / Asesor virtual', action: 'asesor' }
  ];

  toggleChat() {
    this.isOpen.set(!this.isOpen());
  }

  handleOptionClick(option: any) {
    // Add user message
    this.messages.update(msgs => [...msgs, { text: option.label, sender: 'user' }]);

    // Simulate typing delay
    setTimeout(() => {
      let botResponse: ChatMessage[] = [];
      
      switch(option.action) {
        case 'servicios':
          botResponse = [
            { text: 'Ofrecemos increíbles experiencias web, diseño de sistemas a medida, modelos 3D inmersivos y además diseño de logos creativos.', sender: 'bot' }
          ];
          break;
        case 'portafolio':
          botResponse = [
            { text: '¡Claro! Puedes ver nuestros mejores trabajos en la sección de Portafolio en el menú principal.', sender: 'bot' }
          ];
          break;
        case 'asesor':
          botResponse = [
            { text: 'Excelente, un asesor de NaiWeb te atenderá ahora mismo por WhatsApp para brindarte atención personalizada.', sender: 'bot' },
            { text: 'Hablar con Asesor', sender: 'bot', isButton: true, link: this.getWhatsappLink('quiero una cotización / requiero un asesor virtual') }
          ];
          break;
      }

      this.messages.update(msgs => [...msgs, ...botResponse]);
    }, 600);
  }

  getWhatsappLink(reason: string): string {
    const text = `Hola NaiWeb, vengo del asistente virtual y ${reason}.`;
    return `https://wa.me/51999999999?text=${encodeURIComponent(text)}`;
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      if (this.chatBody && this.chatBody.nativeElement) {
        this.chatBody.nativeElement.scrollTop = this.chatBody.nativeElement.scrollHeight;
      }
    } catch(err) { }
  }
}
