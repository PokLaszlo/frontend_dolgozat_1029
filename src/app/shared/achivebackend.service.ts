import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AchivebackendService {

  constructor(private http: HttpClient) {}

  getData$() {
    const url = 'http://localhost:8000/api/shipments';
    return this.http.get(url);
  }
  createData$(shipment:any) {
    const url = 'http://localhost:8000/api/shipments';
    return this.http.post(url,shipment);
  }
  updateData$(shipment:any) {
    const url = 'http://localhost:8000/api/shipments/'+shipment.id;
    return this.http.put(url,shipment);
  }
  deleteData$(id:any) {
    const url = 'http://localhost:8000/api/shipments/'+id;
    return this.http.delete(url);
  }
}
