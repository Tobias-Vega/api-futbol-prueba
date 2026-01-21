import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Match, MatchesResponse, CompetitionGroup } from '../models/match.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FootballService {
  private apiUrl = '/api';
  private apiKey = environment.footballApiToken;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'X-Auth-Token': this.apiKey,
    });
  }

  getTodayMatches(): Observable<CompetitionGroup[]> {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    return this.getMatchesByDate(today, tomorrow);
  }

  getMatchesByDate(dateFrom: string, dateTo: string): Observable<CompetitionGroup[]> {
    return this.http
      .get<MatchesResponse>(`${this.apiUrl}/matches`, {
        headers: this.getHeaders(),
        params: {
          dateFrom: dateFrom,
          dateTo: dateTo,
        },
      })
      .pipe(
        map((response) => this.groupByCompetition(response.matches))
      );
  }

  private groupByCompetition(matches: Match[]): CompetitionGroup[] {
    const grouped = new Map<number, CompetitionGroup>();

    matches.forEach((match) => {
      const compId = match.competition.id;
      if (!grouped.has(compId)) {
        grouped.set(compId, {
          competition: match.competition,
          matches: [],
        });
      }
      grouped.get(compId)!.matches.push(match);
    });

    return Array.from(grouped.values());
  }
}
