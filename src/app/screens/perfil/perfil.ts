import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterLink, RouterLinkActive],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss'
})
export class PerfilComponent {
  // Requisito 2 y 4: Datos fijos del perfil
  perfil = {
    nombre: '',
    email: 'rt222222222.alm.buap.mx',
    telefono: '222 123 4567',
    direccion: 'Av. San Claudio, Cd Universitaria, 72570 Puebla, Pue.',
    nacimiento: '01 de enero de 2005',
    foto: 'src/assets/images/mi-foto.jpg' // Requisito 1: Imagen local
  };
}
