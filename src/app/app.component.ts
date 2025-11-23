import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BmiCalcComponent } from './bmi-calc/bmi-calc.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,BmiCalcComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'BMICalculatorApp';
}
