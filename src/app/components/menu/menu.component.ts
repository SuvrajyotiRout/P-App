import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiserviceService } from '../../Service/ApiService/apiservice.service';

@Component({
  selector: 'app-menu',
  imports: [CommonModule],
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

  ngOnInit(): void {
    this.FetchMenu();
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
}
