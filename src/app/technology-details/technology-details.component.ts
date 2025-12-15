import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Technology {
  title: string;
  description: string;
  concepts: string[];
}

@Component({
  selector: 'app-technology-details',
  templateUrl: './technology-details.component.html',
  styleUrls: ['./technology-details.component.scss']
})
export class TechnologyDetailsComponent implements OnInit {
  techId: string = '';
  techDetails?: Technology;

  // ✅ Updated technologies with all 10 modules
  technologies: { [key: string]: Technology } = {
    'machine-learning': {
      title: 'Machine Learning',
      description:
        'Machine Learning enables systems to automatically learn and improve from experience without being explicitly programmed.',
      concepts: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Model Evaluation']
    },
    'deep-learning': {
      title: 'Deep Learning',
      description:
        'Deep Learning focuses on neural networks with many layers to analyze various data types, including text, images, and sound.',
      concepts: ['Convolutional Neural Networks', 'Recurrent Neural Networks', 'LSTM', 'GANs']
    },
    'nlp': {
      title: 'Natural Language Processing (NLP)',
      description:
        'NLP allows computers to understand, interpret, and generate human language.',
      concepts: ['Text Preprocessing', 'Tokenization', 'Sentiment Analysis', 'Chatbots']
    },
    'devops': {
      title: 'Cloud, DevOps & Automation',
      description:
        'This module integrates AI development with cloud and DevOps tools for automated, scalable, and continuous deployment workflows.',
      concepts: ['CI/CD', 'Docker', 'Kubernetes', 'Monitoring', 'Version Control']
    },
    'data-science': {
      title: 'Data Science',
      description:
        'Data Science involves collecting, processing, and analyzing large datasets to derive meaningful insights.',
      concepts: ['Data Cleaning', 'Data Visualization', 'Statistical Analysis', 'Machine Learning Pipelines']
    },
    'predictive-analytics': {
      title: 'Predictive Analytics',
      description:
        'Predictive Analytics uses AI to forecast future outcomes and trends based on historical data patterns.',
      concepts: ['Forecasting', 'Regression Models', 'Time Series Analysis', 'Trend Detection']
    },
    'web-development': {
      title: 'Web & App Development',
      description:
        'Learn to build intelligent and responsive web, mobile, and desktop applications powered by AI.',
      concepts: ['Front-end Development', 'Back-end Development', 'Mobile Apps', 'API Integration']
    },
    'cyber-security': {
      title: 'Cyber Security',
      description:
        'Cybersecurity uses AI to detect, prevent, and respond to cyber threats in real-time.',
      concepts: ['Threat Detection', 'Network Security', 'Incident Response', 'Vulnerability Analysis']
    },
    'generative-ai': {
      title: 'Generative AI',
      description:
        'Generative AI models like ChatGPT and DALL·E can generate new text, images, and code, enabling creativity with AI.',
      concepts: ['Text Generation', 'Image Generation', 'Code Generation', 'Creative AI']
    },
    'business-analyst': {
      title: 'Business Analyst',
      description:
        'Business Analysts connect business requirements with AI-driven analytics to make data-based strategic decisions.',
      concepts: ['Requirement Gathering', 'Data Analysis', 'Reporting', 'Decision Making']
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && this.technologies[id]) {
        this.techId = id;
        this.techDetails = this.technologies[id];
      } else {
        this.techDetails = {
          title: 'Technology Not Found',
          description: 'The requested technology details are unavailable.',
          concepts: []
        };
      }
    });
  }
}
