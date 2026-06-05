export interface Cita {
  id: string;
  mascotaId: string;
  fecha: string;
  motivo: string;
  profesional: string;
  estado: 'Programada' | 'Confirmada' | 'Completada';
}
