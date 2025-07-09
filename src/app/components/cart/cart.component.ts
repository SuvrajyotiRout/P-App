import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements AfterViewInit {
  sizes: any = [
    { name: "Half", size: 1 },
    { name: "Full", size: 1.5 },
    { name: "Family", size: 2 },
    { name: "Jumbo", size: 2.5 }
  ]

  @ViewChild('cart') cart!: ElementRef;
  addTocart: any;
  @Input() ProductId: string | null = null;

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      import('bootstrap').then((bootstrap) => {
        const Modal = bootstrap.Modal;
        this.addTocart = new Modal(this.cart.nativeElement)
      })
    }
  }


  open() {
    if (this.addTocart) {
      this.addTocart?.show();
    }
  }
}
