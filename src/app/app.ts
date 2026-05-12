import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from "./encabezado/encabezado";
import { IngresoUsuarioComponent } from "./ingreso-usuario.component/ingreso-usuario.component";

@Component({
  selector: 'app-root',
  imports: [Encabezado, IngresoUsuarioComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Calculadora-Inversiones');
}
