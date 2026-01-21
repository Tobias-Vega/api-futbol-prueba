import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-date-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-selector.component.html',
  styleUrls: ['./date-selector.component.css']
})
export class DateSelectorComponent {
  currentDate = input.required<string>();
  showTodayButton = input.required<boolean>();
  
  previousDay = output<void>();
  nextDay = output<void>();
  today = output<void>();

  onPreviousDay(): void {
    this.previousDay.emit();
  }

  onNextDay(): void {
    this.nextDay.emit();
  }

  onToday(): void {
    this.today.emit();
  }
}
