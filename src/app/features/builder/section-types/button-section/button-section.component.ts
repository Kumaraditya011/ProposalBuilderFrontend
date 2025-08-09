import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-button-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './button-section.component.html',
  styleUrl: './button-section.component.css'

})
export class ButtonSectionComponent {
  @Input() data!: { text: string; color: string };
  @Input() readOnly = false;
}
