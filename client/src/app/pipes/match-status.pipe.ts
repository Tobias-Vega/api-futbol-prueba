import { Pipe, PipeTransform } from '@angular/core';
import { Match } from '../models/match.model';

@Pipe({
  name: 'matchStatus',
  standalone: true
})
export class MatchStatusPipe implements PipeTransform {
  transform(match: Match): string {
    switch (match.status) {
      case 'TIMED':
      case 'SCHEDULED':
        return this.getLocalTime(match.utcDate);
      case 'IN_PLAY':
        return 'En vivo';
      case 'PAUSED':
        return 'Entretiempo';
      case 'FINISHED':
        return 'Finalizado';
      case 'POSTPONED':
        return 'Pospuesto';
      case 'CANCELLED':
        return 'Cancelado';
      default:
        return match.status;
    }
  }

  private getLocalTime(utcDate: string): string {
    const date = new Date(utcDate);
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }
}
