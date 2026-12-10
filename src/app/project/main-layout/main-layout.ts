import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ScrollTopModule } from 'primeng/scrolltop';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ScrollTopModule],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  isSidebarOpen = signal<boolean>(false);

  Title = [
    { name: 'Overview', icon: 'pi pi-home', route: 'Overveiw' },
    { name: 'Markets', icon: 'pi pi-chart-line', route: 'Markets' },
    { name: 'Crypto', icon: 'pi pi-bitcoin', route: 'Crypto' },
    { name: 'Weather', icon: 'pi pi-cloud', route: 'Weather' },
    { name: 'News', icon: 'pi pi-globe', route: 'News' },
  ];

  toggleSidebar() {
    this.isSidebarOpen.update((value) => !value);
  }

  closeSidebar() {
    this.isSidebarOpen.set(false);
  }
}
