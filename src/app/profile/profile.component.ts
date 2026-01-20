import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports:[NgOptimizedImage],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  name = 'Javier Ávila Belbel';
  role = 'Software Developer Engineer';
  location = 'Madrid, España';
  linkedinUrl = 'https://es.linkedin.com/in/javieravilabelbel';
  githubUrl = 'https://github_profile_url.com';
}