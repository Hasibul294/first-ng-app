import { TodoItems } from './../model/todo.type';
import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos';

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
    console.log(this.todoService.todoItems)
    this.todoItems.set(this.todoService.todoItems)
  }
}
