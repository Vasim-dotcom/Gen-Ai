import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import Swal from 'sweetalert2';
import { RegisterserviceService } from '../register/registerservice.service'; // Adjust path if needed

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private registerService: RegisterserviceService
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      fullName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern(/^[A-Za-z]+(?: [A-Za-z]+)*$/), // Only alphabets + single spaces
          this.noWhitespaceValidator
        ]
      ],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]] // 10-digit mobile
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  // ✅ Custom Validator - No leading/trailing or multiple spaces
  noWhitespaceValidator(control: AbstractControl) {
    const value = control.value || '';
    if (value.trim().length !== value.length) {
      return { whitespace: true };
    }
    if (/\s{2,}/.test(value)) {
      return { whitespace: true };
    }
    return null;
  }

  // ✅ Automatically capitalize first letter of each word
  capitalizeFullName(): void {
    const nameControl = this.f['fullName'];
    if (nameControl && nameControl.value) {
      let formatted = nameControl.value
        .toLowerCase()
        .replace(/\b\w/g, (char: string) => char.toUpperCase()) // capitalize first letter
        .replace(/\s+/g, ' ') // remove multiple spaces
        .trim();
      nameControl.setValue(formatted, { emitEvent: false });
    }
  }

  // ✅ Submit form and call backend API
  onSubmit(): void {
    this.submitted = true;

    // Capitalize name before validation
    this.capitalizeFullName();

    // Show SweetAlert2 messages for invalid Email or Mobile
    if (this.f['email'].invalid || this.f['mobile'].invalid) {
      if (this.f['email'].invalid) {
        Swal.fire({
          title: 'Invalid Email',
          text: 'Please check entered Email.',
          icon: 'error',
          background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
          color: '#fff',
          confirmButtonColor: '#e63946'
        });
        return;
      }

      if (this.f['mobile'].invalid) {
        Swal.fire({
          title: 'Invalid Mobile Number',
          text: 'Please check entered Mobile Number.',
          icon: 'error',
          background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
          color: '#fff',
          confirmButtonColor: '#e63946'
        });
        return;
      }
    }

    // Invalid Full Name Handling
    if (this.f['fullName'].invalid) {
      Swal.fire({
        title: 'Invalid Full Name',
        text: 'Full Name must contain only alphabets and spaces. No numbers, special characters, or extra spaces allowed.',
        icon: 'error',
        background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
        color: '#fff',
        confirmButtonColor: '#e63946'
      });
      return;
    }

    // General invalid form check
    if (this.registerForm.invalid) {
      Swal.fire({
        title: 'Form Invalid',
        text: 'Please correct the highlighted errors and try again.',
        icon: 'error',
        background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
        color: '#fff',
        confirmButtonColor: '#e63946'
      });
      return;
    }

    const formData = {
      fullName: this.registerForm.value.fullName,
      email: this.registerForm.value.email,
      mobile: this.registerForm.value.mobile
    };

    // Call API from RegisterserviceService
    this.registerService.registerUser(formData).subscribe({
      next: (response) => {
        Swal.fire({
          title: 'Registration Successful',
          text: `Welcome, ${this.registerForm.value.fullName}!`,
          icon: 'success',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: '#fff',
          confirmButtonColor: '#00c6ff',
          confirmButtonText: 'Continue'
        });

        this.registerForm.reset();
        this.submitted = false;
      },
      error: (error) => {
        Swal.fire({
          title: 'Registration Failed',
          text: error.error?.message || 'Something went wrong during registration.',
          icon: 'error',
          background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
          color: '#fff',
          confirmButtonColor: '#e63946'
        });
      }
    });
  }
}
  