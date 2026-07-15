function calculateScore(){

    let checks = document.querySelectorAll("input[type='checkbox']");
    let score = 0;

    checks.forEach(function(item){
        if(item.checked){
            score++;
        }
    });

    let result = document.getElementById("result");

    if(score <= 2){
        result.innerHTML = "🔴 Poor Security";
        result.style.color = "red";
    }
    else if(score <= 5){
        result.innerHTML = "🟡 Moderate Security";
        result.style.color = "orange";
    }
    else{
        result.innerHTML = "🟢 Excellent Security";
        result.style.color = "green";
    }

}