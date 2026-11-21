import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Project {
  id: string;
  title: string;
  category: 'Service-Based' | 'Product-Based' | 'Automation';
  company: string;
  duration: string;
  technologies: string[];
  summary: string;
  metrics: string[];
  responsibilities: string[];
  icon: string;
  featured?: boolean;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: number; tag?: string }[];
}

export interface AnomalyItem {
  id: string;
  assetId: string;
  assetName: string;
  severity: 'Critical' | 'Warning' | 'Normal';
  metric: string;
  value: string;
  status: 'Open' | 'Acknowledged' | 'Resolved';
  timestamp: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // Theme state
  isDarkMode = signal<boolean>(false);

  // Active navigation section
  activeSection = signal<string>('hero');

  // Active interactive demo tab
  activeDemoTab = signal<'anomalies' | 'forms' | 'workflow'>('anomalies');

  // Selected project for modal or detail view
  selectedProject = signal<Project | null>(null);

  // Contact form model
  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  contactSubmitted = signal<boolean>(false);
  copyFeedback = signal<string | null>(null);

  // Interactive Demo 1: Anomaly State
  anomaliesFilter = signal<'All' | 'Critical' | 'Warning' | 'Normal'>('All');
  anomalies = signal<AnomalyItem[]>([
    {
      id: 'ANM-1042',
      assetId: 'RISER-04-SE',
      assetName: 'Deepwater Top Tension Riser',
      severity: 'Critical',
      metric: 'Strain Gauge Stress',
      value: '428 MPa (+24% above limit)',
      status: 'Open',
      timestamp: '10 mins ago'
    },
    {
      id: 'ANM-1043',
      assetId: 'PLT-GOM-A1',
      assetName: 'Main Subsea Manifold A1',
      severity: 'Warning',
      metric: 'Hydraulic Pressure Variance',
      value: '3,120 PSI (Threshold: 3,000 PSI)',
      status: 'Acknowledged',
      timestamp: '35 mins ago'
    },
    {
      id: 'ANM-1044',
      assetId: 'INSP-TUB-88',
      assetName: 'Wall Thickness Sensor 88',
      severity: 'Warning',
      metric: 'Corrosion Rate',
      value: '0.42 mm/yr (Warning level)',
      status: 'Open',
      timestamp: '2 hours ago'
    },
    {
      id: 'ANM-1045',
      assetId: 'VALVE-SS-02',
      assetName: 'Subsea Isolation Valve #2',
      severity: 'Normal',
      metric: 'Actuation Cycle Time',
      value: '4.8s (Nominal: 5.0s)',
      status: 'Resolved',
      timestamp: '4 hours ago'
    }
  ]);

  filteredAnomalies = computed(() => {
    const filter = this.anomaliesFilter();
    const list = this.anomalies();
    if (filter === 'All') return list;
    return list.filter(a => a.severity === filter);
  });

  // Interactive Demo 2: Dynamic Form State
  inspectionForm = {
    assetTag: 'AST-7829-GOM',
    componentType: 'Flexible Riser Joint',
    inspectionType: 'Ultrasonic Wall Thickness',
    readingValue: 24.8,
    inspector: 'Harini Prabhu',
    passCriteria: true,
    notes: 'No abnormal pitting observed during routine scan.'
  };
  formValidationMessage = signal<string | null>(null);

  // Interactive Demo 3: Workflow Stepper State
  leaveWorkflow = signal<{
    applicant: string;
    type: string;
    duration: string;
    currentStep: number;
    steps: { label: string; role: string; status: 'completed' | 'current' | 'pending' }[];
  }>({
    applicant: 'Harini Prabhu',
    type: 'Earned Leave',
    duration: '2 Days (Dec 12 - Dec 13)',
    currentStep: 2,
    steps: [
      { label: 'Leave Applied', role: 'Employee', status: 'completed' },
      { label: 'Manager Review', role: 'Engineering Lead', status: 'completed' },
      { label: 'HR Verification', role: 'HR Operations', status: 'current' },
      { label: 'Approved & Logged', role: 'HRMS System', status: 'pending' }
    ]
  });

