const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        const value = btn.innerText;

        if(value === "AC"){
            display.value = "";
        }
        else if(value === "DEL"){
            display.value = display.value.slice(0, -1);
        }
        else if(value === "="){
            try{
                display.value = eval(
                    display.value
                    .replace(/√/g,"Math.sqrt")
                    .replace(/x²/g,"**2")
                );
            }
            catch{
                display.value = "Error";
            }
        }
        else if(
            value !== "SHIFT" &&
            value !== "ALPHA" &&
            value !== "MODE" &&
            value !== "ON"
        ){
            display.value += value;
        }

    });
});