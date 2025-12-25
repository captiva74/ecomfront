import { Routes } from '@angular/router';
import { ItemMasterComponent } from './component/item-master/item-master.component';

export const routes: Routes = [
    {path: '', component: ItemMasterComponent},
    {path: 'itemMaster', component: ItemMasterComponent}
];
