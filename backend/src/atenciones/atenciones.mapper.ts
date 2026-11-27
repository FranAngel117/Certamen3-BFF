import { AtencionApiDto } from './dto/atencion-api.dto.js';
import { AtencionDto } from './dto/atencion.dto.js';
export class AtencionesMapper {
  static toDto(atencion: AtencionApiDto): AtencionDto {
    return {
      id: atencion.id,

      paciente: `${atencion.pacienteNombre.charAt(0)}. ${atencion.pacienteApellido}`,

      medico: `${atencion.medicoNombre.charAt(0)}. ${atencion.medicoApellido}`,

      especialidad: atencion.especialidad.toLowerCase(),

      fechaHora: atencion.fechaHora,

      prevision: atencion.prevision,

      valorConsulta: atencion.valorConsulta,

      copago: this.calcularCopago(
        atencion.valorConsulta,
        atencion.prevision,
      ),

      estado: atencion.estado,
    };
  }

  private static calcularCopago(
    valorConsulta: number,
    prevision: string,
  ): number {
    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return valorConsulta * 0.2;

      case 'ISAPRE':
        return valorConsulta * 0.3;

      case 'PARTICULAR':
        return valorConsulta;

      default:
        return 0;
    }
  }
}
