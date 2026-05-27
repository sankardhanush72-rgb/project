console.log("Happy Birthday ❤️");

/* MUSIC */

let music =
document.getElementById("bgMusic");

let playing = false;

function toggleMusic(){

    if(playing){

        music.pause();

        playing = false;
    }

    else{

        music.play();

        playing = true;
    }
}

/* AUTO PLAY MUSIC */

window.addEventListener(

"click",

() => {

    if(!playing){

        music.play();

        playing = true;
    }

},

{ once:true }

);

/* MOBILE TOUCH AUTOPLAY */

window.addEventListener(

"touchstart",

() => {

    if(!playing){

        music.play();

        playing = true;
    }

},

{ once:true }

);

/* SCROLL ANIMATION */

let cards =
document.querySelectorAll(

".gallery-card, .love-card, .video-wrapper video"

);

window.addEventListener(

"scroll",

() => {

    cards.forEach(card => {

        let top =
        card.getBoundingClientRect().top;

        let screen =
        window.innerHeight / 1.2;

        if(top < screen){

            card.style.opacity = "1";

            card.style.transform =
            "translateY(0)";
        }

    });

});

/* INITIAL STYLE */

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
    "translateY(80px)";

    card.style.transition =
    "1s";

});