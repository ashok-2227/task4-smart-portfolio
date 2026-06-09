let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){

const list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=task+" <button onclick='deleteTask("+index+")'>Delete</button>";

list.appendChild(li);

});

localStorage.setItem("tasks",JSON.stringify(tasks));

}

function addTask(){

let input=document.getElementById("taskInput");

if(input.value!=""){

tasks.push(input.value);

input.value="";

displayTasks();

}

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

displayTasks();

let products=[

{name:"Laptop",price:50000},

{name:"Phone",price:20000},

{name:"Headphones",price:3000}

];

function showProducts(){

let div=document.getElementById("productList");

div.innerHTML="";

products.forEach(product=>{

div.innerHTML+=`
<div class="product">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
</div>
`;

});

}

function sortProducts(){

let value=document.getElementById("sort").value;

if(value==="low"){

products.sort((a,b)=>a.price-b.price);

}

if(value==="high"){

products.sort((a,b)=>b.price-a.price);

}

showProducts();

}

showProducts();