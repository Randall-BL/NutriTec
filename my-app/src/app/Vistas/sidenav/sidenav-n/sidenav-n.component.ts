import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from "@angular/router";
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidenav-n',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './sidenav-n.component.html',
  styleUrl: './sidenav-n.component.css'
})
export class SidenavNComponent {

  constructor(private router: Router) {}

  toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
      sidebar.classList.toggle("expand");
    }
  }

}
