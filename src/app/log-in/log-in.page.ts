import { Component,OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent,IonList,IonCol,IonGrid,IonRow,IonInput,IonButton} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic,batteryFullOutline,wifiOutline,cellularOutline,eyeOffOutline } from 'ionicons/icons';

@Component({
   schemas:[CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-log-in',
  templateUrl: './log-in.page.html',
  styleUrls: ['./log-in.page.scss'],
  standalone: true,
  imports: [IonContent,IonCol,IonGrid,IonList,IonRow,IonInput,  CommonModule, FormsModule,IonList,IonButton]
})
export class LogInPage implements OnInit {

  constructor() { 
    addIcons({ logoIonic,batteryFullOutline,wifiOutline,cellularOutline,eyeOffOutline });
  }

  ngOnInit() {
  }

}
