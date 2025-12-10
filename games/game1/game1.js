const body = document.getElementById("body");
const gameContent = document.getElementById("gameContent");
const startButton = document.getElementById("startButton");
var intervalId;
var image;
var choices = [];
var answer;
var score;
var transition;
var cont;
var questionNumber = 0;
var correct = 0;

async function getPokemon(index = 1) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${index}`);
        if (!response.ok) {
            throw new Error(response.statusText);
        }
        return await response.json();
    }
    catch(error) {
        console.log(error);
    }
}

function clicked(event) {
    switch (event.target.id) {
        case "backButton":
            location.pathname = "games/games.html";
        case "startButton":
            startButton.style.display = "none";
            score = newDiv();
            score.id = "score";
            score.textContent = `${correct} / ${questionNumber}`;
            gameContent.appendChild(score);
            let time = newDiv();
            gameContent.appendChild(time);
            time.id = "timer";
            time.textContent = "3";
            intervalId = setInterval(changeTimer, 1000);
            setTimeout(gameStart, 3000);
    }
}

function answerChoice(event) {
    questionNumber ++;
    image.style.display = "none";
    for (element of choices) {
        element.style.display = "none";
    }
    transition = newDiv();
    transition.classList.add("transition");
    gameContent.appendChild(transition);
    if (event.target.textContent === answer) {
        transition.textContent = "You got it!";
        score.style.border = "1px dotted green";
        correct ++;
    }
    else {
        transition.textContent = `Close the answer was: ${answer}`
        score.style.border = "1px dotted red";
    }
    score.textContent = `${correct} / ${questionNumber}`;
    cont = newDiv();
    cont.textContent = "Next"
    cont.classList.add("continueButton");
    gameContent.appendChild(cont);
    cont.addEventListener("click", nextQuestion);
}

async function nextQuestion(event) {
    transition.style.display = "none";
    cont.style.display = "none";
    if (questionNumber >= 10) {
        score.style.top = "47.5%";
        score.style.left = "47.5%";
    }
    else {
        let rnganswer = Math.ceil(Math.random() * 4);

        image.style.display = "block";
        for (let i = 1; i <= 4; i++) {
            let index = (Math.random() < .771837349398 ? Math.ceil(Math.random() * 1024) : Math.ceil(10000 + (Math.random() * 303)));
            let data = await getPokemon(index);
            if (i === rnganswer) {
                answer = data.species.name;
                image.src = data.sprites.front_default;
            }
            choices[i - 1].textContent = data.species.name;
            choices[i - 1].style.display = "block";
        }
    }
    
}

function changeTimer() {
    let timer = document.getElementById("timer");
    timer.textContent -= 1;
}

async function gameStart() {
    let rnganswer = Math.ceil(Math.random() * 4);
    gameContent.removeChild(document.getElementById("timer"));
    clearInterval(intervalId);
    image = document.createElement("img");
    image.alt = "No picture just guess haha...";
    image.id = "pokeImg";
    gameContent.appendChild(image);
    for (let i = 1; i <= 4; i++) {
        let index = (Math.random() < 0.771837349398) ? Math.ceil(Math.random() * 1024) : Math.ceil(10000 + (Math.random() * 303));
        let data = await getPokemon(index);
        if (i === rnganswer) {
            answer = data.species.name;
            image.src = data.sprites.front_default;
        }
        let curr = gameContent.appendChild(newDiv());
        curr.id = i;
        curr.textContent = data.species.name;
        choices.push(curr);
        curr.addEventListener("click", answerChoice);
    }
    for (element of choices) {
        element.classList.add("stuff");
    }
}

function newDiv() {
    let newdiv = document.createElement("div");
    return newdiv;
}

document.getElementById("body").addEventListener("click", clicked);