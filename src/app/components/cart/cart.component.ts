import { AfterViewInit, Component, ElementRef, Input, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiserviceService } from '../../Service/ApiService/apiservice.service';
import { SavecartService } from '../savecart/savecart.service';
@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements AfterViewInit {
  // sizes: any = [
  //   { name: "Half", size: 1, Price: null },
  //   { name: "Full", size: 1.5, Price: null },
  //   { name: "Family", size: 2, Price: null },
  //   { name: "Jumbo", size: 2.5, Price: null }
  // ]

  sizes: any[] = [];
  ProductAddons: [] = [];
  hasSizes: boolean = false;
  hasProductAddon: boolean = false;
  selectedSize: any = null;
  addonEgg: any = null;
  @ViewChild('cart') cart!: ElementRef;
  addTocart: any;
  ProductData: any[] = [];
  ProductName: string = '';
  Addons: any[] = [];
  allSearchAddons: any[] = [];
  CalculateselectedAddons: any[] = [];
  quantity: number = 1;
  finalPrice: number = 0
  totalAddonPrice: number = 0;
  @Input() ProductId: string | null = null;
  isLoading = false;

  constructor(private apiService: ApiserviceService, private SavecartService: SavecartService) { }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      import('bootstrap').then((bootstrap) => {
        const Modal = bootstrap.Modal;
        this.addTocart = new Modal(this.cart.nativeElement)
      })
    }

  }





  open(id: string) {
    this.ProductId = id
    if (this.addTocart) {
      // this.addTocart?.show();
      this.GetProduct(this.ProductId);
    }
  }

  GetProduct(Pid: string) {

    this.apiService.GetProductById(Pid).subscribe({
      next: (response) => {
        if (response.success) {
          console.log(response.data);
          this.sizes = [...response.data.variants];

          this.hasSizes = this.sizes.length > 0;


          // this.ProductAddons = response.data.ProductAddon;
          // this.ProductAddons = response.data.ProductAddon.map((data: any) => [...data.SelectedAddon]).flat();
          this.ProductAddons = response.data.ProductAddon.flatMap((data: any) => data.SelectedAddon);
          this.hasProductAddon = this.ProductAddons.length > 0;
          console.log(this.sizes);
          console.log(this.ProductAddons);

          if (this.hasSizes || this.hasProductAddon) {
            setTimeout(() => this.addTocart?.show());
          }
          if (this.hasProductAddon && !this.hasSizes) {
            this.Displayaddons(this.ProductAddons)
            // this.finalPrice = response.data.costumerPrice;
            this.basePrice = response.data.costumerPrice;


          } else if (this.hasSizes) {
            this.basePrice = 0
          }

          this.ProductName = response.data.ProductName;
          // if (this.sizes.length > 0) {
          // }
          // this.AssigningProductValue(response.data)
        }
      },
      error: (error) => {
        console.error('Error Getting Product:', error);

      }
    })
  }

  // AssigningProductValue(data: any) {
  //   if (data) {
  //     this.ProductName = data.ProductName;
  //     this.sizes.forEach((s: any) => {
  //       s.Price = (s.size * data.costumerPrice).toFixed(2)
  //     })

  //     this.allSearchAddons = data.Addons.flatMap((addon: any) =>
  //       Array.isArray(addon.SearchAddon) ? addon.SearchAddon : []
  //     );
  //     console.log(this.allSearchAddons);
  //   }

  // }

  onAddonChange(addon: any) {
    // console.log('Add-on changed:', addon.SearchAddonName, 'Selected:', addon.selected);
    // this.CalculateselectedAddons.push(addon.selected)
    this.calculateFinalPrice();
    console.log(addon);


  }

  onSizeChange(event: any) {
    // this.Displayaddons([])
    this.selectedSize = event;
    console.log('Selected Size:', event);
    this.calculateFinalPrice();
    // this.finalPrice = event.CostumerPrice;
    // console.log(this.finalPrice);

    this.Displayaddons(event.addons || []);

  }


  Displayaddons(addons: []) {

    this.allSearchAddons = addons;
  }


  // calculateFinalPrice() {
  //   const basePrice = this.selectedSize ? parseFloat(this.selectedSize.CostumerPrice) : 0;

  //   const selectedAddons = this.selectedSize?.addons?.filter((a: any) => a.selected) || []
  //   // const addonPrice = this.allSearchAddons
  //   //   .filter(a => a.selected)
  //   //   .reduce((acc, curr) => acc + parseFloat(curr.Price || 0), 0);

  //   const addonPrice = selectedAddons.reduce((sum: number, Addon: any) => {
  //     return sum + parseFloat(Addon.Price || 0)
  //   }, 0)
  //   console.log(addonPrice, "in cal");


  //   this.totalAddonPrice = addonPrice;
  //   this.finalPrice = (basePrice + addonPrice) * this.quantity;
  //   console.log(this.finalPrice);

  // }

  // addons = 



  basePrice: number = 0;
  calculateFinalPrice() {
    let addonPrice = 0;

    if (this.selectedSize) {
      this.basePrice = parseFloat(this.selectedSize.CostumerPrice) || 0;

      const selectedAddons = this.selectedSize.addons?.filter((a: any) => a.selected) || [];
      addonPrice = selectedAddons.reduce((sum: number, addon: any) => sum + parseFloat(addon.Price || 0), 0);
    }
    else if (!this.hasSizes && this.hasProductAddon) {
      const selectedGlobalAddons = this.allSearchAddons.filter((a: any) => a.selected);
      addonPrice = selectedGlobalAddons.reduce((sum: number, addon: any) => sum + parseFloat(addon.Price || 0), 0);
    }
    this.totalAddonPrice = addonPrice;
    this.finalPrice = (this.basePrice + addonPrice) * this.quantity;
  }

  AddtoCart() {
    const selectedAddons = this.allSearchAddons
      .filter(addon => addon.selected)
      .map(addon => ({
        addonId: addon._id,
        addonPrice: parseFloat(addon.Price)
      }));


    const payload = {
      product: this.ProductId,
      variant: this.selectedSize ? this.selectedSize._id : null,
      productcount: this.quantity,
      addons: selectedAddons || []
    };

    console.log(payload);


    this.apiService.AddToCart(payload).subscribe({
      next: (response) => {
        if (response.success) {
          this.isLoading = true;
          console.log(response.meta.totalItem);

          setTimeout(() => {

            this.closeModal();
            this.isLoading = false;
          }, 2000);
          console.log("Add to Cart");
          this.SavecartService.show(response.meta.totalItem)
        }
      }, error: (error) => {
        console.error('Error adding to cart:', error);

      }
    })
  }


  closeModal() {
    this.quantity = 1;
    this.finalPrice = 0;
    this.selectedSize = null;
    this.addTocart?.hide();
    this.sizes = [];
    this.allSearchAddons = [];
  }

  incrementQty() {
    this.quantity++
    this.calculateFinalPrice()
  }
  decrementQty() {
    if (this.quantity > 1) {
      this.quantity--
      this.calculateFinalPrice()
    }

  }

}
