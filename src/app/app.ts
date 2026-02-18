import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 
import { Menu } from './menu/menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Menu, RouterOutlet], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}