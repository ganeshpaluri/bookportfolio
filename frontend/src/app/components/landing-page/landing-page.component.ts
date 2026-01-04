import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent {
  isBookOpen = false;

  openBook() {
    this.isBookOpen = true;
  }

  closeBook() {
    this.isBookOpen = false;
  }
}

