import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-custom-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-input.component.html',
  styleUrl: './custom-input.component.scss'
})
export class CustomInputComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() inputId = '';
  @Input() autocomplete = 'off';
  @Input() control: FormControl<string | null> = new FormControl('');

  @Output() valueChange = new EventEmitter<string>();

  onInput(event: Event): void {
    const currentValue = (event.target as HTMLInputElement).value;
    this.valueChange.emit(currentValue);
  }
}
