import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-bmi-calc',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './bmi-calc.component.html',
    styleUrl: './bmi-calc.component.css'
})
export class BmiCalcComponent {
    weight: string = '';
    height: string = '';
    result: number = 0;
    status: string = '';
    calculateBMI() {
        this.result = Number(this.weight) / (Number(this.height) * Number(this.height));
        if (this.result < 18)
            this.status = 'UnderWeight';
        else if (this.result >= 18 && this.result <= 25)
            this.status = 'Normal';
        else
        this.status = 'OverWeight';
    
    }
    onReset() {
        this.weight = '';
        this.height = '';
        this.result = 0;
        this.status = 'Enter Data'
    }
}

