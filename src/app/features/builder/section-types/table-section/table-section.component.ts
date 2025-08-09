import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table-section.component.html',
  styleUrl: './table-section.component.css'
})
export class TableSectionComponent {
  @Input() data!: {
    title?: string;
    headers: string[];
    rows: string[][];
  };
  @Input() readOnly = false;

  addColumn() {
    this.data.headers.push('Column ' + (this.data.headers.length + 1));
    this.data.rows.forEach(row => row.push(''));
  }

  removeColumn(index: number) {
    this.data.headers.splice(index, 1);
    this.data.rows.forEach(row => row.splice(index, 1));
  }

  addRow() {
    this.data.rows.push(new Array(this.data.headers.length).fill(''));
  }

  removeRow(index: number) {
    this.data.rows.splice(index, 1);
  }
  updateHeader(value: string, index: number) {
    this.data.headers[index] = value;
  }
  trackByIndex(index: number, item: any): any {
    return index;
  }
}
