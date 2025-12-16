let heading = document.getElementsByTagName("h2")[0]
let btn = document.getElementsByClassName("increment")[0]
let re = document.getElementById("reset")
let de = document.getElementById("decrease")
console.log(count. innerText)

btn.addEventListener("click", function(){
 let current = parseInt(heading.innerText);
 count.innerText = current+1

})

re.addEventListener("click", function(){
    let current = parseInt(heading.innerText)
    if(current===0){
        console.log("zero")
    }
    else{
     count.innerText = 0;
    }
});

de.addEventListener("click", function(){
    let current = parseInt (heading.innerText)
if (current>0){
count.innerText = current-1;

}
else{
    console.log("perfect")
}

});