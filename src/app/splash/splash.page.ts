import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent,IonIcon,IonCol,IonGrid,IonRow} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic,cellular, wifiOutline, batteryFullOutline } from 'ionicons/icons';

@Component({
   schemas:[CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [IonContent,  CommonModule, FormsModule,IonIcon,IonCol,IonGrid,IonRow]
})
export class SplashPage implements OnInit {

  constructor() {
      addIcons({ cellular,logoIonic,wifiOutline,batteryFullOutline });
   }

  ngOnInit() {
  }

}
