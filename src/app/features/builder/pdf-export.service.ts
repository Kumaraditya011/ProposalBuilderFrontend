import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PdfExportService {

  constructor(private http: HttpClient) {}

  exportHtmlToPdf(containerElement: HTMLElement, fileName: string = 'export.pdf') {
    const htmlContent = this.getHtmlWithStyles(containerElement);

    this.http.post('https://68f8-49-207-209-218.ngrok-free.app/api/pdf/generate-pdf', { html: htmlContent },  { responseType: 'blob' })
    .subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'BuilderExport.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  private getHtmlWithStyles(container: HTMLElement): string {
    const styles = Array.from(document.styleSheets)
      .map((styleSheet: any) => {
        try {
          return Array.from(styleSheet.cssRules)
            .map((rule: any) => rule.cssText)
            .join('');
        } catch (e) {
          return ''; // Skip cross-origin stylesheets
        }
      })
      .join('');

    const inlineStyles = `<style>${styles}</style>`;
    const bodyContent = container.innerHTML;

    return `
      <html>
        <head>
          <meta charset="utf-8">
          ${inlineStyles}
        </head>
        <body style="background: white; color: black; padding: 2rem;">
          ${bodyContent}
        </body>
      </html>
    `;
  }
}
