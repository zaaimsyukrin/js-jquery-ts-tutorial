document.getElementById("button1").addEventListener("click", function(){
    alert("you clicked the first button! setting text to blue now")
    document.getElementById("demo").classList.add("blue");
});

const fun2 = () => alert("fun2");

$("#button").click(function(){
    $(this).hide();
    fun2();
    $("#demo").addClass("red");
})

function hello(){
    console.log("hello");
}
