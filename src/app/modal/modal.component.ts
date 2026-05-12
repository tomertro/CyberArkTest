import { EventEmitter } from '@angular/core';
import { Output } from '@angular/core';
import { Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { Modal } from './modal';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnInit {

  
  @Output () onCloseEvent = new EventEmitter<boolean>();
  @ViewChild('mainDiv', { read: ElementRef, static: true }) modalWindow: ElementRef;
  @Input() content:Modal;

  constructor(private renderer:Renderer2) { }

  ngOnInit(): void {      
    this.setPosition() ;
  }

  setPosition() {
    debugger;
    this.renderer.setStyle(this.modalWindow.nativeElement, 'top', this.content.top +'px');
    //this.renderer.setStyle(this.modalWindow.nativeElement, 'left', this.content.left+'px'   );
  }
  close(){
    this.onCloseEvent.emit(true);
  }

}
