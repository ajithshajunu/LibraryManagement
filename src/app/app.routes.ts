import { Routes } from '@angular/router';
import { Form } from './components/form/form';
import { Table } from './components/table/table';
import { Card } from './components/card/card';

export const routes: Routes = [


    {path:'', component:Form},
    {path:'libraryform', component:Form},
    {path:'librarytable', component:Table},
    {path:'librarycard', component:Card},


];