  // Work Projects Data (from resume)
  projects: Project[] = [
    {
      id: 'oilfield-monitoring',
      title: 'Oilfield Asset Monitoring System (iCUE)',
      category: 'Service-Based',
      company: 'Bizmetric',
      duration: 'Aug 2024 - Present',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Angular Material', 'RxJS', 'REST APIs'],
      summary: 'Mission-critical offshore engineering platform for asset monitoring, anomaly tracking, equipment inventory, and multi-level riser visualization.',
      metrics: [
        '20+ Reusable Angular components developed',
        '25% Faster page load & API rendering',
        '100+ Production bugs & enhancements resolved'
      ],
      responsibilities: [
        'Developed 20+ reusable Angular components for real-time asset monitoring, anomaly management, inventory tracking, and critical location visualization.',
        'Designed responsive dashboards using Angular Material to improve user experience across desktop and mobile devices.',
        'Implemented hierarchical navigation enabling users to drill down through multiple asset levels (Platform → Riser → Sensor).',
        'Built dynamic forms with validations for inventory and anomaly management.',
        'Integrated RESTful APIs for seamless retrieval and updating of asset information.',
        'Optimized UI rendering and API interactions, contributing to approximately 25% faster page load performance.',
        'Collaborated with backend developers and QA teams in an Agile environment to deliver new features.',
        'Resolved 100+ production bugs and enhancement requests, improving application stability and user satisfaction.',
        'Participated in code reviews and followed clean coding best practices.'
      ],
      icon: 'precision_manufacturing',
      featured: true
    },
    {
      id: 'hr-management',
      title: 'HR Management Application',
      category: 'Product-Based',
      company: 'Bizmetric',
      duration: 'Aug 2024 - Present',
      technologies: ['React.js', 'JavaScript', 'Node.js', 'REST APIs', 'CSS3'],
      summary: 'Enterprise HRMS portal managing employee authentication, leave cycles, candidate onboarding, and document verification workflows.',
      metrics: [
        '5+ Reusable React UI components',
        'Secure multi-tier authentication',
        'Integrated multi-module REST APIs'
      ],
      responsibilities: [
        'Developed 5+ reusable React.js components for core HR management workflows.',
        'Implemented secure employee authentication and login functionality.',
        'Built Leave Management modules for leave application, approval, and tracking.',
        'Developed Company Policies module for centralized access to organizational documents.',
        'Implemented Candidate Onboarding functionality for collecting and managing employee documents.',
        'Built Background Verification workflows to track verification status and approval processes.',
        'Integrated RESTful APIs for employee, leave, onboarding, and verification modules.',
        'Improved UI responsiveness and application performance through component optimization.',
        'Collaborated with backend developers to implement end-to-end business requirements.'
      ],
      icon: 'badge',
      featured: true
    },
    {
      id: 'staff-management',
      title: 'Staff Maintenance / Management Application',
      category: 'Product-Based',
      company: 'Bizmetric',
      duration: 'Aug 2024 - Present',
      technologies: ['Angular', 'TypeScript', 'REST APIs', 'SCSS'],
      summary: 'Streamlined staff administration and directory platform with role-based permission control and automated approval workflows.',
      metrics: [
        'Role-based approval workflows',
        'Dynamic validated forms',
        'Enhanced operational workflow efficiency'
      ],
      responsibilities: [
        'Developed Angular modules for staff maintenance and employee management.',
        'Implemented role-based approval workflows and permission management.',
        'Created reusable UI components and responsive forms with validations.',
        'Improved workflow efficiency by streamlining employee data management.',
        'Collaborated with cross-functional teams to implement new business requirements.',
        'Performed debugging, testing, and production support.'
      ],
      icon: 'supervisor_account',
      featured: false
    },
    {
      id: 'automation-configuration',
      title: 'Automation & Configuration Suite',
      category: 'Automation',
      company: 'Bizmetric',
      duration: 'Aug 2024 - Present',
      technologies: ['Python', 'JavaScript', 'Oracle BICC', 'YAML', 'Shell'],
      summary: 'Automated data pipeline utilities and dynamic configuration generators reducing manual repetitive operational tasks.',
      metrics: [
        '40% Reduction in manual verification effort',
        'Automated Oracle BICC job scheduling',
        'Dynamic YAML generation via JS utilities'
      ],
      responsibilities: [
        'Developed Python automation scripts for Oracle BICC job scheduling and validation.',
        'Automated monitoring and validation processes, reducing manual effort by approximately 40%.',
        'Built JavaScript utilities to dynamically generate YAML configuration files.',
        'Improved workflow efficiency by automating repetitive operational tasks.',
        'Assisted in debugging and enhancing automation processes.'
      ],
      icon: 'terminal',
      featured: false
    }
  ];

