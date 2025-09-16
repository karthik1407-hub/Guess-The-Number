var score = 10;
var disScore = document.getElementById("score");
disScore.textContent = score;

function check(){
    var res = document.getElementById("result").value;
    var num  = Math.floor(Math.random() * 10)+1;
    var final = document.getElementById("final");
    result.value = '';
    if(res == num){
        final.textContent = "You're Pro the number is " + num
    }else{
        final.textContent = "Better luck next time, the number is " + num
        score--;
        disScore.textContent = score;
        if(score == 0){
            score =10;
            disScore.textContent = score;
            final.textContent = "You lost the game"
        }
    }
}