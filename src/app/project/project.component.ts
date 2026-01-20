import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
@Component({
  selector: 'app-project',
  
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {
  projects = [
    { id: 1, name: 'Senior Software engineer', description: 'Development from scratch of a contract automation system for a public administration client, all within its framework. This includes a Rest service which is called from an Angular Front developed by another company.',
      tecnology:'Java • Spring (Core, MVC) • REST APIs • Multilayer Architecture • iBatis/MyBatis • Oracle • Advanced SQL • XML • FreeMarker (FTL) • JSP • HTML5 • JavaScript • Swagger • Postman • Excel Reporting • Batch Jobs • Enterprise Environments', status:'Working' , date:'July 2024 -'},
    { id: 2, name: 'Full Stack developer', description: 'Implementation of various applications for the Ministry of Justice, in addition to providing support to SIRAJ. Development of an application based on microservices.', tecnology:'Java Spring • Vue.js • Angular • JavaScript • HTML • Oracle • Liquibase • Tomcat • Git • Sonar • Agile/Scrum • JIRA • Testing',status: 'Completed', date:'January 2022 – July 2024'},
    ];
}