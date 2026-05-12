import { environment } from './../../environments/environment.prod';
import { EventEmitter, HostListener, Output, Renderer2 } from "@angular/core";
import { Directive, ElementRef, OnInit } from "@angular/core";
import { SelectedCountry } from '../country-list/selected-country';

@Directive({
    selector:'[clickAbleDiv]'
})

export class ItemDirective implements OnInit{
    
    @Output() selctedItemEvent = new EventEmitter<SelectedCountry>();
    position = {x:0.0,y:0.0};
    constructor(private elRef:ElementRef,private renderer:Renderer2){

    }
    ngOnInit(): void {
     
    }
    @HostListener("mousedown",['$event'] ) onMouseDown(event: MouseEvent){
      
        this.position.x = event.clientX;
        this.position.y = event.clientY;
    }
    @HostListener('click') onClick(eventData: Event){
        debugger;
        const country = this.elRef.nativeElement.innerText;
        const selectedCountry = { country:country,top:this.elRef.nativeElement.offsetTop -50 ,left: this.elRef.nativeElement.offsetWidth }
        this.selctedItemEvent.emit(selectedCountry);
    }
    
}