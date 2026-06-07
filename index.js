

const click_part = document.querySelectorAll(".click_part");
const num = 50;

console.log(click_part);

click_part.forEach((event)=>{
    event.addEventListener("click",()=>{


        for (let i = 0 ; i < num ; i++){
            let error_msg = document.createElement("h3");
            const card = document.querySelector(".card");
            error_msg.textContent ="System Error⛔";
            error_msg.classList.add("Error_msg");
            // error_msg.style.display = "block";
            error_msg.style.transform = "scale(1)" ;
            let default_font_size = 20 ; 
            let random_size = Math.random()*50;
            let font_size = random_size > default_font_size? random_size : default_font_size;
            error_msg.style.fontSize = font_size + "px" ;
            error_msg.style.position = "fixed" ;
            error_msg.style.opacity = 1 ;
            error_msg.style.scale = 1;
            error_msg.style.top = (Math.random()*100) + "vh";
            error_msg.style.left = (Math.random()*100) + "vw";
            error_msg.style.transform = `rotate(${Math.random()*100}deg)`;
            card.appendChild(error_msg);
            
        }
    })
});
