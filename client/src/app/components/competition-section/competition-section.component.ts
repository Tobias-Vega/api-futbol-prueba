import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompetitionGroup } from '../../models/match.model';
import { MatchCardComponent } from '../match-card/match-card.component';

@Component({
  selector: 'app-competition-section',
  standalone: true,
  imports: [CommonModule, MatchCardComponent],
  templateUrl: './competition-section.component.html',
  styleUrls: ['./competition-section.component.css']
})
export class CompetitionSectionComponent {
  competitionGroup = input.required<CompetitionGroup>();
}
