import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, searchOutline, closeCircleOutline, optionsOutline, addCircle, addOutline, storefrontOutline, heartOutline, personOutline, cartOutline } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonFooter, IonToolbar, CommonModule, FormsModule]
})
export class SearchPage implements OnInit {

  // ✅ ARRAY - egg products grouped in pairs (left & right per row)
  eggPairs = [
    {
      left:  { name: 'Egg Chicken Red',   detail: '4pcs , price',  price: '$1.99', image: '../../assets/icon/eggchicken red.png',       added: false },
      right: { name: 'Egg Chicken White', detail: '180g , price',  price: '$1.99', image: '../../assets/icon/egg.png',                  added: false }
    },
    {
      left:  { name: 'Egg Pasta',         detail: '30gm , price',  price: '$1.99', image: '../../assets/icon/egg pasta.png',             added: false },
      right: { name: 'Egg Noodles',       detail: '2L , price',    price: '$1.99', image: '../../assets/icon/egg noodles.png',           added: false }
    },
    {
      left:  { name: 'Mayoniese',         detail: '1l , price',    price: '$1.99', image: '../../assets/icon/mayyonise eggless.png',     added: false },
      right: { name: 'Egg Noodles',       detail: '180g , price',  price: '$1.99', image: '../../assets/icon/egg noodles img(2).png',    added: false }
    }
  ];

  constructor(private alertController: AlertController) {
    addIcons({ logoIonic, searchOutline, closeCircleOutline, optionsOutline, addCircle, addOutline, storefrontOutline, heartOutline, personOutline, cartOutline });
  }

  ngOnInit() { }

  // ✅ ALERT + DISABLED - runs when add-circle icon is clicked
  async addToCart(product: any) {
    product.added = true; // ✅ disables the icon after clicking

    const alert = await this.alertController.create({
      header: 'Added to Cart ✅',
      message: product.name + ' has been added to your cart!',
      buttons: ['OK']
    });

    await alert.present();
  }

}