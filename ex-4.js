const todos = [
  { topic: "Doing pre-work", completed: true },
  { topic: "Workout", completed: false },
  { topic: "Playing computer games", completed: true },
  { topic: "Relax", completed: false },
  { topic: "Clean the room", completed: true },
];

function getCompletedTodo(todos) {
  // Start coding here
  let taskCompleted ;
  if(todos.completed == true){
    taskCompleted = todos.completed
  }
  return taskCompleted
}

let result = todos.filter(getCompletedTodo,0)
console.log(result)
/* 
	Output:
	[
		{ topic: 'Doing pre-work', completed: true },
	  { topic: 'Playing computer games', completed: true },
	  { topic: 'Clean the room', completed: true }
	]
*/

console.log(getCompletedTodo(todos))
