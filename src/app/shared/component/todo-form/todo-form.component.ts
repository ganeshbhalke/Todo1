import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ITodo, ITodoRes } from '../../modules/todo';
import { UIdServiceService } from '../../service/uid-service.service';
import { TodoserviceService } from '../../service/todoservice.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

@ViewChild('TodoForm')TodoForm!:NgForm
  isInEditMode:boolean=false

  private Snack=inject(SnackbarService)
  private Serid=inject(TodoserviceService)
  private UidSer=inject(UIdServiceService)
  editId!: ITodo;
  constructor() { }

  ngOnInit(): void {
    this.Serid.editSub$
    .subscribe({

      next:(data:ITodo)=>{
        this.editId=data

        if(data && data.todoId){
           this.editId=data
           this.isInEditMode=true
           this.TodoForm.form.patchValue(data)

        }
      }
    })
  }




onSubmit(){

  if(this.TodoForm.valid){
 
    let  newTodo:ITodo={
      ...this.TodoForm.value,
      todoId:this.UidSer.uuid()
    }

    this.Serid.addTodoPost(newTodo)
    .subscribe({
      next:(data:ITodoRes)=>{
        console.log(data);

    this.Snack.openSnackBar(data.msg)
    this.TodoForm.reset()
      },
      error:(err:ITodoRes)=>{
       console.log(err);
       
      }
    })
    
    

}

  }


  onupdateTodo(){
    if(this.TodoForm.valid){

      let UpdateObj:ITodo={

        ...this.TodoForm.value,
          todoId: this.editId.todoId
      }

      this.Serid.Updatepost(UpdateObj)
      .subscribe({

        next:(data:ITodoRes)=>{
          console.log(data);

          this.Snack.openSnackBar(data.msg)

          this.isInEditMode=false

          this.TodoForm.reset()
          
        },
        error:(err:ITodoRes)=>{
          console.log(err);
          
        }
      })
      
    }
  }

}






    