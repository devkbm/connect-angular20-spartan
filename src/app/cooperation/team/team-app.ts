import { Component, signal } from '@angular/core';

import { PageHeaderComponent } from "src/app/core/page/page-header.component";

@Component({
  selector: 'app-team',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header></app-page-header>
  `
})
export class TeamApp {

}
