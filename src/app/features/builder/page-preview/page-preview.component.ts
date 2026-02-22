import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextSectionComponent } from '../section-types/text-section/text-section.component';
import { TableSectionComponent } from '../section-types/table-section/table-section.component';
import { PricingSectionComponent } from '../section-types/pricing-section/pricing-section.component';
import { ImageSectionComponent } from '../section-types/image-section/image-section.component';
import { HeaderSectionComponent } from '../section-types/header-section/header-section.component';
import { ButtonSectionComponent } from '../section-types/button-section/button-section.component';
import { VideoSectionComponent } from '../section-types/video-section/video-section.component';
import { FormSectionComponent } from '../section-types/form-section/form-section.component';
import { CarouselSectionComponent } from '../section-types/carousel-section/carousel-section.component';
import { TestimonialSectionComponent } from '../section-types/testimonial-section/testimonial-section.component';
import { MapSectionComponent } from '../section-types/map-section/map-section.component';
import { GallerySectionComponent } from '../section-types/gallery-section/gallery-section.component';
import { FooterSectionComponent } from '../section-types/footer-section/footer-section.component';
import { DividerSectionComponent } from '../section-types/divider-section/divider-section.component';
import { PageDataService } from '../../../page-data.service';

@Component({
  selector: 'app-page-preview',
  standalone: true,
  imports: [  CommonModule,
      FormsModule,
      TextSectionComponent,
      TableSectionComponent,
      PricingSectionComponent,
      ImageSectionComponent,
      HeaderSectionComponent,
      VideoSectionComponent,
      ButtonSectionComponent,
      FormSectionComponent,
      CarouselSectionComponent,
      TestimonialSectionComponent,
      MapSectionComponent,
      GallerySectionComponent,
      FooterSectionComponent,
      DividerSectionComponent],
  templateUrl: './page-preview.component.html',
  styleUrl: './page-preview.component.css'
})
export class PagePreviewComponent implements OnInit,OnChanges{
  sections: any[] = [];
  @Input() calledFrom:any
  @Input() data: any;
  pageId:any='';
  constructor(private router: Router,
    private pageDataService: PageDataService,
    private route: ActivatedRoute,
  ) {}
  ngOnInit(): void {
    // const nav = this.router.getCurrentNavigation();
    // this.sections = nav?.extras?.state?.['sections'] || [];
    // const savedPage = localStorage.getItem('savedPage');
    // let data: any = savedPage ? JSON.parse(savedPage) : [];
    // this.sections = data
    // console.log("preview logs",this.sections );
    console.log("calledFrom",this.calledFrom);
    if(this.calledFrom!=undefined){
      this.pageDataService.pageData$.subscribe(data => {
        if(data){
          this.sections = data;
        }else{
          this.sections = []
        }
        console.log("this.sections on modal",this.sections);
        
      });
    }else{
      this.pageId = this.route.snapshot.paramMap.get('id')!;
      let pageData = this.pageDataService.getPageById(this.pageId);
      this.sections = pageData.sections
      console.log("this.sections",this.sections);
      
    }
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log("onchanges called on preview page");
    // if (changes['data'] && this.data) {
    //   this.sections = this.data
    // }
  }
  goToBuilder(){
    this.router.navigate(['/builder']);
  }
  goToDashBoard(){
    this.router.navigate(['/dashboard']);
  }
}
