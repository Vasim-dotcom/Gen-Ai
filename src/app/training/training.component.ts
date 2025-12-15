import { Component } from '@angular/core';

interface Week {
  title: string;
  concepts: string[];
  completion: number;
}

interface Course {
  id: string;
  name: string;
  description: string;
  icon: string; // Bootstrap Icon or custom icon
  weeks: Week[];
}

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss']
})
export class TrainingComponent {
  courses: Course[] = [
    { id: 'ml', name: 'Machine Learning', icon: 'bi-robot', description: 'Learn the fundamentals of Machine Learning.', weeks: [
      { title: 'Week 1', concepts: ['Supervised Learning', 'Regression'], completion: 40 },
      { title: 'Week 2', concepts: ['Unsupervised Learning', 'Clustering'], completion: 20 },
      { title: 'Week 3', concepts: ['Feature Engineering', 'Model Evaluation'], completion: 10 }
    ]},
    { id: 'dl', name: 'Deep Learning', icon: 'bi-braces', description: 'Dive into Neural Networks and Deep Learning.', weeks: [
      { title: 'Week 1', concepts: ['Neural Networks Basics', 'Backpropagation'], completion: 50 },
      { title: 'Week 2', concepts: ['CNN', 'Image Recognition'], completion: 30 },
      { title: 'Week 3', concepts: ['RNN', 'Sequence Modeling'], completion: 20 }
    ]},
    { id: 'nlp', name: 'NLP', icon: 'bi-chat-left-text', description: 'Natural Language Processing concepts.', weeks: [
      { title: 'Week 1', concepts: ['Text Preprocessing', 'Tokenization'], completion: 10 },
      { title: 'Week 2', concepts: ['Word Embeddings', 'Bag-of-Words'], completion: 20 },
      { title: 'Week 3', concepts: ['Sentiment Analysis', 'NER'], completion: 30 }
    ]},
    { id: 'cloud', name: 'Cloud & DevOps', icon: 'bi-cloud-arrow-up', description: 'Cloud, Docker, Kubernetes & CI/CD.', weeks: [
      { title: 'Week 1', concepts: ['Cloud Fundamentals', 'AWS Basics'], completion: 25 },
      { title: 'Week 2', concepts: ['Docker', 'Containerization'], completion: 35 },
      { title: 'Week 3', concepts: ['Kubernetes', 'CI/CD Pipelines'], completion: 15 }
    ]},
    { id: 'ds', name: 'Data Science', icon: 'bi-bar-chart', description: 'Data analysis, visualization & predictive modeling.', weeks: [
      { title: 'Week 1', concepts: ['Data Cleaning', 'EDA'], completion: 40 },
      { title: 'Week 2', concepts: ['Data Visualization', 'Matplotlib & Seaborn'], completion: 30 },
      { title: 'Week 3', concepts: ['Predictive Modeling', 'Regression & Classification'], completion: 20 }
    ]},
    { id: 'ba', name: 'Business Analyst', icon: 'bi-people', description: 'Requirements gathering & stakeholder management.', weeks: [
      { title: 'Week 1', concepts: ['Requirement Analysis', 'Business Process'], completion: 30 },
      { title: 'Week 2', concepts: ['SWOT & GAP Analysis', 'Documentation'], completion: 25 },
      { title: 'Week 3', concepts: ['Stakeholder Communication', 'Use Case Modeling'], completion: 20 }
    ]},
    { id: 'genai', name: 'Generative AI', icon: 'bi-lightning-charge', description: 'AI generation techniques like GANs and Transformers.', weeks: [
      { title: 'Week 1', concepts: ['Introduction to Generative AI', 'GANs'], completion: 15 },
      { title: 'Week 2', concepts: ['Transformers', 'Text Generation'], completion: 20 },
      { title: 'Week 3', concepts: ['Image Generation', 'DeepFakes & Ethics'], completion: 10 }
    ]},
    { id: 'cyber', name: 'Cyber Security', icon: 'bi-shield-lock', description: 'Network security, threat management & ethical hacking.', weeks: [
      { title: 'Week 1', concepts: ['Network Security', 'Firewalls & VPNs'], completion: 20 },
      { title: 'Week 2', concepts: ['Threat Detection', 'Malware Analysis'], completion: 25 },
      { title: 'Week 3', concepts: ['Penetration Testing', 'Ethical Hacking'], completion: 15 }
    ]},
    { id: 'predictive', name: 'Predictive Analysis', icon: 'bi-graph-up', description: 'Predictive modeling & forecasting techniques.', weeks: [
      { title: 'Week 1', concepts: ['Time Series Analysis', 'Trend Detection'], completion: 30 },
      { title: 'Week 2', concepts: ['Forecasting Models', 'Regression Techniques'], completion: 25 },
      { title: 'Week 3', concepts: ['Evaluation Metrics', 'Model Deployment'], completion: 20 }
    ]},
    { id: 'webapp', name: 'Web & App Development', icon: 'bi-laptop', description: 'Frontend, backend & mobile app development.', weeks: [
      { title: 'Week 1', concepts: ['HTML, CSS, JavaScript'], completion: 40 },
      { title: 'Week 2', concepts: ['Angular, React Basics'], completion: 30 },
      { title: 'Week 3', concepts: ['Backend API', 'Database Integration'], completion: 20 }
    ]}
  ];

  selectedCourse: Course | null = null;

  selectCourse(courseId: string) {
    this.selectedCourse = this.courses.find(c => c.id === courseId) || null;
  }

  getProgressColor(completion: number): string {
    if (completion >= 75) return '#28a745'; // green
    if (completion >= 50) return '#ffc107'; // yellow
    return '#dc3545'; // red
  }
}
