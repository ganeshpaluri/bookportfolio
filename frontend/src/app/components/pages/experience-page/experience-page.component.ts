import { Component } from '@angular/core';

@Component({
  selector: 'app-experience-page',
  templateUrl: './experience-page.component.html',
  styleUrls: ['./experience-page.component.css']
})
export class ExperiencePageComponent {
  experiences = [
    {
      title: 'Senior Software Developer',
      company: 'Tech Innovations Inc.',
      period: '2021 - Present',
      description: 'Leading development of enterprise applications using Angular and Spring Boot. Mentoring junior developers and implementing best practices.'
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions LLC',
      period: '2019 - 2021',
      description: 'Developed and maintained web applications, collaborating with cross-functional teams to deliver high-quality software solutions.'
    },
    {
      title: 'Junior Developer',
      company: 'StartUp Ventures',
      period: '2017 - 2019',
      description: 'Built responsive web interfaces and RESTful APIs, contributing to multiple client projects and learning agile methodologies.'
    }
  ];
}

