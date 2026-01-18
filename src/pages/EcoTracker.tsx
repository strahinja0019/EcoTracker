import { IonAlert, IonBadge, IonButton, IonButtons, IonCheckbox, IonContent, IonFab, IonFabButton, IonHeader, IonIcon, IonInput, IonItem, IonList, IonModal, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import React, { useState } from 'react';
import { add } from 'ionicons/icons'


const EcoTracker: React.FC = () => {
  const [checkArray, setCheckArray] = useState<boolean[]>(() => {
    let temp = localStorage.getItem("check")
    let default_value = JSON.stringify([false,false])
    var storedNames = JSON.parse(temp != null ? temp : default_value);
    return storedNames
  })

  const [namesArray, setNamesArray] = useState<string[]>(() => {
    let temp = localStorage.getItem("names")
    let default_value = JSON.stringify(["Walk instead of drive to MCAST","Plant a tree"])
    var storedNames = JSON.parse(temp != null ? temp : default_value);
    return storedNames
  })

  const [counter, setCounter] = useState<number>(() => {
    let temp = localStorage.getItem("counter")
    return (temp != null ? parseInt(temp) : 0);
  })

  const [userinp, setUserinp] = useState<string>('')
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [disable, setDisable] = useState(true)

  localStorage.setItem("counter", counter.toString())
  localStorage.setItem("names", JSON.stringify(namesArray))
  localStorage.setItem("check", JSON.stringify(checkArray))

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color='success'>
          <IonTitle color='light'> Eco Tracker <IonBadge color='warning'>{counter}</IonBadge></IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className='ion-padding'>



        <IonFab horizontal="center" vertical="bottom" slot="fixed">
          <IonFabButton color='success' onClick={() => {let buttonElement1 = document.activeElement as HTMLElement;buttonElement1.blur()/*Prevents the Blocked aria-hidden on an element because its descendant retained focus warning*/;setIsOpen(true)}}>
            <IonIcon icon={add} color='light' size='large'></IonIcon>
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={isOpen}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Add New Eco Activity</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonInput placeholder='e.g., Plant a tree' type='text' value={userinp} onIonInput={(e) => {setDisable(e.target.value==""?true:false);if (typeof (e.target.value) == "string") { setUserinp(e.target.value) } }}></IonInput>

            <div className='ion-text-end'>
              <IonButton color='medium' fill='clear' onClick={() => {setUserinp("");setDisable(true);setIsOpen(false)}}>Cancel</IonButton>
              <IonButton disabled={disable} color='primary' fill='solid'  onClick={() => { setNamesArray([...namesArray.slice(0, namesArray.length), userinp]); setUserinp(""); setCheckArray([...checkArray.slice(0, checkArray.length), false]) ;setIsOpen(false);setDisable(true)}}>Add</IonButton>

            </div>
          </IonContent>
        </IonModal>


        <IonList>
          {namesArray.map((item, index) => (
            <IonItem key={index}>
              <IonCheckbox checked={checkArray[index]} onIonChange={(e) => { (e.target as HTMLElement).blur(); if (typeof (e.detail.checked) == "boolean") { setCheckArray([...checkArray.slice(0, index), e.detail.checked, ...checkArray.slice(index + 1, checkArray.length)]) }; if (e.detail.checked) { setCounter(counter + 1) } else { setCounter(counter - 1) } }} labelPlacement="end">
                <IonText class="ion-text-wrap">{checkArray[index] ? <s>{item}</s> : item}</IonText>
              </IonCheckbox>
              <IonButton id={index.toString()} slot='end' color='warning' onClick={() =>{let buttonElement2 = document.activeElement as HTMLElement;buttonElement2.blur()/*Prevents the Blocked aria-hidden on an element because its descendant retained focus warning*/}}>Delete</IonButton>
              <IonAlert
                trigger={index.toString()}
                header="Confirm Delete"
                message="Are you sure you want to delete this item?"
                buttons={[
                  {
                    text: 'Cancel',
                    handler: () => {let buttonElement3 = document.activeElement as HTMLElement;buttonElement3.blur()/*Prevents the Blocked aria-hidden on an element because its descendant retained focus warning*/}
                  }, {
                    text: 'Delete',
                    handler: () => {let buttonElement4 = document.activeElement as HTMLElement;buttonElement4.blur()/*Prevents the Blocked aria-hidden on an element because its descendant retained focus warning*/; if (checkArray[index]) { setCounter(counter - 1) }; setNamesArray([...namesArray.slice(0, index), ...namesArray.slice(index + 1)]); setCheckArray([...checkArray.slice(0, index), ...checkArray.slice(index + 1)]) }
                  }]}
              ></IonAlert>
            </IonItem>))}
        </IonList>
      </IonContent>
    </IonPage>
  );

};

export default EcoTracker;
