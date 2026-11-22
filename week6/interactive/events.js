//quotes for 2nd event
const quoteArchive = {
        daily:[
            {text: "Do the best you can until you know better. Then when you know better, do better.", author:  "Maya Angelou"},            
            {text: "We can’t become what we need to be by remaining what we are.", author:"Oprah Winfrey"},
            {text: "Change brings opportunity.", author: "Nido Qubein"},
            {text: "I am no longer accepting the things I cannot change. I am changing the things I cannot accept.", author:"Angela Davis"},
            {text: "Always work hard and have fun in what you do because I think that's when you're more successful. You have to choose to do it.", author:"Simone Biles"},
            {text: "The way I see it, if you want the rainbow, you gotta put up with the rain.", author: "Dolly Parton"},
        ]
        
    }


//1st event(greeting)

document.addEventListener("DOMContentLoaded",function()
{
    let currentTime = new Date().getHours();
    let greeting= document.getElementById("greeting");

    if(currentTime < 12){
        greeting.textContent = "Good Morning";
    }
    else if(currentTime < 18){
        greeting.textContent = "Good Afternoon";
    }
    else{
        greeting.textContent = "Good Evening"
    }

    updateEmptyMessage();
})


//2nd event(quote)

function displayRandomQuote(){
    let quoteText = document.getElementById("quote");
    let authorName = document.getElementById("author");

    let quotes = quoteArchive.daily;
    let randomIndex = Math.floor(Math.random() * quotes.length);

    let randomQuote = quotes[randomIndex];

    quoteText.textContent = randomQuote.text;
    authorName.textContent = "- "+ randomQuote.author;
}
//listener
let reveal = document.getElementById("reveal")
reveal.addEventListener("click",displayRandomQuote);


//3rd event(add task)
const form = document.getElementById("taskInput")
const input= document.getElementById("textInput")
const ouput = document.getElementById("emptyTask")
const taskList= document.getElementById("taskList")



form.addEventListener('submit', (event)=> {
    event.preventDefault();

    const newTask = document.createElement("li")

    const taskName = document.createElement("span")
    taskName.textContent = input.value;
    taskName.classList.add("task-text")


    const completeButton= document.createElement("button")
    completeButton.textContent = "Done"
    completeButton.classList.add("completeButton")
    

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.classList.add("deleteButton")


    newTask.appendChild(taskName)
    newTask.appendChild(completeButton)
    newTask.appendChild(deleteButton)

    taskList.appendChild(newTask);

    input.value=""

    
})


//4th event(complete task)
taskList.addEventListener("click", (event) => {
    if(event.target.classList.contains("completeButton")) {

        const task = event.target.closest("li");
        const taskText = task.querySelector(".task-text");

        taskText.classList.toggle("completed");

    }

});


//5th event(delete task)
taskList.addEventListener("click", (event) => {

    if(event.target.classList.contains("deleteButton")) {

        const task = event.target.parentElement;

        task.remove();
    }

});



//any other function needed here 

function updateEmptyMessage(){

    let emptyMessage = document.getElementById("emptyMessage")

    if(taskList.children.length === 0){
        emptyMessage.hidden = false;
    }
    else{
        emptyMessage.hidden = true;
    }
}