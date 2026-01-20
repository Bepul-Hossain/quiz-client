import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: ()=>{
            return import('./home/home').then((m)=>m.Home)
        }
    },
    {
       path: 'todos',
       loadComponent:() =>{
           return import('./todos/todos').then((m)=>m.Todos)
       }, 
    },
    {
       path: 'quiz',
       loadComponent:() =>{
           return import('./quiz/quiz').then((m)=>m.Quiz)
       }, 
    },
    {
       path: 'testform',
       loadComponent:() =>{
           return import('./testform/testform').then((m)=>m.Testform)
       }, 
    }
];
