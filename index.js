const quiz=[
            {
             question: "What does HTML stand for?",   
                options:[
                    "Hyper Translater Make  Language ",
                    "Hyper Text Markup Language",
                    "Hyper Text Mark  Language",
                    "Hyper Tool Material Length "
                ],
                answer :1
            },
            {
                question: "what is the basic create a website?",

                options:[
                    "CSS",
                    "Javascript",
                    "HTML",
                    "python"

                ],
                answer :2
            },
            {
                question :"Which language is use add colour and style in website ",
                options:[
                    "HTML",
                    "CSS",
                    "Javascript",
                    "Mango DB"                  
                ],
                answer :1
            },
            {
                question:"How to change small correction the HTML and CSS  ",
                options:[
                    "Java",
                    "Python",
                    "Javascript",
                    "C++"
                ],
                answer :2
            },
            {
                question:"Which language is used to framework",
                options:[
                    "Angular.js",
                    "Node.js ",
                    "Javascript",
                    "java"
                ],
                answer:0
            }
        ];
        let currentQuestion = 0;
let score = 0;

function loadQuestion(){

const q = quiz[currentQuestion];

document.getElementById("question").innerText = q.question;

let optionsHTML = "";

q.options.forEach((option,index)=>{
optionsHTML += `
<div class="option">
<input type="radio" name="option" value="${index}">
${option}
</div>
`;
});

document.getElementById("options").innerHTML = optionsHTML;

}

function nextQuestion(){

let selected = document.querySelector('input[name="option"]:checked');

if(!selected){
alert("Please select an answer!");
return;
}

if(parseInt(selected.value) === quiz[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion < quiz.length){
loadQuestion();
}else{
document.querySelector(".quiz-box").innerHTML =
`<h2>Quiz Completed 🎉</h2>
<p>Your Score: ${score} / ${quiz.length}</p>`;
}

}

loadQuestion();