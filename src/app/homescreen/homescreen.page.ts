import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCol, IonGrid, IonList, IonRow, IonIcon, IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { register } from 'swiper/element/bundle';
register();
import { AlertController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, searchOutline, addOutline, storefrontOutline, layersOutline, heartOutline, personOutline, cartOutline } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-homescreen',
  templateUrl: './homescreen.page.html',
  styleUrls: ['./homescreen.page.scss'],
  standalone: true,
  imports: [IonContent, IonCol, IonGrid, IonRow, IonIcon, IonFooter, IonToolbar, IonList, CommonModule, FormsModule]
})
export class HomescreenPage implements OnInit {

  // ✅ ARRAY - Exclusive Offer products
  exclusiveProducts = [
    {
      name: 'Organic Bananas',
      detail: '7Pcs, Price',
      price: '$4.99',
      image: '../../assets/icon/38435-0w600h600_Organic_Banana.jpg',
      added: false
    },
    {
      name: 'Red Apple',
      detail: '1kg, Price',
      price: '$4.99',
      image: '../../assets/icon/3834f4b9c7c2628935f610ab8527d0b21e102632.png',
      added: false
    }
  ];

  // ✅ ARRAY - Best Selling products
  bestSellingProducts = [
    {
      name: 'Red Bell Pepper',
      detail: '7Pcs, Price',
      price: '$4.99',
      image: '../../assets/icon/0c425b7d8f0836dfb36395e62d0c84d6b0af4cf0.png',
      added: false
    },
    {
      name: 'Ginger',
      detail: '1kg, Price',
      price: '$4.99',
      image: '../../assets/icon/accb1df0583c96a67f2ad989598f353de49e5a14.png',
      added: false
    }
  ];

  // ✅ ARRAY - Groceries products
  groceryProducts = [
    {
      name: 'Beef Bone',
      detail: '1kg, Price',
      price: '$4.99',
      image: '../../assets/icon/8590b6a44c4e9d58d8f6ba361a423878cbabe793.png',
      added: false
    },
    {
      name: 'Chicken Broiler',
      detail: '1kg, Price',
      price: '$4.99',
      image: '../../assets/icon/3b4641394e58acfcd0a8578d8082e3afcd3ce8fd.png',
      added: false
    }
  ];

  // ✅ CHUNKS - splits each array into groups of 2 for swiper slides
  

  constructor(private alertController: AlertController) {
    addIcons({ logoIonic, searchOutline, addOutline, storefrontOutline, layersOutline, cartOutline, personOutline, heartOutline });
  }

  ngOnInit() {
    // ✅ Create chunks of 2 products per slide
 
  }

  // ✅ Helper function - splits array into chunks of given size
  
  // ✅ ALERT + DISABLED - runs when + button is clicked
  async addToCart(product: any) {
    product.added = true; // ✅ disables the button after clicking

    const alert = await this.alertController.create({
      header: 'Added to Cart ✅',
      message: product.name + ' has been added to your cart!',
      buttons: ['OK']
    });

    await alert.present();
  }
}