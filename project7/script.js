const display = document.getElementById("display")
function appendTodisplay(input){
    display.value+=input
}
function cleardisplay(){
    display.value = "";
}
function calaculate(){
    try{
    display.value = eval(display.value)

    }
    catch{
        display.value="error"
    }
}