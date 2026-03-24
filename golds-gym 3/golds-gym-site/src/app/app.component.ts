import { Component } from '@angular/core';
import { GoldsGymLandingComponent } from './golds-gym-landing.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GoldsGymLandingComponent],
  template: `<app-golds-gym-landing></app-golds-gym-landing>`
})
export class AppComponent {}