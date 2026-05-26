import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: `
    <ion-app>
      <iframe 
        src="https://wismor.com.mx/pos/login_pos.php"
        style="width:100%; height:100vh; border:none; display:block;">
      </iframe>
    </ion-app>
  `,
})
export class AppComponent {
  constructor() {}
}