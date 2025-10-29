import { Component } from '@angular/core';
import { AchivebackendService } from '../shared/achivebackend.service';
// import { NotExpr } from '@angular/compiler';

@Component({
  selector: 'app-shipment',
  standalone: true,
  imports: [],
  templateUrl: './shipment.component.html',
  styleUrl: './shipment.component.css'
})
export class ShipmentComponent {
  shipments: any;

  constructor(private api: AchivebackendService) {}
  ngOnInit() {
    this.getData();
  }
  getData() {
    this.api.getData$().subscribe({
        next: (result:any) => {
          console.log(result.data);
          this.shipments = result.data;
        },
        error: (err:any) => {console.log(err)}
      })
  }

}
