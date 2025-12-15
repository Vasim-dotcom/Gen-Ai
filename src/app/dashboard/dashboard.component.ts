import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';

//  Interfaces
interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

interface Technology {
  id: number;
  name: string;
  category: string;
  active: boolean;
  enrolled: number;
  users: User[];
  description?: string;
  icon?: string;
  usageTrend?: number[];
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  //  Mock Data Arrays
  technologies: Technology[] = [];
  filtered: Technology[] = [];
  students: any[] = [];
  summaryCards: any[] = [];
  courses: any[] = [];

  // UI Controls
  search: string = '';
  page: number = 1;
  pageSize: number = 5;
  activeTechCount: number = 0;

  //  Modal Controls
  showUsersModal: boolean = false;
  showTechModal: boolean = false;
  modalTitle: string = '';
  selectedUsers: User[] = [];
  selectedStudent: any;
  isEditMode: boolean = false;

  selectedTech: Technology = {
    id: 0,
    name: '',
    category: '',
    active: true,
    enrolled: 0,
    users: [],
    description: '',
    icon: 'bi-code'
  };

  Math = Math;
  studentDetails: any;

  ngOnInit(): void {
    const dummyUsers = (count: number): User[] =>
      Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        active: Math.random() > 0.3
      }));

    // 🎓 Mock Student Data
    this.students = [
      {
        id: 1,
        name: 'Alice Johnson',
        course: 'Machine Learning',
        email: 'alice@example.com',
        status: 'Active',
        skills: ['Python', 'TensorFlow', 'AI'],
        rating: 5
      },
      {
        id: 2,
        name: 'Bob Williams',
        course: 'Cyber Security',
        email: 'bob@example.com',
        status: 'Inactive',
        skills: ['Network Security', 'Ethical Hacking'],
        rating: 4
      },
      {
        id: 3,
        name: 'Charlie Brown',
        course: 'Web Development',
        email: 'charlie@example.com',
        status: 'Active',
        skills: ['Angular', 'TypeScript', 'Node.js'],
        rating: 5
      },
      {
        id: 4,
        name: 'Diana Smith',
        course: 'Cloud & DevOps',
        email: 'diana@example.com',
        status: 'Active',
        skills: ['AWS', 'Docker', 'CI/CD'],
        rating: 4
      },
      {
        id: 5,
        name: 'Ethan Davis',
        course: '.NET Backend Development',
        email: 'ethan@example.com',
        status: 'Active',
        skills: ['C#', 'ASP.NET Core', 'EF Core'],
        rating: 5
      }
    ];

    //  Mock Technology Data
    this.technologies = [
      {
        id: 1,
        name: 'Machine Learning',
        category: 'AI',
        active: true,
        enrolled: 120,
        users: dummyUsers(120),
        description: 'Learn ML algorithms and model deployment.',
        icon: 'bi-cpu'
      },
      {
        id: 2,
        name: 'Cloud & DevOps',
        category: 'Cloud',
        active: true,
        enrolled: 90,
        users: dummyUsers(90),
        description: 'Master CI/CD pipelines and cloud tools.',
        icon: 'bi-cloud'
      },
      {
        id: 3,
        name: 'Cyber Security',
        category: 'Security',
        active: true,
        enrolled: 110,
        users: dummyUsers(110),
        description: 'Secure networks, systems, and apps.',
        icon: 'bi-shield-lock'
      },
      {
        id: 4,
        name: 'Web Development',
        category: 'Development',
        active: true,
        enrolled: 140,
        users: dummyUsers(140),
        description: 'Build full-stack responsive applications.',
        icon: 'bi-code-slash'
      },
      {
        id: 5,
        name: '.NET Backend Development',
        category: 'Backend',
        active: true,
        enrolled: 95,
        users: dummyUsers(95),
        description: 'Learn APIs and backend logic with .NET.',
        icon: 'bi-terminal'
      }
    ];

    // 📊 Summary Cards (Mock Stats)
    this.summaryCards = [
      {
        title: 'Active Technologies',
        count: this.technologies.filter(t => t.active).length,
        icon: 'bi-lightning-charge',
        bg: 'bg-primary'
      },
      {
        title: 'Total Enrolled Users',
        count: this.totalUsers(),
        icon: 'bi-people',
        bg: 'bg-success'
      },
      {
        title: 'Active Users',
        count: this.totalActiveUsers(),
        icon: 'bi-person-check',
        bg: 'bg-info'
      },
      {
        title: 'Inactive Users',
        count: this.totalInactiveUsers(),
        icon: 'bi-person-x',
        bg: 'bg-warning'
      }
    ];

    // Courses Section (Derived + Mock)
    this.courses = [
      {
        title: 'Angular Mastery',
        desc: 'Build interactive web apps with Angular.',
        duration: '6 Weeks',
        students: 150
      },
      {
        title: '.NET Backend Developer',
        desc: 'Develop APIs and backend systems using .NET Core.',
        duration: '8 Weeks',
        students: 120
      },
      {
        title: 'AI & Machine Learning',
        desc: 'Understand and build predictive ML models.',
        duration: '10 Weeks',
        students: 180
      }
    ];

    this.filtered = [...this.technologies];
    this.updateActiveTechCount();
  }

  // Search Filter
  applyFilter(): void {
    const term = this.search.toLowerCase();
    this.filtered = this.technologies.filter(t =>
      t.name.toLowerCase().includes(term) || t.category.toLowerCase().includes(term)
    );
    this.page = 1;
  }

  //  Pagination
  pageData(): Technology[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  totalPages(): number {
    return Math.ceil(this.filtered.length / this.pageSize);
  }

  changePage(p: number) {
    if (p >= 1 && p <= this.totalPages()) this.page = p;
  }

  nextPage() {
    if (this.page < this.totalPages()) this.page++;
  }

  prevPage() {
    if (this.page > 1) this.page--;
  }

  //  Toggle Active Status
  toggleActive(tech: Technology) {
    tech.active = !tech.active;
    this.updateActiveTechCount();
    Swal.fire({
      icon: 'success',
      title: `${tech.name} is now ${tech.active ? 'Active' : 'Inactive'}`,
      timer: 1200,
      showConfirmButton: false
    });
  }

  updateActiveTechCount() {
    this.activeTechCount = this.technologies.filter(t => t.active).length;
  }

  // 👥 User Counts
  totalUsers(): number {
    return this.technologies.reduce((a, t) => a + t.enrolled, 0);
  }

  totalActiveUsers(): number {
    return this.technologies.reduce((a, t) => a + t.users.filter(u => u.active).length, 0);
  }

  totalInactiveUsers(): number {
    return this.technologies.reduce((a, t) => a + t.users.filter(u => !u.active).length, 0);
  }

  //  Delete Technology
  confirmDelete(tech: Technology) {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${tech.name}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    }).then(result => {
      if (result.isConfirmed) {
        this.technologies = this.technologies.filter(t => t.id !== tech.id);
        this.applyFilter();
        this.updateActiveTechCount();
        Swal.fire('Deleted!', `${tech.name} removed successfully.`, 'success');
      }
    });
  }

  //  Add /  Edit Technology
  openTechModal(tech?: Technology) {
    if (tech) {
      this.isEditMode = true;
      this.selectedTech = { ...tech };
      this.modalTitle = 'Edit Technology';
    } else {
      this.isEditMode = false;
      this.selectedTech = {
        id: Date.now(),
        name: '',
        category: '',
        active: true,
        enrolled: 0,
        users: [],
        description: '',
        icon: 'bi-code'
      };
      this.modalTitle = 'Add New Technology';
    }
    this.showTechModal = true;
  }

  //  Save Technology
  saveTech() {
    if (!this.selectedTech?.name || !this.selectedTech.category) {
      Swal.fire('Error', 'Please fill in all fields.', 'error');
      return;
    }

    if (this.isEditMode) {
      const index = this.technologies.findIndex(t => t.id === this.selectedTech.id);
      if (index > -1) this.technologies[index] = this.selectedTech;
      Swal.fire('Updated!', 'Technology updated successfully.', 'success');
    } else {
      this.technologies.push(this.selectedTech);
      Swal.fire('Added!', 'New technology added successfully.', 'success');
    }

    this.applyFilter();
    this.showTechModal = false;
  }

  //  Load Selected Student Details
  loadStudentDetails() {
    if (!this.selectedStudent) {
      Swal.fire('Please select a student first.');
      return;
    }

    this.studentDetails = {
      name: this.selectedStudent.name,
      training: this.selectedStudent.course,
      skills: this.selectedStudent.skills || ['Angular', '.NET', 'TypeScript'],
      rating: this.selectedStudent.rating || Math.floor(Math.random() * 5) + 1,
      status: this.selectedStudent.status
    };
  }

  //  Export CSV
  exportCSV() {
    const csvRows = [];
    csvRows.push(['ID', 'Name', 'Category', 'Active', 'Enrolled'].join(','));
    this.filtered.forEach(t =>
      csvRows.push(`${t.id},"${t.name}",${t.category},${t.active},${t.enrolled}`)
    );

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = window.URL.createObjectURL(blob);
    a.download = 'technologies.csv';
    a.click();

    Swal.fire('Success', 'CSV downloaded successfully!', 'success');
  }
}
