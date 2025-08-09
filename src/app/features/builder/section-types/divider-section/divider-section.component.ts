import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-divider-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './divider-section.component.html',
  styleUrl: './divider-section.component.css'
})
export class DividerSectionComponent {
@Input() readOnly = false;
}
