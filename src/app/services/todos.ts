import { inject, Injectable } from '@angular/core';
import { TodoItems } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  http = inject(HttpClient)
  todoItems: Array<TodoItems> = [{
    title: 'groceries',
    id: 1001,
    userId: 1,
    completed: false
  },
  {
    title: 'car wash',
    id: 1002,
    userId: 1,
    completed: false
  },]

  getTodos() {
    const url = `https://jsonplaceholder.typicode.com/todos`
    return this.http.get(url);
  }
}
