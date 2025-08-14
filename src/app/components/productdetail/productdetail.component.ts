import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiserviceService } from '../../Service/ApiService/apiservice.service';

@Component({
  selector: 'app-productdetail',
  imports: [CommonModule],
  templateUrl: './productdetail.component.html',
  styleUrl: './productdetail.component.scss'
})
export class ProductdetailComponent implements AfterViewInit {

  constructor(private apiServie: ApiserviceService) {

  }
  @ViewChild('productModal') productModal!: ElementRef;
  productmodal: any;
  productImages: any[] = [];
  Product: any = {};
  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      import('bootstrap').then((bootstrap) => {
        const Modal = bootstrap.Modal;
        this.productmodal = new Modal(this.productModal.nativeElement);

      })
    }
  }


  open(id: string) {
    if (this.productmodal) {
      this.GetProductDetail(id)
    }
  }


  GetProductDetail(id: string) {
    this.apiServie.GetProductDetails(id).subscribe({
      next: (response) => {
        if (response.success) {
          if (response.data.image.length > 0) {

            this.productImages = [...response.data.image];
          } else {
            this.productImages = ["icons/gallery.png"]
          }
          this.Product = response.data;

          setTimeout(() => {
            this.productmodal.show();
          });


        }
      },
      error: (error) => {
        console.error('Error Getting Product:', error);

      }
    })
  }
}
