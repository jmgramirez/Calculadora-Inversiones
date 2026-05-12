import { Injectable } from '@angular/core';
import { Inversiones } from '../interfaces/inversiones.model';
import { DatosAnuales } from '../interfaces/datosAnuales';

@Injectable({
  providedIn: 'root',
})
export class CalcularInversionService {
  
    calcularResultadosInversion(inversiones: Inversiones): DatosAnuales[] {
    const datosAnuales: DatosAnuales[] = [];
    let valorInversion = inversiones.inversionInicial;

    for (let i = 0; i < inversiones.duracion; i++) {
      const anio = i + 1;
      const interesGanadoEnAnio = valorInversion * (inversiones.rendimiento / 100);
      valorInversion += interesGanadoEnAnio + inversiones.inversionAnual;
      const interesTotal = valorInversion - inversiones.inversionAnual * anio - inversiones.inversionInicial;
      datosAnuales.push({
        anio: anio,
        interes: interesGanadoEnAnio,
        valorFinalAnio: valorInversion,
        inversionAnual: inversiones.inversionAnual,
        interesTotal: interesTotal,
        montoTotalInvertido: inversiones.inversionInicial + inversiones.inversionAnual * anio,
      });
    }

    return datosAnuales;
  }
}
