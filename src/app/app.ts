import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayout } from './project/main-layout/main-layout';

@Component({
  imports: [RouterOutlet, MainLayout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
