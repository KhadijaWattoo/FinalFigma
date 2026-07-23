import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCol, IonGrid, IonList, IonRow, IonIcon } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, chevronBackOutline, optionsOutline, addCircle } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-beverages',
  templateUrl: './beverages.page.html',
  styleUrls: ['./beverages.page.scss'],
  standalone: true,
  imports: [IonContent, IonCol, IonGrid, IonList, IonRow, IonIcon, CommonModule, FormsModule]
})
export class BeveragesPage implements OnInit {

  // ✅ ARRAY - beverages grouped in pairs (left & right per row)
  beveragePairs = [
    {
      left:  { name: 'Diet Coke',             detail: '335ml , price', price: '$1.99', image: '../../assets/icon/cocke.png',          added: false },
      right: { name: 'Sprite Can',            detail: '335ml , price', price: '$1.99', image: '../../assets/icon/spritecan.png',       added: false }
    },
    {
      left:  { name: 'Apple & Grape <br> juice', detail: '335ml , price', price: '$1.99', image: '../../assets/icon/juiceapple.png',   added: false },
      right: { name: 'Orenge juice',          detail: '335ml , price', price: '$1.99', image: '../../assets/icon/ornge juice.png',     added: false }
    },
    {
      left:  { name: 'Coca cola Can',         detail: '335ml , price', price: '$1.99', image: '../../assets/icon/cocala.png',          added: false },
      right: { name: 'Pepsi Can',             detail: '335ml , price', price: '$1.99', image: '../../assets/icon/pepsi can.png',       added: false }
    }
  ];

  constructor(private alertController: AlertController) {
    addIcons({ logoIonic, chevronBackOutline, optionsOutline, addCircle });
  }

  ngOnInit() { }

  // ✅ ALERT + DISABLED - runs when add-circle icon is clicked
  async addToCart(product: any) {
    product.added = true; // ✅ disables the icon after clicking

    const alert = await this.alertController.create({
      header: 'Added to Cart ✅',
      message: product.name.replace('<br>', '') + ' has been added to your cart!',
      buttons: ['OK']
    });

    await alert.present();
  }

}