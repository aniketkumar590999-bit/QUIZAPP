let questions=[

{
q:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Home Tool Markup Language"
],
answer:0
},


{
q:"CSS is used for?",
options:[
"Database",
"Design",
"Server"
],
answer:1
},


{
q:"JavaScript is a?",
options:[
"Programming Language",
"Browser",
"Database"
],
answer:0
}

];


let index=0;
let score=0;
let time=60;
let userAnswers=[];



// Timer

let timer=setInterval(()=>{

time--;

document.getElementById("timer").innerHTML=
"Time: "+time;


if(time==0){

finishQuiz();

}

},1000);





// Load Question

function loadQuestion(){


let q=questions[index];


document.getElementById("question").innerHTML=q.q;



let html="";



q.options.forEach((option,i)=>{


html+=`

<label class="option">


<input 
type="radio"
name="answer"
onclick="selectAnswer(${i})"
${userAnswers[index]==i ? "checked":""}
>


${option}


</label>


`;


});



document.getElementById("options").innerHTML=html;



// Progress bar

let progress =
((index+1)/questions.length)*100;


document.getElementById("progress-bar").style.width =
progress+"%";


document.getElementById("progress-text").innerHTML =
(index+1)+" of "+questions.length;}





// Select Answer

function selectAnswer(i){


if(userAnswers[index] !== undefined){


if(userAnswers[index]==questions[index].answer){

score--;

}


}



userAnswers[index]=i;



if(i==questions[index].answer){

score++;

}


}







// Next Button

document.getElementById("next").onclick=function(){



if(index < questions.length-1){


index++;

loadQuestion();


}

else{


alert("Please submit your quiz");


}



};

// submit Button
document.getElementById("submit").onclick=function(){

let confirmSubmit = confirm("Are you sure to submit?");


if(confirmSubmit){

finishQuiz();

}

};





// Previous Button

document.getElementById("previous").onclick=function(){



if(index>0){


index--;

loadQuestion();


}


};








// Finish Quiz

function finishQuiz(){


clearInterval(timer);



document.querySelector(".quiz-box").innerHTML=



`

<h1>🎉 Quiz Completed 🎉</h1>


<h2>
Score: ${score}/${questions.length}
</h2>



<h3>Answer Review</h3>



${questions.map((q,i)=>`


<p>


<b>${q.q}</b>


<br>


Your Answer:

${q.options[userAnswers[i]] || "Not Answered"}



<br>


Correct Answer:

${q.options[q.answer]}


</p>



`).join("")}




<button onclick="location.reload()">

Restart Quiz

</button>



`;

}





// Start Quiz

loadQuestion();    