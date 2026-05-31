import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confrime',
  templateUrl: './get-confrime.component.html',
  styleUrls: ['./get-confrime.component.scss']
})
export class GetConfrimeComponent implements OnInit {

  constructor(
    private _matRef: MatDialogRef<GetConfrimeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: string
  ) { }

  ngOnInit(): void {
  }

  onNo(): void {
    this._matRef.close(false);
  }

  onYes(): void {
    this._matRef.close(true);
  }
}