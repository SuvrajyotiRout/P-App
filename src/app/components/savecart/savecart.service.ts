import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SavecartService {

  constructor() { }
  TotalcartItms: number = 0;

  private loading = new BehaviorSubject<boolean>(false);
  isLoading$ = this.loading.asObservable();

  show(totalitems: number) {
    this.TotalcartItms = totalitems;
    this.loading.next(true);
    setTimeout(() => {
      this.hide();
    }, 4000);
  }

  hide() {
    this.loading.next(false);
  }
}