  // Technical Skills Matrix
  skillCategories: SkillCategory[] = [
    {
      name: 'Frontend Development',
      icon: 'web',
      skills: [
        { name: 'Angular (v17 - v20)', level: 95, tag: 'Primary' },
        { name: 'React.js', level: 90, tag: 'Core' },
        { name: 'TypeScript', level: 92, tag: 'Core' },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'Angular Material', level: 92, tag: 'Component Suite' },
        { name: 'HTML5 & CSS3 / SCSS', level: 95 },
        { name: 'RxJS & Reactive State', level: 88 }
      ]
    },
    {
      name: 'Backend & APIs',
      icon: 'dns',
      skills: [
        { name: 'Node.js', level: 85, tag: 'Core Backend' },
        { name: 'REST API Integration', level: 95, tag: 'Expert' },
        { name: 'Express.js Framework', level: 82 },
        { name: 'Authentication & RBAC', level: 88 }
      ]
    },
    {
      name: 'Database & Data',
      icon: 'database',
      skills: [
        { name: 'MySQL', level: 85, tag: 'Relational DB' },
        { name: 'Database Queries & CRUD', level: 88 },
        { name: 'Data Modeling', level: 82 }
      ]
    },
    {
      name: 'Automation & Tools',
      icon: 'construction',
      skills: [
        { name: 'Git & GitHub', level: 90, tag: 'Version Control' },
        { name: 'Python Basics & Scripting', level: 80, tag: 'Automation' },
        { name: 'Oracle BICC Job Validation', level: 85 },
        { name: 'YAML & Configuration', level: 88 },
        { name: 'Agile & Scrum Workflow', level: 92 }
      ]
    }
  ];

  // Toggle Theme
  toggleTheme(): void {
    this.isDarkMode.update(dark => !dark);
    if (this.isDarkMode()) {
      document.body.classList.add('app-dark-theme');
      document.body.classList.remove('app-light-theme');
    } else {
      document.body.classList.remove('app-dark-theme');
      document.body.classList.add('app-light-theme');
    }
  }

  // Smooth scroll to section
  scrollTo(id: string): void {
    this.activeSection.set(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Copy to clipboard helper
  copyText(text: string, label: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.copyFeedback.set(`${label} copied to clipboard!`);
      setTimeout(() => this.copyFeedback.set(null), 2500);
    });
  }

  // Print resume
  printResume(): void {
    window.print();
  }

  // Interactive Demo 1 Actions
  setAnomalyFilter(filter: 'All' | 'Critical' | 'Warning' | 'Normal'): void {
    this.anomaliesFilter.set(filter);
  }

  acknowledgeAnomaly(id: string): void {
    this.anomalies.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'Open' ? 'Acknowledged' : 'Resolved' }
          : item
      )
    );
  }

  // Interactive Demo 2 Form Validate
  validateInspection(): void {
    if (this.inspectionForm.readingValue < 20) {
      this.formValidationMessage.set('⚠️ Warning: Reading is below the 20mm critical tolerance threshold!');
    } else {
      this.formValidationMessage.set('✅ Validation passed: Equipment integrity verified within normal parameters.');
    }
    setTimeout(() => this.formValidationMessage.set(null), 4000);
  }

  // Interactive Demo 3 Workflow Step
  advanceWorkflow(): void {
    this.leaveWorkflow.update(wf => {
      const nextStep = (wf.currentStep + 1) % (wf.steps.length + 1);
      const updatedSteps = wf.steps.map((s, idx) => {
        if (idx < nextStep) return { ...s, status: 'completed' as const };
        if (idx === nextStep) return { ...s, status: 'current' as const };
        return { ...s, status: 'pending' as const };
      });
      return {
        ...wf,
        currentStep: nextStep,
        steps: updatedSteps
      };
    });
  }

  // Contact form submit
  onSubmitContact(): void {
    if (!this.contactForm.email || !this.contactForm.name) return;
    this.contactSubmitted.set(true);
    // Open default email client with prefilled details
    const subject = encodeURIComponent(this.contactForm.subject || `Inquiry from ${this.contactForm.name}`);
    const body = encodeURIComponent(`Name: ${this.contactForm.name}\nEmail: ${this.contactForm.email}\n\nMessage:\n${this.contactForm.message}`);
    window.open(`mailto:harini.bharath711@gmail.com?subject=${subject}&body=${body}`, '_blank');
  }

  openProjectModal(proj: Project): void {
    this.selectedProject.set(proj);
  }

  closeProjectModal(): void {
    this.selectedProject.set(null);
  }
}
