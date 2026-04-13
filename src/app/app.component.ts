import { Component } from '@angular/core';
import { EstimateFormComponent } from './components/estimate-form/estimate-form.component';

@Component({
  selector: 'app-root',
  imports: [EstimateFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
