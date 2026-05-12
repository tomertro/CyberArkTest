import { Store } from './../store';
import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { concat, fromEvent, Observable } from 'rxjs';
import { concatMap, debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { Modal } from '../modal/modal';
import { SelectedCountry } from './selected-country';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-country-list',
  templateUrl: './country-list.component.html',
  styleUrls: ['./country-list.component.css']
})
export class CountryListComponent implements OnInit,AfterViewInit {
  countries :Array<string>;
  selctedCountry:string 
  isOpen:boolean;
  modal:Modal;
  @ViewChild('input',{static:true}) inputSearch:ElementRef
  @ViewChild('win', { static: false }) modalWin:ModalComponent;
 // @ViewChild('item', { static: true }) input: ElementRef;
  constructor(private store:Store ,private renderer:Renderer2) { }

  ngAfterViewInit(): void {
     
      const result =  fromEvent<any>(this.inputSearch.nativeElement, 'keyup').pipe(      
        map(event => event.target.value),
        debounceTime(700),
        distinctUntilChanged(),
        switchMap(c => this.store.getCountries(c)));
        result.subscribe(c=> this.countries = c);
   
    }

  selectedCountry(country:SelectedCountry){
   debugger;
    this.modal = {caption:'Countries Modal',title:`Selected County:${country.country}`,top:country.top,left:country.left};
  
    
    if(this.modalWin !== undefined)
    {
      setTimeout(()=> this.modalWin.setPosition(),200);
      
    }
    setTimeout(()=>{ this.isOpen = true; },500)
     
   
  }
  closeModal(val:boolean){
    this.isOpen  = false;
  }
  ngOnInit(): void {
    
    this.store.observer.subscribe(c=> this.countries = c);
  }

}
