import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-image-section',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './image-section.component.html',
  styleUrl: './image-section.component.css'
  
})
export class ImageSectionComponent {
  // @Input() data: { images: string[], alignment?: 'left' | 'center' | 'right' } = { images: [], alignment: 'center' };
  // @Input() readOnly = false;
  // @Output() dataChange = new EventEmitter<typeof this.data>();

  @Input() data: { images: { src: string; alignment?: string }[] } = { images: [] };
  @Input() readOnly = false;
  @Output() dataChange = new EventEmitter<typeof this.data>();
  // get alignmentClass(): string {
  //   switch (this.data.alignment) {
  //     case 'left': return 'align-left';
  //     case 'right': return 'align-right';
  //     default: return 'align-center';
  //   }
  // }
  // onFileSelected(event: Event) {
  //   const input = event.target as HTMLInputElement;
  //   if (!input.files?.length) return;

  //   const files = Array.from(input.files);
  //   files.forEach(file => {
  //     const reader = new FileReader();
  //     reader.onload = () => {
  //       this.data.images.push(reader.result as string);
  //       this.dataChange.emit(this.data);
  //     };
  //     reader.readAsDataURL(file);
  //   });

  //   input.value = '';
  // }

  // removeImage(index: number) {
  //   this.data.images.splice(index, 1);
  //   this.dataChange.emit(this.data);
  // }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const files = Array.from(input.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        this.data.images.push({ src: reader.result as string, alignment: 'left' });
        this.dataChange.emit(this.data);
      };
      reader.readAsDataURL(file);
    });

    input.value = '';
  }

  removeImage(index: number) {
    this.data.images.splice(index, 1);
    this.dataChange.emit(this.data);
  }
  getAlignmentClass(alignment: string | undefined): string {
    switch (alignment) {
      case 'center':
        return 'align-center';
      case 'right':
        return 'align-right';
      case 'left':
      default:
        return 'align-left';
    }
  }
}
