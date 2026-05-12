import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Inversiones } from '../interfaces/inversiones.model';
import { CalcularInversionService } from './calcularInversion.service';
import { DatosAnuales } from '../interfaces/datosAnuales';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-ingreso-usuario',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './ingreso-usuario.component.html',
  styleUrl: './ingreso-usuario.component.css',
})
export class IngresoUsuarioComponent {

  datosAnuales: DatosAnuales[] = [];

  constructor(private calcularInversionService: CalcularInversionService) {}

  inversiones: Inversiones = {
    inversionInicial: 0,
    inversionAnual: 0,
    duracion: 0,
    rendimiento: 0
  };
  

  calcularInversion() {
    this.datosAnuales = this.calcularInversionService.calcularResultadosInversion(this.inversiones);
    this.limpiarCampos();
  }

  limpiarCampos() {
    this.inversiones = {
      inversionInicial: 0,
      inversionAnual: 0,
      duracion: 0,
      rendimiento: 0
    };
  }

}
