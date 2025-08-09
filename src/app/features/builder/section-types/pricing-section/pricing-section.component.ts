import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pricing-section.component.html',
  styleUrl: './pricing-section.component.css'
})
export class PricingSectionComponent {
  @Input() data!: {
    title: string;
    plans: Array<{
      title: string;
      price: string;
      features: string[];
      buttonText: string;
      buttonLink: string;
    }>;
  };
  @Input() readOnly = false;
  addPlan() {
    this.data.plans.push({
      title: 'New Plan',
      price: '$0/month',
      features: ['Feature 1', 'Feature 2'],
      buttonText: 'Sign Up',
      buttonLink: '#'
    });
  }
  removePlan(index: number) {
    this.data.plans.splice(index, 1);
  }

  addFeature(planIndex: number) {
    this.data.plans[planIndex].features.push('New Feature');
  }

  removeFeature(planIndex: number, featureIndex: number) {
    this.data.plans[planIndex].features.splice(featureIndex, 1);
  }
  trackByIndex(index: number, obj: any): any {
    return index;
  }
}
