import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic, searchOutline, addOutline, storefrontOutline, heartOutline, personOutline, cartOutline } from 'ionicons/icons';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.scss'],
  standalone: true,
  imports: [IonContent, IonList, IonIcon, IonCol, IonGrid, IonRow, IonFooter, IonToolbar, CommonModule, FormsModule]
})
export class ExplorePage implements OnInit {

  // ✅ ARRAY - all category cards stored here
  categories = [
    {
      name: 'Frash fruit <br> & Vegetables',
      image: '../../assets/icon/ca51c56fc6c319bfab3990da934ed0eb9c5ae3e7 buc.png',
      colorClass: 'ik'
    },
    {
      name: 'Cooking oil <br> & Ghee',
      image: '../../assets/icon/oil.png',
      colorClass: 'jh'
    },
    {
      name: 'Meat & Fish',
      image: '../../assets/icon/fixh.png',
      colorClass: 'ti'
    },
    {
      name: 'Bakery & snacks',
      image: '../../assets/icon/ebakry.png',
      colorClass: 'bh'
    },
    {
      name: 'Dairy & eggs',
      image: '../../assets/icon/egs.png',
      colorClass: 'bi'
    },
    {
      name: 'Beverages',
      image: '../../assets/icon/beverages.png',
      colorClass: 'hi'
    }
  ];

  constructor() {
    addIcons({ logoIonic, searchOutline, addOutline, storefrontOutline, heartOutline, personOutline, cartOutline });
  }

  ngOnInit() { }

}