import { Component } from '@angular/core';

@Component({
  selector: 'app-projects-page',
  templateUrl: './projects-page.component.html',
  styleUrls: ['./projects-page.component.css']
})
export class ProjectsPageComponent {
  projects = [
    {
      name: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.',
      technologies: ['Angular', 'Spring Boot', 'MySQL', 'Stripe API']
    },
    {
      name: 'Task Management System',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and analytics.',
      technologies: ['Angular', 'Spring Boot', 'WebSocket', 'MongoDB']
    },
    {
      name: 'Portfolio Website',
      description: 'Interactive 3D portfolio website with book-style navigation, animations, and responsive design.',
      technologies: ['Angular', 'GSAP', 'Howler.js', 'CSS3']
    }
  ];
}

