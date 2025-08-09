import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { SafeUrlPipe } from '../../../../shared/safe-url.pipe';
import { SharedModule } from '../../../../shared/shared.module';

@Component({
  selector: 'app-video-section',
  standalone: true,
  imports: [CommonModule,FormsModule,SharedModule],
  templateUrl: './video-section.component.html',
  styleUrl: './video-section.component.css'


})
export class VideoSectionComponent {
  @Input() data: { videos: string[] } = { videos: [] };
  @Input() readOnly = false;
  @Output() dataChange = new EventEmitter<{ videos: string[] }>();

  newVideoUrl = '';

  addVideo() {
    if (this.newVideoUrl.trim()) {
      this.data.videos.push(this.newVideoUrl.trim());
      this.dataChange.emit(this.data);
      this.newVideoUrl = '';
    }
  }

  removeVideo(index: number) {
    this.data.videos.splice(index, 1);
    this.dataChange.emit(this.data);
  }
}
