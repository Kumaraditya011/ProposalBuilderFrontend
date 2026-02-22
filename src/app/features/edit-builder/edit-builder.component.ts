import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PageDataService } from '../../page-data.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CdkDragDrop, DragDropModule,moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextSectionComponent } from '../builder/section-types/text-section/text-section.component';
import { TableSectionComponent } from '../builder/section-types/table-section/table-section.component';
import { PricingSectionComponent } from '../builder/section-types/pricing-section/pricing-section.component';
import { ImageSectionComponent } from '../builder/section-types/image-section/image-section.component';
import { HeaderSectionComponent } from '../builder/section-types/header-section/header-section.component';
import { FooterSectionComponent } from '../builder/section-types/footer-section/footer-section.component';
import { DividerSectionComponent } from '../builder/section-types/divider-section/divider-section.component';
import { Modal } from 'bootstrap';
import { PagePreviewComponent } from '../builder/page-preview/page-preview.component';
import { PdfExportService } from '../builder/pdf-export.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import html2pdf from 'html2pdf.js';
@Component({
  selector: 'app-edit-builder',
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
  templateUrl: './edit-builder.component.html',
  styleUrl: './edit-builder.component.css'
})
export class EditBuilderComponent implements OnInit,AfterViewInit{
   @ViewChild('pdfContentEdit', { static: false }) pdfContentRef!: ElementRef;
    private modalInstance: Modal | null = null;
  pageData: any
  sections: any[] = [];
  pageId!: string;
  sidebarSections = [
    { type: 'header', name: 'Header Section' },
    { type: 'text', name: 'Text Section' },
    { type: 'image', name: 'Logo Section' },
    { type: 'footer', name: 'Footer Section' },
    { type: 'divider', name: 'Divider Section' },
    { type: 'table', name: 'Table Section' },
    { type: 'pricing', name: 'Pricing Section' },
  ];
  builderSections: Array<{ type: string; name: string; data: any }> = [];
  constructor(
    private pageDataService: PageDataService,
    private router: Router,
    private route: ActivatedRoute,
     private pdfExportService: PdfExportService,
  ) {}

  ngOnInit() {
    this.pageId = this.route.snapshot.paramMap.get('id')!;
    this.pageData = this.pageDataService.getPageById(this.pageId);
    console.log("edit page this.this.pageData",this.pageData);
    this.builderSections = this.pageData.sections
    
  }

  drop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(this.pageData.sections, event.previousIndex, event.currentIndex);
    } else {
      const section = event.previousContainer.data[event.previousIndex];
      this.pageData.sections.splice(event.currentIndex, 0, {
        type: section.type,
        name: section.name,
        data: this.getDefaultData(section.type),
      });
    }
  }
  getDefaultData(type: string) {
    switch (type) {
      case 'text':
        return { text: '' };
      case 'image':
        return { images: [] }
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
    this.pageData.sections.splice(index, 1);
    this.pageData.sections = [...this.pageData.sections]; // trigger change detection
  }
  // Update data of a section after editing
  updateSectionData(index: number, newData: any) {
    this.pageData.sections[index].data = newData;
    // Trigger change detection if needed
    this.pageData.sections = [...this.pageData.sections];
  }

  update() {
    console.log("this.pageData on edit save",this.pageData);
    this.pageDataService.savePage(this.pageData);
    this.router.navigate(['/dashboard']); 

  }

  saveChanges() {
    console.log("this.pageData on edit save",this.pageData);
    
    this.pageDataService.setPageData(this.pageData);
    // this.router.navigate(['/dashboard']); 
  }

  cancelEdit() {
    this.router.navigate(['/dashboard']);
  }
  goToPreview() {
    localStorage.removeItem('savedPage')
    let data = this.pageData.sections
    setTimeout(() => {
      this.pageDataService.setPageData(data);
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

  generatePdf1(): void {
    if (!this.pdfContentRef || !this.pdfContentRef.nativeElement) {
      console.error("PDF content element is not available. Cannot generate PDF.");
      return;
    }
    const content = this.pdfContentRef.nativeElement;
  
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
  
    Promise.all(loadPromises).then(() => {
      const options = {
        margin: 0, // Inches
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
  
  ngAfterViewInit() {
    console.log("editor viewinit called");
    
    if (this.pdfContentRef) {
      console.log('The element for PDF generation is now available in the DOM.');
    }
    const modalEl = document.getElementById('editPreviewModal');
    if (modalEl) {
      this.modalInstance = new Modal(modalEl);
    }
  }
  goToDashboard(){
    this.router.navigate(['/dashboard']);
  }
}
