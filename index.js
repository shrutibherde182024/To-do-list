const form = document.querySelector('.input-field');
const input = document.querySelector('input');
const taskList = document.querySelector('.task-list');

function addTask(event){
    //to prevent page to reloading

    event.preventDefault();
    const inputValue = input.value;
    console.log(inputValue);
    //create the necessary elements

    const listItem = document.createElement('li');
    const taskDiv = document.createElement('div');
    const checkbox = document.createElement('input');
    checkbox.type= 'checkbox';
    const taskName = document.createElement('span');
    taskName.innerText = inputValue;
    const deletebtn = document.createElement('button');

    //add classes to the elements and icons to btns
    taskDiv.addEventListener('submit',addTask);
    deletebtn.classList.add('delete');
    deletebtn.innerHTML = `<i class="fa-solid fa-eraser"></i>`

    //append the necessary element to li and ul
    taskList.appendChild(listItem);
    listItem.appendChild(taskDiv);
    listItem.appendChild(deletebtn);
    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(taskName);

    //clear input
    input.value = '';
}

//function to modify a task
function taskModify(event){
  const clickedele = event.target
    console.log(clickedele);

    //check if the btn was clicked
    if(clickedele.classList[1] === 'fa-eraser'){
       
        const task = clickedele.parentElement.parentElement;
        
        task.remove();
    }
    //check if text was checked
    if(clickedele.tagName === 'SPAN'){
        const task = clickedele.innerHTML;
        clickedele.innerHTML = `<input class="edit-input" type="text" value="${task}"/>`;
        const editInput = clickedele.querySelector('input');
        editInput.addEventListener('blur',()=>{
            const newValue = editInput.value;
            clickedele.innerHTML = newValue;
        });
    }
   
}

form.addEventListener('submit', addTask);

//event listener to add  new task , edit and delete
taskList.addEventListener('click',taskModify)




const btn1 = document.querySelector('#btn-1');
const btn2 = document.querySelector('#btn-2');
const btn3 = document.querySelector('#btn-3');
const btn4 = document.querySelector('#btn-4');
const btn5 = document.querySelector('#btn-5');




const box = document.getElementById("bg-box");

btn1.addEventListener('click',()=>{
    box.style.backgroundImage = "url('images/steven_img1.jpg')";
});
btn2.addEventListener('click',()=>{
    box.style.backgroundImage = "url('images/sky1_img.jpg')";
});
btn3.addEventListener('click',()=>{
    box.style.backgroundImage = "url('images/strawberry_img3.jpg')";
});
btn4.addEventListener('click',()=>{
    box.style.backgroundImage = "url('images/cat_img.jpg')";

});
btn5.addEventListener('click',()=>{
    box.style.backgroundImage = "url('images/steven_img.jpg')";
})




