import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UIdServiceService {

  constructor() { }


  uuid(){
    return Date.now().toString()
  }
}
