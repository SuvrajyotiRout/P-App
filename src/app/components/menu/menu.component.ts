import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiserviceService } from '../../Service/ApiService/apiservice.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { debounceTime, distinctUntilChanged } from 'rxjs';
@Component({
  selector: 'app-menu',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit {
  constructor(private ApiService: ApiserviceService) { }
  ProductType = [
    { image: "icons/record-button.png", name: "Jain" },
    { image: "icons/record.png", name: "Egg" },
    { image: "icons/record-button.png", name: "Non-veg" },
    { image: "icons/record.png", name: "Veg" },

  ]
  Products: any[] = [];
  producttype: string = '';
  productname: string = '';
  SearchQuery = new FormControl();
  ngOnInit(): void {
    this.FetchMenu();
    this.instantSearch();
  }

  FetchMenu() {
    this.ApiService.GetMenu().subscribe({
      next: (response) => {
        if (response?.success) {
          this.Products = response.data;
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
    this.ApiService.FilterProductByType(this.producttype).subscribe({
      next: (response) => {
        if (response?.success) {
          this.Products = response.data;
        } else {
          console.error("API response was not successful:", response)
        }
      }, error: (error) => {
        console.error("Error fetching products:", error);
      },
    })
  }


  instantSearch() {
    this.SearchQuery.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()).subscribe(
        search => {
          const trimmedquery = search.trim();
          if (trimmedquery.length > 1) {
            this.SearchProduct(trimmedquery)
          } else {
            this.FetchMenu()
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
          console.error("API response was not successful:", response)

        }
      }, error: (error) => {
        console.error("Error fetching products:", error)
      }
    })
  }

}
