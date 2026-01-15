console.log("Today we are going to learn js promise");


document.addEventListener("keydown", (e) =>{
    console.log(e.key);
    console.log(e.code);
    console.log(e.keycode);
    console.log(e.ctrlKey);
    console.log(e.altkey);
    console.log(e.shiftkey);
    
    //console.log("key down");
})
//document.addEventListener("keyup", () =>{
  //  console.log("key up")
//hh});
// input=document.querySelector("#input-tag")
//input.addEventListener("input",()=>{
  //  console.log("input event")

//})

//input.addEventListener("change",()=>{
  //  console.log("change event")
//})

//input.addEventListener("focus",()=>{
  //  console.log("focus event")
//})

//input.addEventListener("blur",()=>{
  //  console.log("blur event")
//})


let form=document.querySelector("form");

form.addEventListener("submit",(evl)=>{
    evl.preventDefault()
    console.log("submit")
    console.log(evl)
});

//window

window.addEventListener("DOMContentLoaded",(e)=>{
    console.log("dom load")
    console.log(e);
})

window.addEventListener("resize",()=>{
    console.log("resize ")
})



