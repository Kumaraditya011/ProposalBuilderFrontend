import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CdkDragDrop, DragDropModule,moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { TextSectionComponent } from './section-types/text-section/text-section.component';
import { TableSectionComponent } from './section-types/table-section/table-section.component';
import { PricingSectionComponent } from './section-types/pricing-section/pricing-section.component';
import { ImageSectionComponent } from './section-types/image-section/image-section.component';
import { HeaderSectionComponent } from './section-types/header-section/header-section.component';
import { FormsModule } from '@angular/forms';
import { FooterSectionComponent } from './section-types/footer-section/footer-section.component';
import { DividerSectionComponent } from './section-types/divider-section/divider-section.component';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import html2pdf from 'html2pdf.js';
// import pdfMake from 'pdfmake/build/pdfmake';
// import pdfFonts from 'pdfmake/build/vfs_fonts';

// // Correctly assign vfs
// (pdfMake as any).vfs = (pdfFonts as any).vfs || (pdfFonts as any).pdfMake?.vfs;

import { PdfExporter } from './export-pdf';
import { PdfExportService } from './pdf-export.service';
import { PagePreviewComponent } from './page-preview/page-preview.component';
declare var $: any;
import { Modal } from 'bootstrap';
import { PageDataService } from '../../page-data.service';
@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [
    DragDropModule,   
    CommonModule,
    FormsModule,
    TextSectionComponent,
    TableSectionComponent,
    PricingSectionComponent,
    ImageSectionComponent,
    HeaderSectionComponent,
    FooterSectionComponent,
    DividerSectionComponent,
    PagePreviewComponent
  ],
  templateUrl: './builder.component.html',
  styleUrl: './builder.component.css'
})
export class BuilderComponent implements AfterViewInit {
  @ViewChild('pdfContent', { static: false }) pdfContentRef!: ElementRef;
  private modalInstance: Modal | null = null;
  sidebarSections = [
    { type: 'header', name: 'Header Section' },
    { type: 'text', name: 'Text Section' },
    { type: 'image', name: 'Logo Section' },
    { type: 'footer', name: 'Footer Section' },
    { type: 'divider', name: 'Divider Section' },
    { type: 'table', name: 'Table Section' },
    { type: 'pricing', name: 'Pricing Section' },
    // { type: 'text-editor', name: 'Text Editor Section' },
    // { type: 'video', name: 'Video Section' },
    // { type: 'button', name: 'Button Section' },
    // { type: 'form', name: 'Form Section' },
    // { type: 'carousel', name: 'Carousel Section' },
    // { type: 'testimonial', name: 'Testimonial Section' },
    // { type: 'gallery', name: 'Gallery Section' },
    // { type: 'map', name: 'Map Section' },
 
  ];



  builderSections: Array<{ type: string; name: string; data: any }> = [];
  showPreview: boolean=false;
  previewData: any

  constructor(private router: Router,
    private pdfExportService: PdfExportService,
    private pageDataService: PageDataService
  ) {}
  
