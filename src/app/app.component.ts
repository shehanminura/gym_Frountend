import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { initFlowbite } from 'flowbite';
import { NavComponent } from './component/nav/nav.component';
import { HomeComponent } from "./page/home/home.component";
import { FoouterComponent } from "./component/foouter/foouter.component";
import { CustomerComponent } from "./page/customer/customer.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavComponent, HomeComponent, FoouterComponent, CustomerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']  // fixed typo: styleUrl ➝ styleUrls
})
export class AppComponent implements OnInit {
  title = 'my_gym';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      initFlowbite();
    }
  }
}
