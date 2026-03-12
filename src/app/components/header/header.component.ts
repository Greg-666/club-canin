import {Component, HostListener, Input} from '@angular/core';
import {RouterLink, RouterModule} from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [RouterModule,],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.isScrolled = window.scrollY > 80;
  }
}
