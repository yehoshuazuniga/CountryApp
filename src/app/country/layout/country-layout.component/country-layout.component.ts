import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CountryTopMenuComponent } from '../../components/country-top-menu.component/country-top-menu.component';

@Component({
  selector: 'app-country-layout.component',
  imports: [RouterOutlet, CountryTopMenuComponent],
    templateUrl: './country-layout.component.html',
})
export class CountryLayoutComponent {}
