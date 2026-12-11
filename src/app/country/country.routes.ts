import { Routes } from "@angular/router";
import { CountryLayoutComponent } from "./layout/country-layout.component/country-layout.component";
import { ByCapitalComponent } from "./pages/by-capital-page/by-capital.component";

export const countryRoutes: Routes = [
  {
    path: '',
    component: CountryLayoutComponent,
    children: [
      {
        path: 'by-capital',
        component: ByCapitalComponent

      },
      {
        path: '**',
        redirectTo: 'by-capital',
      },
    ]
  },
];

export default countryRoutes;