  drop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(this.builderSections, event.previousIndex, event.currentIndex);
    } else {
      const section = event.previousContainer.data[event.previousIndex];
      this.builderSections.splice(event.currentIndex, 0, {
        type: section.type,
        name: section.name,
        data: this.getDefaultData(section.type),
      });
    }
  }

  generateId(): string {
    return Math.random().toString(36).substring(2, 9);
  }
  getDefaultData(type: string) {
    switch (type) {
      case 'text':
        return { text: '' };
        case 'text-editor':
          return { text: '',
            alignment: 'left',
            fontSize: '16px',
            fontFamily: "'Roboto', sans-serif",
            lineHeight: '1.5'};
      case 'image':
        return { images: [] }
      case 'video':
        return { videos: [] };
      case 'button':
        return { text: 'Click me', color: '#007bff' };
        case 'header':
          return { text: 'Header Text', level: 1 };
        case 'form':
          return {
            fields: [
              { label: 'Name', type: 'text', value: '' },
              { label: 'Email', type: 'email', value: '' },
              { label: 'Phone', type: 'tel', value: '' },
              { label: 'Website', type: 'url', value: '' },
              { label: 'Address', type: 'textarea', value: '' }
            ]
          };
      case 'testimonial':
        return {
          testimonials: [
            {
              name: 'Jane Doe',
              content: 'This is the best product I’ve used!',
              imageUrl: ''
            }
          ]
        };
      case 'carousel':
      return {
        images: [
          { url: '', caption: '' }
        ]
      };
      case 'gallery':
  return {
    images: [
      { url: 'https://via.placeholder.com/150', caption: 'Sample Image' }
    ]
  };
  case 'table':
  return {
    headers: ['Header 1', 'Header 2'],
    rows: [['', ''], ['', '']]
  };
  case 'pricing':
  return {
    plans: [
      {
        title: 'Basic Plan',
        price: '$19/month',
        features: ['Feature 1', 'Feature 2'],
        buttonText: 'Sign Up',
        buttonLink: '#'
      }
    ]
  };
  case 'map':
  return {
    location: 'New York'
  };
  case 'footer':
  return {
    companyName: 'Your Company',
    links: ['Home', 'About Us', 'Contact'],
    contact: 'Email: contact@company.com\nPhone: +1 234 567 890',
    copyright: '© 2025 Your Company'
  };
  case 'divider':
        return { style: 'solid' };
      default:
        return {};
    }
  }
  removeSection(index: number) {
    this.builderSections.splice(index, 1);
    this.builderSections = [...this.builderSections]; // trigger change detection
  }
  // Update data of a section after editing
  updateSectionData(index: number, newData: any) {
    this.builderSections[index].data = newData;
    // Trigger change detection if needed
    this.builderSections = [...this.builderSections];
  }
  toggleDarkMode(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
  getPageJson() {
    console.log("this.builderSections get json",this.builderSections);
    return this.builderSections;
  }
  savePageToLocal() {
    // localStorage.removeItem("savedPage")
    const jsonData = JSON.stringify(this.getPageJson());
    // localStorage.setItem('savedPage', jsonData);
    // alert('Page saved to localStorage!');

    const page = {
      id: this.generateRandomIdString(),
      name: 'Page' + ' ' + this.generateRandomIdString(), 
      sections: this.getPageJson()
    };
    console.log("save page Data",page);
    this.pageDataService.savePage(page);
    setTimeout(() => {
      this.router.navigate(['/dashboard']); 
  }, 400);
  }
  generateRandomIdString(): string {
    return Math.floor(Math.random() * 100000)
      .toString()
      .padStart(5, '0');
  }
  goToPreview() {
    const jsonData = this.getPageJson(); //JSON.stringify(this.getPageJson());
    console.log("goToPreview", jsonData);
    
    // localStorage.setItem('savedPage', jsonData);
    this.pageDataService.setPageData(jsonData);

    setTimeout(() => {
      // $('#previewModal').modal('show')
      // $('.modal-backdrop').remove();
      // this.router.navigate(['/preview'], { state: { sections: this.getPageJson() } });
      // this.previewData = this.getPageJson();
      this.pageDataService.setPageData(jsonData);
      this.modalInstance?.show();
    }, 200);
  }
  closeModal() {
    this.modalInstance?.hide();
  }
  downloadPdf() {
    const container = this.pdfContentRef.nativeElement;
    this.pdfExportService.exportHtmlToPdf(container, 'BuilderExport.pdf');
  }
  // main function working

  // generatePdf(): void {
  //   const options = {
  //     margin:       0,
  //     filename:     'GeneratedDocument.pdf',
  //     image:        { type: 'jpeg', quality: 0.98 },
  //     html2canvas:  { scale: 2 },
  //     jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  //   };

  //   const content = this.pdfContentRef.nativeElement;
  //   console.log("content",content);
    
  //   html2pdf().from(content).set(options).save();
  // }

  generatePdf1(): void {
    const content = this.pdfContentRef.nativeElement;
    console.log(content);
  
    const images = content.querySelectorAll('img');
    const imgElements = Array.from(images) as HTMLImageElement[];
    const loadPromises = imgElements.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
    );
  
    console.log("Height:", content.offsetHeight);
console.log("Width:", content.offsetWidth);
console.log("Sections:", this.builderSections);
    Promise.all(loadPromises).then(() => {
      const options = {
        margin: 0, 
        filename: 'GeneratedDocument.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          allowTaint: false,
          scrollY: 0,
          scrollX: 0
        },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
  
      html2pdf().set(options).from(content).save();
    });
  }
  generatePdf(): void {
    const content = this.pdfContentRef.nativeElement;
  
    setTimeout(() => {
      html2canvas(content, {
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc: Document) => {
          const el = clonedDoc.getElementById('pdfContent');
          if (el) {
            el.style.position = 'relative';
            el.style.left = '0';
            el.style.top = '0';
            el.style.width = '794px';
            el.style.minHeight = '1123px';
            el.style.background = 'white';
          }
        }
      }).then((canvas) => {
        const imgData = canvas.toDataURL('image/jpeg', 0.98);
        
        console.log('Canvas w:', canvas.width, 'h:', canvas.height);
        console.log('imgData length:', imgData.length);
        console.log('imgData preview:', imgData.substring(0, 50));
  
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [794, 1123],
          hotfixes: ['px_scaling']
        });
  
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        console.log('PDF page width:', pdfWidth, 'height:', pdfHeight);
  
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('GeneratedDocument.pdf');
      });
    }, 300);
  }
  
  

  // generatePdf(): void {
  //   const content = this.pdfContentRef.nativeElement;
  
  //   // Optional: fix height to A4 page for clean rendering
  //   content.style.minHeight = '1122px';
  //   content.style.margin = '0';
  //   content.style.padding = '0';
  
  //   const options = {
  //     margin: [0, 0, 0, 0],
  //     filename: 'GeneratedDocument.pdf',
  //     image: { type: 'jpeg', quality: 0.98 },
  //     html2canvas: { scale: 2 },
  //     jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  //   };
  
  //   html2pdf().from(content).set(options).save();
  // }
  ngAfterViewInit() {
    console.log("builder component");
    
    const modalEl = document.getElementById('previewModal');
    if (modalEl) {
      this.modalInstance = new Modal(modalEl);
    }
  }
  goToDashboard(){
    this.router.navigate(['/dashboard']); 
  }
}
