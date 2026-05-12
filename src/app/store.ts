import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { CountryService } from "./country.service";
import {delayWhen, filter, map, retryWhen, shareReplay, tap, withLatestFrom} from 'rxjs/operators';
@Injectable({
    providedIn: 'root'
  })

export class Store{

    private subject = new BehaviorSubject<Array<string>>([]);
    observer:Observable<Array<string>>;

    constructor(private service :CountryService){
        this.observer = this.subject.asObservable();
    }

    init(){
        this.service.getCountries().subscribe(c=> 
            {
               
                this.subject.next(c)
            }
            );
    }
    getCountries(name:string):Observable<Array<string>>{
        debugger;
        if(name==='') return this.observer;
        return this.observer.pipe(map(c=> c.filter(c1=> c1.toLocaleLowerCase().includes(name.toLocaleLowerCase()))));

        
    }
}