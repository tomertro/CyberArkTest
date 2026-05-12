import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private api = `assets/countries.json`
  constructor(private http: HttpClient) { }

  getCountries():Observable<Array<string>>{
   
    const result = this.http.get<Array<string>>(this.api);
    return result;
  }
}
