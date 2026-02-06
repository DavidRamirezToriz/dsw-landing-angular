import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-documentacion',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './documentacion.html',
  styleUrl: './documentacion.scss'
})
export class DocumentacionComponent {
  // Rutas corregidas: quitamos "src/" para que el navegador las encuentre
  slides = signal([
    {
      titulo: 'NodeJS',
      desc: 'Entorno de ejecución para JavaScript en el servidor.',
      img: '/assets/images/Node.js_logo.png'
    },
    {
      titulo: 'TypeScript',
      desc: 'Lenguaje de programación con tipado fuerte.',
      img: '/assets/images/Typescript_logo.png'
    },
    {
      titulo: 'Angular',
      desc: 'Framework para el desarrollo de aplicaciones web.',
      img: '/assets/images/angular_logo.png'
    }
  ]);
}
