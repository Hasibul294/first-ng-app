import { TodoItems } from './../model/todo.type';
import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss'
})
export class Todos implements OnInit {
  todoService = inject(TodosService);
  todoItems = signal<Array<TodoItems>>([])

  ngOnInit(): void {
    this.todoService.getTodos()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((todos) => {
        this.todoItems.set(todos)
      })
  }
}
