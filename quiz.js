const Questions = [
    {
        question: `What is the capital city of Japan?`,
        answer: [
            {
                text: ` Seoul`,
                correct: false
            },
            {
                text: ` Beijing`,
                correct: false
            },
            {
                text: ` Tokyo`,
                correct: true
            },
            {
                text: ` Bangkok`,
                correct: false
            },
        ]
    },
    {
        question: `Who wrote the play Romeo and Juliet?`,
        answer: [
            {
                text: `William Shakespeare`,
                correct: true
            },
            {
                text: `Charles Dickens`,
                correct: false
            },
            {
                text: `Jane Austen`,
                correct: false
            },
            {
                text: `Mark Twain`,
                correct: false
            },
        ]
    },
    {
        question: `Which planet is known as the Red Planet?`,
        answer: [
            {
                text: `Earth`,
                correct: false
            },
            {
                text: `Mars`,
                correct: true
            },
            {
                text: `Jupiter`,
                correct: false
            },
            {
                text: `Venus`,
                correct: false
            },
        ]
    },
]

let score=0
let currentIndex=0
const nextBtn=document.getElementById("next-btn")
const question=document.getElementById('question')
const ansBtn=document.getElementById('answer-buttons')

function startQuiz(){
    currentIndex=0
    score=0
    nextBtn.innerHTML='Next'
    showQuestion()
}

function showQuestion(){
    resetState()
    let currentQuestion=Questions[currentIndex]
    let questionNumber=currentIndex+1
question.innerHTML=questionNumber+' .'+currentQuestion.question
currentQuestion.answer.forEach((answer)=>{
    const button=document.createElement('button')
    button.innerHTML=answer.text
    button.classList.add('btn')
ansBtn.appendChild(button)
if(answer.correct===true){
    button.dataset.correct=answer.correct
}
button.addEventListener('click',(e)=>{
    console.log(e)
    
const isCorrect=e.target.dataset.correct
if(isCorrect==='true'){
    e.target.classList.add('correct')
    score++
}
else{
    e.target.classList.add('incorrect')
}
Array.from(ansBtn.children).forEach((button)=>{
    if(button.dataset.correct==='true'){
    button.classList.add('correct')
    }
    button.disabled=true
})
nextBtn.style.display='block'
})
})
}

function resetState(){
    nextBtn.style.display='none'
    while(ansBtn.firstChild){
        ansBtn.removeChild(ansBtn.firstChild)
    }
}

nextBtn.addEventListener('click',()=>{
    if(currentIndex<Questions.length){
       handleNextButton()
    }
    else{
        startQuiz()
    }
})

function handleNextButton(){
     currentIndex++
if(currentIndex<Questions.length){
    showQuestion()
}
else{
    Score()
}
}

function Score(){
    resetState()
    question.innerHTML=`You scored ${score} out of ${Questions.length} questions`
    nextBtn.innerHTML=`Play again`
    nextBtn.style.display='block'
}
startQuiz()