import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterLink, RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  tecnologias = signal([
    { nombre: 'Angular', desc: 'Framework para SPA modernas.', icono: 'bi-patch-check', color: 'text-danger' },
    { nombre: 'TypeScript', desc: 'Tipado fuerte para JS.', icono: 'bi-shield-check', color: 'text-primary' },
    { nombre: 'Bootstrap', desc: 'Estilos responsivos rápidos.', icono: 'bi-lightning-charge', color: 'text-info' }
  ]);
}
