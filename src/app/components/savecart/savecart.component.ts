import { Component } from '@angular/core';
import { SavecartService } from './savecart.service';
import { CommonModule } from '@angular/common';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-savecart',
  imports: [CommonModule, AsyncPipe],
  templateUrl: './savecart.component.html',
  styleUrl: './savecart.component.scss',
})
export class SavecartComponent {
  // itemCount: number = 1;
  isLoading$;
  constructor(private SavecartService: SavecartService) {
    this.isLoading$ = this.SavecartService.isLoading$;
  }

  get itemCount(): number {
    return this.SavecartService.TotalcartItms
  }
}
