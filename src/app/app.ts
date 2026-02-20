import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  // Variable para controlar la visibilidad
  isPasswordVisible: boolean = false;

  // Función para alternar el estado
  togglePassword() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
}