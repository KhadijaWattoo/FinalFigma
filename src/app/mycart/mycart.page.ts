import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonButton, IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, closeOutline, removeOutline, addOutline, searchOutline, storefrontOutline, heartOutline, personOutline, cartOutline } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-mycart',
  templateUrl: './mycart.page.html',
  styleUrls: ['./mycart.page.scss'],
  standalone: true,
  imports: [IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonButton, IonFooter, IonToolbar, CommonModule, FormsModule]
})
export class MycartPage implements OnInit {

  // ✅ ARRAY - all cart items stored here
  cartItems = [
    {
      name:      'Bell Pepper Red',
      detail:    '1Kg , Price',
      basePrice: 4.99,
      quantity:  1,
      image:     '../../assets/icon/0c425b7d8f0836dfb36395e62d0c84d6b0af4cf0.png'
    },
    {
      name:      'Egg Chicken Red',
      detail:    '1Kg , Price',
      basePrice: 4.99,
      quantity:  1,
      image:     '../../assets/icon/eggchicken red.png'
    },
    {
      name:      'Organic Bananas',
      detail:    '1Kg , Price',
      basePrice: 4.99,
      quantity:  1,
      image:     '../../assets/icon/38435-0w600h600_Organic_Banana.jpg'
    },
    {
      name:      'Ginger',
      detail:    '1Kg , Price',
      basePrice: 4.99,
      quantity:  1,
      image:     '../../assets/icon/accb1df0583c96a67f2ad989598f353de49e5a14.png'
    }
  ];

  constructor(private alertController: AlertController) {
    addIcons({ logoIonic, closeOutline, removeOutline, addOutline, searchOutline, storefrontOutline, heartOutline, personOutline, cartOutline });
  }

  ngOnInit() { }

  // ✅ increase quantity
  increaseQty(item: any) {
    item.quantity++;
  }

  // ✅ DISABLED logic - decrease only if quantity is more than 1
  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  // ✅ ALERT - confirm before removing item from cart
  async removeItem(item: any) {
    const alert = await this.alertController.create({
      header: 'Remove Item',
      message: 'Remove ' + item.name + ' from your cart?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Remove',
          handler: () => {
            // ✅ removes item from array
            this.cartItems = this.cartItems.filter(i => i !== item);
          }
        }
      ]
    });
    await alert.present();
  }

  // ✅ calculates total price dynamically from array
  getTotalPrice(): string {
    const total = this.cartItems.reduce((sum, item) => sum + item.basePrice * item.quantity, 0);
    return total.toFixed(2);
  }

}