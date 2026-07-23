import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent,IonList,IonCol,IonGrid,IonRow,IonButton } from '@ionic/angular/standalone';

@Component({
     schemas:[CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-onbording',
  templateUrl: './onbording.page.html',
  styleUrls: ['./onbording.page.scss'],
  standalone: true,
  imports: [IonContent ,IonList,IonCol,IonGrid,IonRow,IonButton, CommonModule, FormsModule]
})
export class OnbordingPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
