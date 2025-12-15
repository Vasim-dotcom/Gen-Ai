import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router'; // <-- Import Router

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  otpForm!: FormGroup;
  showOtp = false;
  generatedOtp: string = '';

  // Dummy list of registered users (replace with API call)
  registeredUsers: string[] = ['user1@gmail.com', 'testuser@aiportal.com'];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
    });
  }

  sendOtp() {
    if (this.loginForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address!',
        confirmButtonColor: '#6a11cb'
      });
      return;
    }

    const enteredEmail = this.loginForm.value.email.toLowerCase();

    // Check if user is registered
    if (!this.registeredUsers.includes(enteredEmail)) {
      Swal.fire({
        icon: 'warning',
        title: 'User Not Found',
        text: 'Please register first to login!',
        confirmButtonColor: '#f39c12',
        showCancelButton: true,
        cancelButtonText: 'Close',
        confirmButtonText: 'Go to Register'
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/register']); // Navigate to register page
        }
      });
      return;
    }

    // Simulate sending OTP
    this.generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    Swal.fire({
      icon: 'success',
      title: 'OTP Sent!',
      text: `An OTP has been sent to ${enteredEmail}`,
      confirmButtonColor: '#2575fc'
    });

    this.showOtp = true;
  }

  verifyOtp() {
    if (this.otpForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid OTP',
        text: 'Please enter a valid 6-digit OTP!',
        confirmButtonColor: '#6a11cb'
      });
      return;
    }

    if (this.otpForm.value.otp === this.generatedOtp) {
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome to the AI Portal 🚀',
        confirmButtonColor: '#2575fc'
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Incorrect OTP',
        text: 'Please check and try again.',
        confirmButtonColor: '#6a11cb'
      });
    }
  }

  // Navigate to Register page
  goToRegister() {
    this.router.navigate(['/register']);
  }
}
