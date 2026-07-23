import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent ,IonList,IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic,bagHandleOutline,chevronForwardOutline,cardOutline,locationOutline,todayOutline,ticketOutline,notificationsOutline ,helpCircleOutline,alertCircleOutline,logOutOutline,storefrontOutline, heartOutline, personOutline, cartOutline,searchOutline,} from 'ionicons/icons';

@Component({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
  standalone: true,
  imports: [IonContent,  IonList,  CommonModule,IonButton, FormsModule]
})
export class AccountPage implements OnInit {

  constructor() { 
      addIcons({ logoIonic,bagHandleOutline,chevronForwardOutline,cardOutline,locationOutline,todayOutline,ticketOutline,notificationsOutline,helpCircleOutline,alertCircleOutline,logOutOutline,storefrontOutline,heartOutline,personOutline,cartOutline,searchOutline });
  }

  ngOnInit() {
  }

}
