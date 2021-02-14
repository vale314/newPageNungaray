import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BodyComponent } from './body/body.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { VideoComponent } from './video/video.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FotosComponent } from './fotos/fotos.component';
import { BodyFotosComponent } from './fotos/body-fotos/body-fotos.component';
import { HeaderFotosComponent } from './fotos/header-fotos/header-fotos.component';
import { TopComponent } from './fotos/body-fotos/top/top.component';

@NgModule({
  declarations: [
    AppComponent,
    BodyComponent,
    HeaderComponent,
    FooterComponent,
    VideoComponent,
    FotosComponent,
    BodyFotosComponent,
    HeaderFotosComponent,
    TopComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, NgbModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
