import { Component } from '@angular/core';

@Component({
  selector: 'app-skills-page',
  templateUrl: './skills-page.component.html',
  styleUrls: ['./skills-page.component.css']
})
export class SkillsPageComponent {
  skillCategories = [
    {
      category: 'Frontend',
      skills: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'JavaScript', 'GSAP']
    },
    {
      category: 'Backend',
      skills: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'MongoDB']
    },
    {
      category: 'Tools & Others',
      skills: ['Git', 'Docker', 'AWS', 'Agile', 'CI/CD', 'Testing']
    }
  ];
}

