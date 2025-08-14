import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './components/menu/menu.component';
import { LoaderComponent } from './components/Loader/loader.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Holla';
}
