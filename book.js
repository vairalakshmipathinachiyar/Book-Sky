let text=document.getElementsByClassName(".big")
function operator(){
   let result=document.querySelector(".big")
   result.style.display= result.style.display==='block'?'none':'block';

}

function cancel(){
    let del=document.querySelector(".big")
    del.style.display= "none";

}

let text1=document.getElementsByClassName(".story")
function remobvebtn(){
    let button=document.querySelector(".story");
    button.style.display="none"
}

let ad=document.querySelector(".input1")

function add(){
    document.querySelector(".input1").innerHTML=(ad.value);
    document.querySelector(".container").innerHTML=(ad.value);
} 
let addd=document.querySelector(".input2")

function add(){
    document.querySelector(".input2").innerHTML=(addd.value);
    document.querySelector(".container").innerHTML=(addd.value);
} 

//
let text11=document.getElementById("type");
let text12=document.getElementById("type1")
let text13=document.getElementById("booktext")
let container = document.getElementById("aa");
let book = document.getElementById("bookadd");

book.addEventListener("click", function(event) {
    event.preventDefault();

    let create = document.createElement("div");
    create.setAttribute("class", "bookcontainer");

    create.innerHTML = `
        <h3 id="title">${text11.value}</h3>
        <h4  id="authorname">${text12.value}</h4>
        <p id="story">${text13.value}</p>
     <button class='btn' onclick='remobvebtn(event)'>Delete<i class="fa-solid fa-trash"></i></button>`

    container.append(create);
})


 function remobvebtn(event){
    event.target.parentElement.remove();
}