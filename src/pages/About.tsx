import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonFab, IonFabButton, IonHeader, IonIcon, IonInput, IonItem, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React,{useState} from 'react';
import {add} from 'ionicons/icons'


const About: React.FC = () => {
  
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color='success'>
          <IonTitle color='light'>Eco Tracker</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className='ion-padding'>
        <IonCard>
      <img alt="Silhouette of mountains" src="https://placehold.co/600x400" />
      <IonCardHeader>
        <IonCardTitle>About Eco Tracker</IonCardTitle>
        <IonCardSubtitle>Copyright (c) Strahinja Lilic Version 1.0.0</IonCardSubtitle>
      </IonCardHeader>

      <IonCardContent>
This application was developed as a part of a learning project at MCAST ICT Institute to explore the capabilities of lonic React. It features a simple and intuitive interface, allowing users to easily add and delete tasks related to their ecological footprint.</IonCardContent>
    </IonCard>
      </IonContent>
    </IonPage>
  );
  
};

export default About;
