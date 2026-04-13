import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomButtonComponent } from '../ui/custom-button/custom-button.component';
import { CustomInputComponent } from '../ui/custom-input/custom-input.component';

@Component({
  selector: 'app-estimate-form',
  standalone: true,
  imports: [ReactiveFormsModule, CustomButtonComponent, CustomInputComponent],
  templateUrl: './estimate-form.component.html',
  styleUrl: './estimate-form.component.scss'
})
export class EstimateFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  readonly estimateForm = this.formBuilder.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    date: ['', Validators.required]
  });

  onFieldChange(fieldName: string, value: string): void {
    console.log(`Changed ${fieldName}:`, value);
  }

  onSubmit(): void {
    if (this.estimateForm.invalid) {
      this.estimateForm.markAllAsTouched();
      return;
    }

    const formValue = this.estimateForm.getRawValue();

    console.log({
      name: formValue.name ?? '',
      phone: formValue.phone ?? '',
      email: formValue.email ?? '',
      date: formValue.date ?? ''
    });
  }

  onSubmitButtonClick(): void {
    console.log('Submit button clicked');
  }
}
