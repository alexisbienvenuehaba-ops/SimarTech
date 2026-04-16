import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { APropos } from './a-propos/a-propos';
import { Contact } from './contact/contact';

export const routes: Routes = [
    
    //C'est lorsque quelqu'un arrive sur la page mais sans preciser où aller
    {path: '', component: Accueil},
    //C'est pour une redirection en cas d'erreur
  //  {path: '', redirectTo: "404-Page"}, 404 doit être un components
  {path: 'accueil', component: Accueil},
  {path:'a-propos', component: APropos},
  {path:'contact', component: Contact}

      

];
