import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  registeredUser: any = null;
  registerForm: FormGroup;

  constructor() {
    this.registerForm = new FormGroup({
      fullName: new FormControl('', [Validators.required, Validators.minLength(5)]),
      email: new FormControl('', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      mobiles: new FormArray([
        new FormControl('', [Validators.required, Validators.pattern('^01[0125][0-9]{8}$')])
      ]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', [Validators.required]),
    }, { validators: this.passwordMatchValidator });
  }

  // Task 1 Custom Validator
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  // Getters
  get fullName() { return this.registerForm.get('fullName'); }
  get email() { return this.registerForm.get('email'); }
  get mobiles() { return this.registerForm.get('mobiles') as FormArray; }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }

  // إضافة mobile جديد
  addMobile() {
    this.mobiles.push(new FormControl('', [Validators.required, Validators.pattern('^01[0125][0-9]{8}$')]));
  }

  // حذف mobile
  removeMobile(index: number) {
    this.mobiles.removeAt(index);
  }

  // Register
  register() {
    this.registeredUser = this.registerForm.getRawValue();
    this.registerForm.reset();
  }

  // Reset
  reset() {
    this.registerForm.reset();
    this.registeredUser = null;
  }
}