import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, of } from 'rxjs';
import { ITodo } from '../modules/todo';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class TodoserviceService {

  
  private Snackb=inject(SnackbarService)
  constructor() {}

  todoArr: ITodo[] = [
    {
      todoItem: 'Angular',
      todoId: '123',
      isComplated:true
    },
    {
      todoItem: 'React JS',
      todoId: '124',
      isComplated: false
    },
    {
      todoItem: 'TypeScript',
      todoId: '125',
      isComplated: true
    },
    {
      todoItem: 'Node JS',
      todoId: '126',
      isComplated: true
    },
    {
      todoItem: 'MongoDB',
      todoId: '127',
      isComplated: false
    },
    {
      todoItem: 'Express JS',
      todoId: '128',
      isComplated: false
    }
  ];

  fetchTodos() {
    return of(this.todoArr);
  }


  addTodoPost(todoobj:ITodo){
    this.todoArr.unshift(todoobj)

    return of({
      msg:`The newTodo with Id ${todoobj.todoId} successfully!!!`

    })
  }

  editSub$= new BehaviorSubject<ITodo>({} as ITodo)

Updatepost(stdobj:ITodo){
  let getIndex=this.todoArr.findIndex(n => n.todoId === stdobj.todoId)
  this.todoArr[getIndex]=stdobj

  return of({
        msg:`The Todo Itam with Id ${stdobj.todoId} Updated SuccessFully!!`
  })
}



  Delete(std:ITodo){
    let getIndex=this.todoArr.findIndex(n =>n.todoId === std.todoId)
    this.todoArr.splice(getIndex,1)

    return of({
      msg:`The Todo Itam with Id ${std.todoId} removed Successfully`
    })
    
  }

  }
