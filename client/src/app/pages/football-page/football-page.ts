import { ChangeDetectionStrategy, Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FootballService } from '../../services/football.service';
import { CompetitionGroup, Match } from '../../models/match.model';
import { interval, Subscription, Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-football-page',
  imports: [CommonModule],
  templateUrl: './football-page.html',
  styleUrls: ['./football-page.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FootballPage implements OnInit, OnDestroy {
  competitionGroups = signal<CompetitionGroup[]>([]);
  selectedDate = signal<Date>(new Date());
  isLoading = signal<boolean>(false);
  private subscription?: Subscription;

  constructor(private footballService: FootballService) {}

  ngOnInit(): void {
    this.loadMatches();
    this.startAutoRefresh();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private startAutoRefresh(): void {
    this.subscription?.unsubscribe();
    
    // Solo actualizar automáticamente si es el día de hoy
    if (this.isToday()) {
      this.subscription = interval(60000)
        .pipe(switchMap(() => this.loadMatchesForSelectedDate()))
        .subscribe((groups: CompetitionGroup[]) => {
          this.competitionGroups.set(groups);
        });
    }
  }

  loadMatches(): void {
    this.isLoading.set(true);
    this.loadMatchesForSelectedDate().subscribe({
      next: (groups: CompetitionGroup[]) => {
        this.competitionGroups.set(groups);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  private loadMatchesForSelectedDate(): Observable<CompetitionGroup[]> {
    const date = this.selectedDate();
    const dateStr = this.formatDate(date);
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    const nextDayStr = this.formatDate(nextDay);
    
    return this.footballService.getMatchesByDate(dateStr, nextDayStr);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  goToPreviousDay(): void {
    const currentDate = this.selectedDate();
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    this.selectedDate.set(newDate);
    this.startAutoRefresh();
    this.loadMatches();
  }

  goToNextDay(): void {
    const currentDate = this.selectedDate();
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    this.selectedDate.set(newDate);
    this.startAutoRefresh();
    this.loadMatches();
  }

  goToToday(): void {
    this.selectedDate.set(new Date());
    this.startAutoRefresh();
    this.loadMatches();
  }

  getFormattedDate(): string {
    const date = this.selectedDate();
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    
    return `${day}-${month}`;
  }

  isToday(): boolean {
    const today = new Date();
    const selected = this.selectedDate();
    return today.toDateString() === selected.toDateString();
  }

  getMatchStatus(match: Match): string {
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

  getLocalTime(utcDate: string): string {
    const date = new Date(utcDate);
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  getScore(match: Match): string {
    if (match.status === 'TIMED' || match.status === 'SCHEDULED') {
      return '-';
    }
    const home = match.score.fullTime.home ?? 0;
    const away = match.score.fullTime.away ?? 0;
    return `${home} - ${away}`;
  }

  isLive(match: Match): boolean {
    return match.status === 'IN_PLAY';
  }

  isHalfTime(match: Match): boolean {
    return match.status === 'PAUSED';
  }

  isFinished(match: Match): boolean {
    return match.status === 'FINISHED';
  }
}

