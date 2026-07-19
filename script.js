/* =======================================
   MOVIE NIGHT
   Burgundy Cinema Script
======================================= */


/* =========================
   PAGE SYSTEM
========================= */

const pages = document.querySelectorAll(".page");


function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    const target = document.getElementById(id);

    if(target){
        target.classList.add("active");
    }

}



/* =========================
   LOADING
========================= */

const loadingBar = document.getElementById("loading-bar");
const loadingTitle = document.getElementById("loading-title");


let loading = 0;


const loadInterval = setInterval(()=>{


    loading += 2;


    if(loadingBar){

        loadingBar.style.width = loading + "%";

    }


    if(loading >= 100){

        clearInterval(loadInterval);


        if(loadingTitle){

            loadingTitle.textContent =
            "Found one.";

        }


        setTimeout(()=>{

            showPage("intro");

        },1200);


    }


},40);






/* =========================
   YES / NO BUTTON
========================= */


const yesBtn =
document.getElementById("yesBtn");


const noBtn =
document.getElementById("noBtn");



const noMessages = [

"Maybe not",

"Are you sure?",

"But I picked Minions...",

"I'll buy popcorn.",

"Please? 🍿",

"Last chance."

];


let noCount = 0;



if(noBtn && yesBtn){


noBtn.addEventListener("click",()=>{


    noCount++;


    if(noCount < noMessages.length){

        noBtn.textContent =
        noMessages[noCount];

    }


    noBtn.style.transform =
    `scale(${Math.max(.3,1-noCount*.12)})`;



    yesBtn.style.transform =
    `scale(${1+noCount*.08})`;



    noBtn.style.position="relative";


    noBtn.style.left =
    Math.random()*80-40+"px";


    noBtn.style.top =
    Math.random()*40-20+"px";

});


}




/* =========================
   BOOKING
========================= */


const bookingBar =
document.getElementById("booking-bar");


if(yesBtn){


yesBtn.addEventListener("click",()=>{


    showPage("booking");


    let progress=0;


    const timer=setInterval(()=>{


        progress+=3;


        if(bookingBar){

            bookingBar.style.width =
            progress+"%";

        }


        if(progress>=100){


            clearInterval(timer);


            setTimeout(()=>{

                showPage("moviePage");

            },500);


        }


    },30);


});


}







/* =========================
   MOVIE SELECTION
========================= */


let selectedMovie="Minions";


const movieCards =
document.querySelectorAll(".movie-card");



movieCards.forEach(card=>{


card.addEventListener("click",()=>{


    movieCards.forEach(c=>
        c.classList.remove("selected")
    );


    card.classList.add("selected");


    selectedMovie =
    card.querySelector("h3").textContent.trim();



    if(selectedMovie==="Minions"){

        bananaRain();

    }



    if(selectedMovie==="Evil Dead Burn"){


        const popup =
        document.getElementById("popupMessage");


        if(popup){


            popup.textContent =
            "💀 please no.";


            popup.classList.add("show");


            setTimeout(()=>{

                popup.classList.remove("show");

            },2000);


        }

    }



});


});




const movieNext =
document.querySelector("#moviePage .nextBtn");


if(movieNext){


movieNext.addEventListener("click",()=>{


    showPage("datePage");


});


}






/* =========================
   DATE
========================= */


const datePicker =
document.getElementById("datePicker");


const dateNext =
document.querySelector("#datePage .nextBtn");



if(datePicker){


const today =
new Date().toISOString().split("T")[0];


datePicker.min=today;


}



if(dateNext){


dateNext.addEventListener("click",()=>{


    if(!datePicker.value){


        alert("Pick a date first 🍿");

        return;


    }


    showPage("timePage");


});


}







/* =========================
   TIME
========================= */


let selectedTime="12:40 PM";


const timeBtns =
document.querySelectorAll(".timeBtn");



timeBtns.forEach(btn=>{


btn.addEventListener("click",()=>{


    timeBtns.forEach(b=>
        b.classList.remove("selected")
    );


    btn.classList.add("selected");


    selectedTime =
    btn.textContent.trim();


});


});



const timeNext =
document.querySelector("#timePage .nextBtn");


if(timeNext){


timeNext.addEventListener("click",()=>{


    showPage("snackPage");


});


}






/* =========================
   SNACKS
========================= */


let selectedSnacks=[];


const snackBtns =
document.querySelectorAll(".snackBtn");



snackBtns.forEach(btn=>{


btn.addEventListener("click",()=>{


    btn.classList.toggle("selected");


    selectedSnacks=[];


    document
    .querySelectorAll(".snackBtn.selected")
    .forEach(snack=>{


        selectedSnacks.push(
            snack.textContent.trim()
        );


    });


});


});







/* =========================
   PRINT TICKET
========================= */


const ticketBtn =
document.getElementById("ticketBtn");



if(ticketBtn){


ticketBtn.addEventListener("click",()=>{


    document.getElementById("ticketMovie").textContent =
    selectedMovie;


    document.getElementById("ticketDate").textContent =
    datePicker.value;


    document.getElementById("ticketTime").textContent =
    selectedTime;



    document.getElementById("ticketSnack").textContent =
    selectedSnacks.length
    ? selectedSnacks.join(", ")
    : "No snacks 😭";



    showPage("printingPage");



    const bar =
    document.getElementById("ticketPrintBar");


    let progress=0;


    const printer=setInterval(()=>{


        progress+=4;


        bar.style.width =
        progress+"%";



        if(progress>=100){


            clearInterval(printer);


            setTimeout(()=>{

                showPage("ticketPage");

            },600);


        }


    },40);



});


}








/* =========================
   BANANA RAIN
========================= */


function bananaRain(){


const container =
document.getElementById("bananaContainer");



if(!container)return;



for(let i=0;i<30;i++){


    const banana =
    document.createElement("div");


    banana.className="banana";


    banana.textContent="🍌";


    banana.style.left =
    Math.random()*100+"vw";


    banana.style.animationDuration =
    (3+Math.random()*3)+"s";


    banana.style.fontSize =
    (20+Math.random()*25)+"px";


    container.appendChild(banana);



    setTimeout(()=>{

        banana.remove();

    },5000);


}



}






/* =========================
   ENDING
========================= */


const endingBtn =
document.getElementById("endingBtn");



if(endingBtn){


endingBtn.addEventListener("click",()=>{


    showPage("endingPage");


});


}





/* =========================
   ENTER KEY
========================= */


document.addEventListener("keydown",(e)=>{


if(e.key==="Enter"){


const active =
document.querySelector(".page.active");


const button =
active.querySelector(
".nextBtn,#ticketBtn,#endingBtn"
);



if(button){

button.click();

}


}


});




console.log(
"🍿 Movie Night loaded successfully."
);