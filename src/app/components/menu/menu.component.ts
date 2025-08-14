import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiserviceService } from '../../Service/ApiService/apiservice.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CartComponent } from '../cart/cart.component';
import { SavecartComponent } from '../savecart/savecart.component';
import { LoaderService } from '../Loader/loader.service';
import { ProductdetailComponent } from '../productdetail/productdetail.component';
@Component({
  selector: 'app-menu',
  imports: [CommonModule, ReactiveFormsModule, CartComponent, SavecartComponent, ProductdetailComponent],
  standalone: true,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit {
  @ViewChild(CartComponent) cartComponent!: CartComponent;
  @ViewChild(ProductdetailComponent) ProductdetailComponent!: ProductdetailComponent;
  constructor(private ApiService: ApiserviceService, private LoaderService: LoaderService) { }
  ProductType = [
    { image: "icons/record-button.png", name: "Jain" },
    { image: "icons/record.png", name: "Egg" },
    { image: "icons/record-button.png", name: "Non-veg" },
    { image: "icons/record.png", name: "Veg" },

  ]
  AllProducts: any[] = [];
  Products: any[] = [];
  producttype: string = '';
  productname: string = '';
  isMenuOpen = false;
  filterCategories: any[] = [];
  SearchQuery = new FormControl();
  noResultsFound = false;
  menucolor = false;

  ngOnInit(): void {
    this.FetchMenu();
    this.instantSearch();
  }


  FetchMenu() {
    this.ApiService.GetMenu().subscribe({
      next: (response) => {
        if (response?.success) {
          this.AllProducts = response.data;
          this.Products = [...this.AllProducts];
          this.filterCategories = this.Products.map((data: any) => data.menuLabel);
        } else {
          console.error("API response was not successful:", response)
        }
      }, error: (error) => {
        console.error("Error fetching products:", error);
      },
    })
  }


  FilterProductByType(name: string) {
    this.producttype = name;
    this.LoaderService.show();
    this.ApiService.FilterProductByType(this.producttype).subscribe({
      next: (response) => {
        if (response?.success) {
          setTimeout(() => {
            this.Products = response.data;
          },);
        } else {
          console.error("API response was not successful:", response)
        }
      }, error: (error) => {
        console.error("Error fetching products:", error);
        // this.Products = [];
      },
    })
  }


  instantSearch() {
    this.SearchQuery.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()).subscribe(
        search => {
          const trimmedquery = search.trim();
          if (trimmedquery.length > 2) {
            this.SearchProduct(trimmedquery)
          } else {
            // this.FetchMenu()
            this.Products = [...this.AllProducts];
            console.log(this.Products);

            this.noResultsFound = false;
          }
        }
      )

  }

  SearchProduct(Query: string) {
    this.productname = Query;
    this.ApiService.SearchProductByname(this.productname).subscribe({
      next: (response) => {
        if (response?.success) {
          this.Products = response.data;
        } else {
          setTimeout(() => {

            this.noResultsFound = true;
          }, 1000);


          console.error("API response was not successful:", response)
        }
      }, error: (error) => {
        this.Products = [];
        this.noResultsFound = true;
        console.error("Error fetching products:", error)
      }
    })
  }

  opencart(id: string) {
    this.cartComponent?.open(id)
  }

  openProductDetails(id: string) {
    this.ProductdetailComponent?.open(id)
  }



  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    console.log("Menu toggled:", this.isMenuOpen);

  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  filterCategory(category: string) {
    this.closeMenu();
    this.Products = [...this.AllProducts];

    // setTimeout(() => {
    this.scrollToProduct(category);
    // }, 50);
  }



  scrollToProduct(productName: string) {
    const lowercaseName = productName.toLowerCase();

    for (let i = 0; i < this.AllProducts.length; i++) {
      const productGroup = this.AllProducts[i];

      const matchesLabel = productGroup.menuLabel?.toLowerCase().includes(lowercaseName);
      if (matchesLabel) {
        setTimeout(() => {
          this.scrollToSection(i);
        }, 100);
        break;
      }
    }
  }




  scrollToSection(index: number) {
    const element = document.getElementById('section-' + index);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }


}

