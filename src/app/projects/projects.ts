import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProjectItem {
  title: string;
  description: string;
  stack: string[];
  github: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss'],
})
export class Projects {
  readonly projects: ProjectItem[] = [
    // {
    //   title: 'Fleet / Lorry Booking System',
    //   description: 'A logistics platform for booking and managing freight transport, featuring driver management, booking workflow, and real-time status tracking.',
    //   stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'JWT'],
    //   github: 'https://github.com/sabaridurai/fleet-booking',
    // },
// {
//   title: 'Drone Fleet Management',
//   description: 'A comprehensive IoT dashboard to monitor and control registered drones. Features real-time telemetry, remote target setting, and mission controls using a responsive UI with live geospatial tracking.',
//   stack: [
//     'Angular', 'Spring Boot', 'Micro services','Docker', 'PostgreSQL', 
//     'MQTT', 'WebSocket', 'Leaflet-Map', 'Chart.js', 
//     'REST APIs', 'RBAC', 'JWT'
//   ],
//   github: 'https://github.com/sabaridurai/DroneManagement',
// },
    {
  title: 'Inspection Workflow Automation System',
  description: 'A fully dynamic inspection management system that digitizes end-to-end inspection workflows. Features include automated email notifications, report generation and delivery, and a role-based dashboard, significantly reducing manual paperwork and improving operational efficiency.   Reduced manual processing time by 60% - Handled 10,000+ inspection records - Reduced report generation time from several working days to 5 mins',
  stack: ['Angular', 'Express.js', 'Spring Boot','MariaDB', 'REST APIs', 'RBAC','PWA', 'Docker','Mail automation','chart.js','jspdf'],
  github: 'https://github.com/sabaridurai/inspectionWorkFlow',
},
{
  title: 'Employee Onboarding & Leave Management System',
  description: 'Developed a serverless application for remote employee onboarding and leave management using Firebase Realtime Database. Enabled seamless employee registration, document handling, and leave tracking with real-time updates, reducing administrative overhead and improving process efficiency.',
  stack: ['Java', 'Android (XML)', 'Firebase Realtime Database'],
  github: 'https://github.com/sabaridurai/LeaveAppPapl',
},
{
  title: 'Smart Inventory Management System',
  description: 'Developed a full-stack inventory management application to track stock levels, manage product data, and monitor sales performance through an interactive dashboard. Implemented real-time updates and efficient data handling to ensure accurate inventory tracking and improved decision-making.',
  stack: ['Angular', 'Express.js', 'REST APIs','Chart.js'],
    github: 'https://github.com/sabaridurai/inventory',
}
  ];
}