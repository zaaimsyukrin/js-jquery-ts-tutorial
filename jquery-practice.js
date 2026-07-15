$(function() {
    $(".hidden").hover(function(){
        $(this).css("color", "black");
    }, 
    function(){
        $(this).css("color", "white");
    })
    
    // $('#button1').click(function(){
    //     alert('You pressed the first button');
    // })

    // $('#second-button').click(function(){
    //     alert('You clicked 2nd button');
    // })

    $("img").on("click", function(){
        $('button').stop();
    })

    // only executes one time
    $('p').one({
        "click": function (){console.log("clicked");},
        "mouseleave": function (){console.log("mouseleaves");}
    })

    // dblclick, mouseenter, mouseleave, mousedown, mouseup, hover
    // hover takes two function (first func when mouse enters html, second func when mouse leaves html)

    // form events: focus, blur, change

    $('input').focus(function(){
        console.log("focus");
    })
    $('input').blur(function(){
        console.log("blur");
    })
    $('input').change(function(){
        console.log("you changed something in it");
    })

    // jQuery Effects

    // $("input").fadeOut("fast");
    // $("input").fadeIn(1000);

    // $("img").toggle();
    // $("img").fadeIn(2000);

    // after animation completes
    $("button").hide("normal");
    $("button").fadeIn(1000, function(){
        $(this).addClass("blue")
    })


    // delay between animations
    // $('p').hide(500).delay(1000).show(200);

    // - AJAX: Asynchronous JS and XML
    // AJAX allows to update part of website without reloading the entire page
    // can receive data from server and send data to server in the background
   
})

function loadDoc(){
    // GET is gonna get data from server, load gonna load data directly into element, GET not necessarily load
    // $.get("https://jsonplaceholder.typicode.com/posts/1", function(data, status){
    //     console.log("Data: " + data.title + "\nStatus:" + status);
    // });


    // for POST, the second argument is the data you want to send {name: "", age: ""}
    // $.post("https://jsonplaceholder.typicode.com/posts/1", 
    //     {
    //         name: "",
    //         age: ""
    //     },  
    //     function(data, status){
    //         console.log("Data: " + data.title + "\nStatus:" + status);
    //     }
    // );

    // second argument is cb function that will run as soon as you get data
    $("#demo").load("https://jsonplaceholder.typicode.com/posts/1", function(responseTxt, statusTxt, xhr){
        if(statusTxt == "success")
            alert("external content loaded successfully");
        if(statusTxt == "error")
            alert("error: " + xhr.status + ": " + xhr.statusText)
    })

    // var xhttp = new XMLHttpRequest(); // create this object
    // xhttp.onreadystatechange = function(){ // use this property defines the function called, when the ready state changes
    //     // request is finished and response is ready when ready state is 4
    //     if(this.readyState == 4 && this.status == 200){
    //         document.getElementById("demo").innerHTML = this.responseText;
    //     }
    // };
    // // specify what resource we requesting, true means whether the process is async
    // xhttp.open("GET", "https://jsonplaceholder.typicode.com/posts/1", true);
    // // where we actually send request to the server
    // xhttp.send();
}

/**
 * jQuery for traversing DOM
 * 
 * $("li").parent()
 * $("li").parents()
 * $("li").parentsUntil("div")
 * 
 * $("li").children()
 * $("li").children("h2") // only chooses h2 child of li
 * $("li").find("span") // finds all children of li that is span
 * $("li").find("*") // all children
 * 
 * $("h2").siblings() // select all siblings of h2 excluding h2.
 * 
 * $("h2").next() // gets the next sibling
 * $("h2").nextAll() // gets all siblings next to h2
 * $("h2")
 */