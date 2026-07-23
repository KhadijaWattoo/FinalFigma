import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent,  IonList,IonIcon ,IonButton} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic,heartOutline,removeOutline,addOutline,chevronDownOutline,chevronForwardOutline,star } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [IonContent,  IonIcon ,IonButton, CommonModule, FormsModule]
})
export class ProductDetailPage implements OnInit {

  constructor() {
      addIcons({ logoIonic,heartOutline,removeOutline,addOutline,chevronDownOutline,chevronForwardOutline,star });
   }

  ngOnInit() {
  }

}
