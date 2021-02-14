import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BodyComponent } from './body/body.component';
import { FotosComponent } from './fotos/fotos.component';

const routes: Routes = [
  {
    path: '',
    component: BodyComponent,
    pathMatch: 'full',
  },
  {
    path: 'fotos',
    component: FotosComponent,
  },
  { path: '**', component: BodyComponent, redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
