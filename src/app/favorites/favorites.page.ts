import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonButton, IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, chevronForwardOutline, addOutline, searchOutline, storefrontOutline, heartOutline, personOutline, cartOutline } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,
  imports: [IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonButton, IonFooter, IonToolbar, CommonModule, FormsModule]
})
export class FavoritesPage implements OnInit {

  // ✅ tracks if Add All To Cart was clicked (for disabled button)
  allAdded = false;

  // ✅ ARRAY - all favourite items stored here
  favorites = [
    {
      name:     'Sprite Can',
      detail:   '325ml, Price',
      price:    '$1.50',
      image:    '../../assets/icon/spritecan.png',
      imgClass: 'im'
    },
    {
      name:     'Diet Coke',
      detail:   '355ml, Price',
      price:    '$1.99',
      image:    '../../assets/icon/cocke.png',
      imgClass: 'iim'
    },
    {
      name:     'Apple & Grape Juice',
      detail:   '2l, Price',
      price:    '$15.50',
      image:    '../../assets/icon/juiceapple.png',
      imgClass: 'imi'
    },
    {
      name:     'Coca Cola Can',
      detail:   '325ml, Price',
      price:    '$4.99',
      image:    '../../assets/icon/cocala.png',
      imgClass: 'iim'
    },
    {
      name:     'Pepsi Can',
      detail:   '330ml, Price',
      price:    '$4.99',
      image:    '../../assets/icon/pepsi can.png',
      imgClass: 'im'
    }
  ];

  constructor(private alertController: AlertController) {
    addIcons({ logoIonic, chevronForwardOutline, addOutline, searchOutline, storefrontOutline, heartOutline, personOutline, cartOutline });
  }

  ngOnInit() { }

  // ✅ ALERT + DISABLED - runs when Add All To Cart is clicked
  async addAllToCart() {
    this.allAdded = true; // ✅ disables the button after clicking

    const alert = await this.alertController.create({
      header: 'Added to Cart ✅',
      message: 'All ' + this.favorites.length + ' items have been added to your cart!',
      buttons: ['OK']
    });

    await alert.present();
  }

}