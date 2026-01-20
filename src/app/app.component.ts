import { Component } from '@angular/core';
import { ProjectComponent } from './project/project.component';
import { ProfileComponent } from './profile/profile.component';
import { SnakeComponent } from './snake/snake.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,          
  imports: [ProfileComponent,ProjectComponent,SnakeComponent],
})
export class AppComponent {
  title = 'Developer Portfolio';
}