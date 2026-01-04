import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.css']
})
export class ContactPageComponent {
  contactInfo = {
    email: 'your.email@example.com',
    phone: '+1 (555) 123-4567',
    location: 'Your City, Country',
    linkedin: 'linkedin.com/in/yourprofile',
    github: 'github.com/yourusername'
  };

  onSubmit() {
    // Handle form submission
    console.log('Contact form submitted');
  }
}

