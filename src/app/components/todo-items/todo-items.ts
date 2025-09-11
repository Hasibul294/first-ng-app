import { Component, input, output } from '@angular/core';
import { TodoItems } from '../../model/todo.type';
import { HighlightCompletedTodo } from "../../directives/highlight-completed-todo";
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-todo-items',
  imports: [HighlightCompletedTodo, UpperCasePipe],
  templateUrl: './todo-items.html',
  styleUrl: './todo-items.scss'
})
export class TodoItem {
  item = input.required<TodoItems>()
  todoToggled = output<TodoItems>()

  todoClicked() {
    this.todoToggled.emit(this.item())
  }
}
