import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery-section.component.html',
  styleUrl: './gallery-section.component.css'
})
export class GallerySectionComponent {
  @Input() data!: {
    images: Array<{ url: string; caption: string }>;
  };
  @Input() readOnly = false;

  addImage() {
    this.data.images.push({
      url: '',
      caption: ''
    });
  }

  removeImage(index: number) {
    this.data.images.splice(index, 1);
  }
}
