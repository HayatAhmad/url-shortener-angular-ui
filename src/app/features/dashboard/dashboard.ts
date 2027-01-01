import { Component, inject } from '@angular/core';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { UrlService } from '../urls/services/url';
import { UrlCreate } from '../urls/url-create/url-create';
@Component({
  imports: [StatCard, UrlCreate],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})

export class Dashboard {

  private readonly urlService = inject(UrlService);

  readonly totalLinks = this.urlService.totalLinks;
  readonly totalClicks = this.urlService.totalClicks;
  readonly activeLinks = this.urlService.activeLinks;
  readonly inactiveLinks = this.urlService.inactiveLinks;

  title = 'Dashboard';

  refresh(): void {
    this.urlService.createLink();
  }

  onCardSelected(label: String): void {
    console.log('Selected card:', label);
  }
 
}
