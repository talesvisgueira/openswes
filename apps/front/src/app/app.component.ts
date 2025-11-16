
import { Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-root',
  imports: [RouterModule,NgbModule ],
  template: '<router-outlet></router-outlet>',

})

export class AppComponent {
  title = 'swes';
}
