import { Component, OnDestroy, OnInit } from '@angular/core';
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
export class Projects implements OnInit, OnDestroy {
 private particleInterval: any;
  
  readonly projects: ProjectItem[] = [
    {
      title: 'Inspection Workflow Automation System',
      description: 'A fully dynamic inspection management system that digitizes end-to-end inspection workflows. Features include automated email notifications, report generation and delivery, and a role-based dashboard, significantly reducing manual paperwork and improving operational efficiency. Reduced manual processing time by 60% - Handled 1000+ inspection records - Reduced report generation time from several working days to 5 mins',
      stack: ['Angular', 'Express.js', 'Spring Boot', 'MariaDB', 'REST APIs', 'RBAC', 'PWA', 'Docker', 'Mail automation', 'Chart.js', 'jspdf'],
      github: 'https://github.com/sabaridurai/inspectionWorkFlow',
    },
    {
      title: 'Employee Onboarding & Leave Management System',
      description: 'Developed a serverless application for remote employee onboarding and leave management using Firebase Realtime Database. Enabled seamless employee registration, document handling, and leave tracking with real-time updates, reducing administrative overhead and improving process efficiency.',
      stack: ['Java', 'Android (XML)', 'Firebase Realtime Database'],
      github: 'https://github.com/sabaridurai/LeaveAppPapl',
    },
    {
      title: 'Dynamic E-Commerce Platform for Client',
      description: 'Developed a full-stack, dynamic e-commerce platform for a client, enabling seamless online product management, customer shopping experiences, and order processing. Built a feature-rich admin dashboard for managing products, categories, inventory, orders, customers, payments, and business analytics. Implemented secure authentication, responsive UI, real-time inventory updates, and scalable REST APIs to support business growth and operational efficiency.',
      stack: ['React', 'Django', 'MySQL', 'REST APIs', 'JWT Authentication', 'Chart.js'],
      github: 'https://github.com/sabaridurai/Ecommerce'
    },
    {
      title: 'Smart Inventory Management System',
      description: 'Developed a full-stack inventory management application to track stock levels, manage product data, and monitor sales performance through an interactive dashboard. Implemented real-time updates and efficient data handling to ensure accurate inventory tracking and improved decision-making.',
      stack: ['Angular', 'Express.js', 'REST APIs', 'Chart.js'],
      github: 'https://github.com/sabaridurai/inventory',
    }
  ];

  constructor() {}

  ngOnInit(): void {
    // Add particle effects if needed
    // this.initParticles();
  }

  ngOnDestroy(): void {
    if (this.particleInterval) {
      clearInterval(this.particleInterval);
    }
  }

  // Optional: Add particle initialization
  private initParticles(): void {
    // Implementation for floating particles
  }
}