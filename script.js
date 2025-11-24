let screen = document.getElementById("screen")
function clickHandler(obj){
    let value = screen.innerHTML
    screen.innerHTML = value + obj
}
function allClear(){
    screen.innerHTML = ""
}
function deleteLast(){
    let value = screen.innerHTML
    screen.innerHTML = value.slice(0,value.length-1)
}
function calculate(){
    let str = screen.innerHTML
    try{
        screen.innerHTML = eval(str)
    }catch{
        alert("Please write correct expression")
        screen.innerHTML=""
    }
}