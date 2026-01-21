import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Match } from '../../models/match.model';
import { MatchStatusPipe } from '../../pipes/match-status.pipe';
import { MatchScorePipe } from '../../pipes/match-score.pipe';

@Component({
  selector: 'app-match-card',
  standalone: true,
  imports: [CommonModule, MatchStatusPipe, MatchScorePipe],
  templateUrl: './match-card.component.html',
  styleUrls: ['./match-card.component.css']
})
export class MatchCardComponent {
  match = input.required<Match>();

  isLive(): boolean {
    return this.match().status === 'IN_PLAY';
  }

  isHalfTime(): boolean {
    return this.match().status === 'PAUSED';
  }

  isFinished(): boolean {
    return this.match().status === 'FINISHED';
  }
}
