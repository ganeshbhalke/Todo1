import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { TodoserviceService } from '../../service/todoservice.service';
import { ITodo } from '../../modules/todo';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfrimeComponent } from '../get-confrime/get-confrime.component';
@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {


todoArr:Array<ITodo>=[]
private snack=inject(SnackbarService)
  private Servis=inject(TodoserviceService)
  constructor(
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {

     this.Servis.fetchTodos()
      .subscribe({

        next: (data: Array<ITodo>) => {

          this.todoArr = data;
        },

        error: (err: Error) => {

          console.log(err);
        }

      })

  }



  // onRemove(id:ITodo){

  //     this.Servis.Delete(id)
  //     this.snack.openSnackBar(`Todo with Id ${id.todoId} Removed successfull!!`)
  //   console.log(id);
  // }


  // onEdit(todoobj:ITodo){


  //   this.Servis.editSub$.next(todoobj)
  //   console.log(todoobj);
    
  // }

  onEdit(std:ITodo){
    this.Servis.editSub$.next(std)
  }

  
  fetchTodos() {

    this.Servis.fetchTodos()
      .subscribe({

        next: (data: Array<ITodo>) => {

          this.todoArr = data;
        },

        error: (err: Error) => {

          console.log(err);
        }

      })

  }

  onRemove(id:ITodo){
     let matConfig = new MatDialogConfig();

    matConfig.width = '350px';

    matConfig.disableClose = true;

    matConfig.data = `Are you sure, you want to remove todo with id ${id}`;

    let matRef = this._matDialog.open(GetConfrimeComponent, matConfig);

    matRef.afterClosed()
      .subscribe((res: boolean) => {

        if (res) {

          this.Servis.Delete(id)
            .subscribe({

              next: (data: { msg: string }) => {

                this.snack.openSnackBar(data.msg);

                this.fetchTodos();
              },

              error: (err: Error) => {

                console.log(err);
              }

            })

        }

      })
  }


}

