function CreateToaster(config) {     //this will accept the config

    return function (str) {
        let div = document.createElement("div");
        div.classList.add("notification");
        div.textContent = str;
        document.querySelector(".parent").appendChild(div);

        setTimeout(() => {    //this will remove notification from parent
            document.querySelector(".parent").removeChild(div);
        }, config.duration * 300);
    }

}

// these are the config whichcreate toaster will follow
let toaster = CreateToaster({
    positionX: "right",
    positionY: "top",
    duration: 3,
    theme: "dark",

})

toaster("downloading start");