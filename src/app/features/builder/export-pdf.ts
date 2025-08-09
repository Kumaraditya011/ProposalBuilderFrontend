import htmlToPdfmake from 'html-to-pdfmake';
import pdfMakeModule from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

const pdfMake = (pdfMakeModule as any).default || pdfMakeModule;
(pdfMake as any).vfs = pdfFonts.vfs;

export class PdfExporter {
  static exportFromHtmlElement(container: HTMLElement, fileName = 'export.pdf') {
    const html = container.innerHTML;
    const pdfContent = htmlToPdfmake(html);

    const docDefinition = {
      content: pdfContent,
      defaultStyle: { font: 'Roboto' }
    };

    pdfMake.createPdf(docDefinition).download(fileName);
  }
}
