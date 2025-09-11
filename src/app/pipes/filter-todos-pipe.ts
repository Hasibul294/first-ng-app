import { Pipe, PipeTransform } from '@angular/core';
import { TodoItems } from '../model/todo.type';

@Pipe({
  name: 'filterTodos'
})
export class FilterTodosPipe implements PipeTransform {

  transform(todos: TodoItems[], searchTerm: string): TodoItems[] {
    if (!searchTerm) {
      return todos;
    }

    const text = searchTerm.toLowerCase();
    return todos.filter(todo => todo.title.toLowerCase().includes(text))
  }

}
