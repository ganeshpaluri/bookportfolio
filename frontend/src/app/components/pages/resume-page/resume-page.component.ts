import { Component } from '@angular/core';

@Component({
  selector: 'app-resume-page',
  templateUrl: './resume-page.component.html',
  styleUrls: ['./resume-page.component.css']
})
export class ResumePageComponent {
  resumeUrl = 'assets/resume.pdf'; // Update this with your actual resume path

  downloadResume() {
    // Create a temporary link element to trigger download
    const link = document.createElement('a');
    link.href = this.resumeUrl;
    link.download = 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  viewResume() {
    window.open(this.resumeUrl, '_blank');
  }
}

