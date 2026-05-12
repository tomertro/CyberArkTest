import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { CountryListComponent } from './country-list/country-list.component';
import { HttpClientModule } from '@angular/common/http';
import { ItemDirective } from './directive/item-directive';
import { ModalComponent } from './modal/modal.component';

@NgModule({
  declarations: [
    AppComponent,
    ModalComponent,
    CountryListComponent,
    ItemDirective
   
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
  ],
  exports:[ModalComponent],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
