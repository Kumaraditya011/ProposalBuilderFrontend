import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-map-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './map-section.component.html',
  styleUrl: './map-section.component.css'
})
export class MapSectionComponent {
  @Input() data!: {
    location: string;
  };
  @Input() readOnly = false;
  constructor(private sanitizer: DomSanitizer) {}
  // get mapUrl(): string {
  //   const query = encodeURIComponent(this.data.location || 'New York');
  //   return `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${query}`;
  // }

  get mapUrl(): SafeResourceUrl | null {
    if (!this.data.location) return null;
    const query = encodeURIComponent(this.data.location.trim());
    const url = `https://www.google.com/maps?q=${query}&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
