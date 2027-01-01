import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-stat-card',
  styleUrl: './stat-card.scss',
  templateUrl: './stat-card.html',
})
export class StatCard {
  label = input.required<string>();
  value = input.required<number>();

  selected = output<string>();

  onSelect():void {
    this.selected.emit(this.label());
  }
}
