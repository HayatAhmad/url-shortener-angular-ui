import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../../shared/components/header/header';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

@Component({
  imports: [Header, Sidebar, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  ngOnInit():void{
    console.log('MainLayout initialized');
  }

  ngOnDestroy():void{
    console.log('MainLayout destroyed');
  }
}
