import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { BookComponent } from './components/book/book.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { AboutPageComponent } from './components/pages/about-page/about-page.component';
import { ExperiencePageComponent } from './components/pages/experience-page/experience-page.component';
import { SkillsPageComponent } from './components/pages/skills-page/skills-page.component';
import { ProjectsPageComponent } from './components/pages/projects-page/projects-page.component';
import { ResumePageComponent } from './components/pages/resume-page/resume-page.component';
import { ContactPageComponent } from './components/pages/contact-page/contact-page.component';

@NgModule({
  declarations: [
    AppComponent,
    BookComponent,
    LandingPageComponent,
    AboutPageComponent,
    ExperiencePageComponent,
    SkillsPageComponent,
    ProjectsPageComponent,
    ResumePageComponent,
    ContactPageComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

