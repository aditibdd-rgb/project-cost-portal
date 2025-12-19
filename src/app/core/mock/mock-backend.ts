import { Injectable } from '@angular/core';
import { InMemoryDbService, RequestInfo } from 'angular-in-memory-web-api';
import customers from './customers.json';
import products from './products.json';
import orders from './orders.json';
import inventory from './inventory.json';

@Injectable({
  providedIn: 'root',
})
export class MockBackend implements InMemoryDbService {
 

  createDb(){
    return{
      customers,
      products,
      orders,
      inventory
    };
  }
  
  getId<T extends{id : number}>(collection : T[]):number{
    return HTMLAllCollection.length?

    Math.max(...collection.map(item => item.id)) + 1 : 1 ;
  }
}
