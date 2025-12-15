import { Component, OnInit, AfterViewInit } from '@angular/core';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {

  ngOnInit(): void {
    // Initialize AOS animations
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animations happen only once
      easing: 'ease-in-out'
    });
  }

  ngAfterViewInit(): void {
    // Refresh AOS after view initialization to catch dynamically loaded content
    AOS.refresh();
  }

}
