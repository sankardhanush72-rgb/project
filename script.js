function unlockWebsite(){

    let inputDate =
    document.querySelector(".custom-input").value;

    let correctDate = "31/05/2005";

    if(inputDate === correctDate){

        document.body.style.transition = "1s";

        document.body.style.transform =
        "scale(1.05)";

        setTimeout(() => {

            alert("Welcome My Love ❤️✨");

            window.location.href =
            "home.html";

        }, 800);
    }

    else{

        let error =
        document.getElementById("errorText");

        error.innerHTML =
        "Oops! Wrong date, only you know it ❤️";

        /* SHAKE EFFECT */

        let card =
        document.querySelector(".glass-card");

        card.style.animation =
        "shake 0.4s";

        setTimeout(() => {

            card.style.animation = "";

        }, 400);
    }
}