import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-testimonial-section',
  standalone: true,
  imports: [CommonModule,FormsModule,],
  templateUrl: './testimonial-section.component.html',
  styleUrl: './testimonial-section.component.css'
})
export class TestimonialSectionComponent {
  @Input() data!: {
    testimonials: Array<{ name: string; content: string; imageUrl: string }>;
  };
  @Input() readOnly = false;

  addTestimonial() {
    this.data.testimonials.push({
      name: 'New User',
      content: 'Enter testimonial...',
      imageUrl: '',
    });
  }

  removeTestimonial(index: number) {
    this.data.testimonials.splice(index, 1);
  }
}
