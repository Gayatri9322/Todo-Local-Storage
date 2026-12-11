const cl=console.log;

const todoForm=document.getElementById('todoForm');
const todoItemControl=document.getElementById('todoItemControl');
const todosContainer=document.getElementById('todosContainer');
const isCompletedControl=document.getElementById('isCompletedControl');
const addTodoBtn=document.getElementById('addTodoBtn');
const updateTodoBtn=document.getElementById('updateTodoBtn');
const addTaskTitle=document.getElementById('addTaskTitle');

  
//1//   
let todosArr1=[
    // {
    //     todoItem:'HTML',
    //     todoId:'123',
    //     isCompleted:true
    // },{
    //     todoItem:'CSS',
    //     todoId:'123',
    //     isCompleted:false
    // }
];
// localStorage.setItem('todoSkills',JSON.stringify(todosArr1))  // set zalya nanter hi line remove kravi 

if(localStorage.getItem('todoSkills')){
    todosArr1=JSON.parse(localStorage.getItem('todoSkills'))  //for get
}
cl(todosArr1)


function setCompletedState(val){
    if(val){
        return 'badge-success'
    }else{
        return 'badge-danger'
    }
}
//4//
function onRemove(ele){
  let REMOVE_ID = ele.closest('li').id;
  Swal.fire({
  title: `Do you want remove the todo with id ${REMOVE_ID}?`,
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Confirm",
  denyButtonText: `Don't Remove`
}).then((result) => {
  
  if (result.isConfirmed){
    let removeIndex=todosArr1.findIndex(t=>t.todoId==REMOVE_ID)
    todosArr1.splice(removeIndex,1);
    localStorage.setItem('todoSkills',JSON.stringify(todosArr1));
    ele.closest('li').remove()
    Swal.fire({
    title: `The blog with id ${REMOVE_ID} is removed successfully!!!.`,
    icon: 'success',
    timer:3000
})
  }
});

}

//2//
function createList(arr){
    let result='';
    arr.forEach(ele=>{
        // cl(ele)
     result +=`<li class="list-group-item d-flex justify-content-between"id="${ele.todoId}">
            <strong>
                   ${ele.todoItem} 
                <small class="badge ${setCompletedState(ele.isCompleted)}">
                   ${ele.isCompleted==true? 'Completed':'Not-Completed'}
                </small>
            </strong>
                <div>
                    <button class="btn btn-sm btn-outline-info" onClick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onClick="onRemove(this)">Remove</button>
                </div>
            </li>`;
});
    todosContainer.innerHTML=result;
}
createList(todosArr1);

//3// Create
function onTodoAdd(eve){
    eve.preventDefault();
    let todoObj={
        todoItem : todoItemControl.value,
        isCompleted : isCompletedControl.value ==='yes',
        todoId :crypto.randomUUID()
    }
    //now push in array nd if we want add first then use unshift
    todoForm.reset()
    todosArr1.unshift(todoObj);
    //then store on local storage and use same key
    localStorage.setItem('todoSkills', JSON.stringify(todosArr1)) // store in LS

    // createList(todosArr1); :: insted of templating we have to create a single LI and Prepend it in UI
let li= document.createElement('li')
li.classList.add("list-group-item","d-flex","justify-content-between")
li.id=todoObj.todoId;
li.innerHTML=`<strong>
                   ${todoObj.todoItem} 
                <small class="badge ${setCompletedState(todoObj.isCompleted)}">
                   ${todoObj.isCompleted==true? 'Completed':'Not-Completed'}
                </small>
            </strong>
                <div>
                    <button data-id="${todoObj.todoId}"class="btn btn-sm btn-outline-info" onClick="onEdit(this)">Edit</button>
                    <button data-id="${todoObj.todoId}"class="btn btn-sm btn-outline-danger" onClick="onRemove(this)">Remove</button>
                </div>`
todosContainer.prepend(li)
swal.fire({
    title:`New Todo Item Created Successfully!!!`,
    timer : 3000 ,
    icon: "success"
})
}


//3//
todoForm.addEventListener('submit',onTodoAdd)
updateTodoBtn.addEventListener('click',onUpdatetodo)





