import { Pipe, PipeTransform } from '@angular/core';
import { Match } from '../models/match.model';

@Pipe({
  name: 'matchScore',
  standalone: true
})
export class MatchScorePipe implements PipeTransform {
  transform(match: Match): string {
    if (match.status === 'TIMED' || match.status === 'SCHEDULED') {
      return '-';
    }
    
    const home = match.score.fullTime.home ?? 0;
    const away = match.score.fullTime.away ?? 0;
    
    return `${home} - ${away}`;
  }
}
