		/* variables for the game. minNum and maxNum determine the boundaries of the game so the number that is generated will not be less than 1 or more than 100. answer will be a randomly generated number between the boundaries set (1 and 100) for the user to guess. attempts will keep track of the number of guesses made within a game session. history will keep track the previous guesses made and the number of attempts made within a game session. highScore is the local storage that will retain the high score from previous games, if no previous games have been played, it will display null. highScoreDisplay will display the highScore variable so it is visible during gameplay*/
const minNum = 1;
const maxNum = 100;
let answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
let attempts = 0;
let history = "";
let highScore = localStorage.getItem("guessingGameHighScore");
const highScoreDisplay = document.getElementById("high-score-display");
const lastScore = document.getElementById("lastScore");
const gameMusic = new Audio("sounds/Traverse-Town.mp3");
const openDoor = new Audio("sounds/Open-Sliding-Door.mp3");
const closeDoor = new Audio("sounds/Close-Sliding-Door.mp3");
gameMusic.loop = true;

function startGame() {
  const startScreen = document.getElementById("start-screen");
			
			
		/*	
			openDoor.volume = 0.6;
			openDoor.play().catch(error => {
				console.log("SFX blocked by browser, it will play on refresh", error); 
				
			gameMusic.currentTime = 0;
			gameMusic.volume = 0.5;
			
			setTimeout(() => {
			gameMusic.play().catch(error => {
				console.log("Audio blocked by browser. It will start on refresh", error);
			}, 500);
	}); */
		requestAnimationFrame(() => {
		startScreen.classList.add("slide-mask");
		openDoor.play();
		openDoor.addEventListener("ended", function(){
			gameMusic.play();
		});
		});
		gameMusic.currentTime = 0;
	}
	
		/*	setTimeout(() => {
				startScreen.classList.add("hidden");
			}, 600); 
		} */
		
    /* This function brings the user back to the main start screen layout and resets the session */
function goToStartScreen() {
    const startScreen = document.getElementById("start-screen");
	
		// Stops music from continuing to play	
		gameMusic.pause();
    
    // Instantly make the start screen active again
    startScreen.classList.remove("hidden");
    
    // Clear out any game states using your existing playAgain logic
    playAgain();
    
    // Force a tiny frame delay so the browser notices the screen is visible before animating
    requestAnimationFrame(() => {
        // Removes the mask class, causing the overlay to slide back over the gameboard and plays the audio of sliding door closing
        startScreen.classList.remove("slide-mask");
				closeDoor.play();
    });
}
document.getElementById("heading1").textContent = "HOW GOOD ARE YOU AT GUESSING?!";
		const originalText = "Type in a random number between 1 and 100.";
		const heading2 = document.getElementById("heading2");
		
		heading2.innerHTML = originalText
				.split("")
				.map(letter => {
					if (letter === " ") return "&nbsp;";
					return `<span>${letter}</span>`;
				})
				.join("");
		
		if (highScore !== null) {
			highScoreDisplay.textContent = `Best Score: ${highScore} attempts`;
		}
		else {
			highScoreDisplay.textContent = `Best Score: -- attempts`;
		}
		
		let touchFrameId = null;

		window.addEventListener('touchstart', (e) => {
			document.querySelectorAll('#heading2 span').forEach(span => {
      	  span.classList.remove('touch-hover');
    });	document.getElementById('heading1').classList.remove('touch-hover');
		
		});

		window.addEventListener('touchmove', (e) => {
			// Prevents mobile browsers from scrolling the page while you drag across letters
		if (e.target.closest('#heading2') || e.target.closest('#heading1')) {
			e.preventDefault();
		}
			const touch = e.touches[0];
			// Use animation frames to make sure the physics match your phone's screen refresh rate
	if (touchFrameId) cancelAnimationFrame(touchFrameId);
	
	touchFrameId = requestAnimationFrame(() => {
		// SCAN FIRST: Find the letter before the glow element gets in the way
		const elementUnderFinger = document.elementFromPoint(touch.clientX, touch.clientY);
			 // First, clear the lift effect from ALL letters
   		  document.querySelectorAll('#heading2 span').forEach(span => {
      	  span.classList.remove('touch-hover');
    });	document.getElementById('heading1').classList.remove('touch-hover');
    // If the finger is currently over one of our heading letters, lift it!
    if (elementUnderFinger && elementUnderFinger.parentNode === heading2) {
        elementUnderFinger.classList.add('touch-hover');
				}
		if (elementUnderFinger && elementUnderFinger.id === 'heading1') {
        elementUnderFinger.classList.add('touch-hover');
				}
   	 });
		}, { passive: false });

		window.addEventListener('touchend', () => {
			if (touchFrameId) cancelAnimationFrame(touchFrameId);
			document.querySelectorAll('#heading2 span').forEach(span => {
      	  span.classList.remove('touch-hover');
				});	document.getElementById('heading1').classList.remove('touch-hover');
		});
		
		
		/* function checkGuess() creates the variable guess for user input to be received as a number for the program to read it as a guess. This will be matched with what random number "answer" has created in each session to determine if the guess is the answer. */
		function checkGuess() {
			let guess = Number(document.getElementById("guessInput").value);
			
			if (!guess || guess < minNum || guess > maxNum) {
				alert("Invalid entry. Please enter a valid number(between 1 and 100).");
				return;
			}
			attempts++;
			
			if(guess > answer) {
				history += `<span class="msg-high">Guess lower, attempt #${attempts}, ${guess} is too high.</span><br>`;
			}
			else if(guess < answer) {
				history += `<span class="msg-low">Guess higher, attempt #${attempts}, ${guess} is too low.</span><br>`;
			}
			else {
				history += `<span class="msg-correct"><strong>Correct! The answer is ${guess}. It took ${attempts} attempts.</strong></span><br>`;
			
				if (highScore === null || attempts < Number(highScore)) {
					highScore = attempts;
					localStorage.setItem("guessingGameHighScore", highScore)
					highScoreDisplay.innerHTML = `<strong>Best Score: ${highScore} attempts!</strong>`;
					
				}
				
			lastScore.textContent = `Your Last Score: ${attempts} attempts`;
				document.getElementById("guessInput").disabled = true;
			}
			/* this line allows the program to update the page everytime a guess is pushed through the program. innerHTML controls the message element in the program and replaces it with the history variable.  */
			document.getElementById("message").innerHTML = history;
			
			/* this line looks at the guessInput element and gives it a blank value so there can be input placed within the bar associated with it. */
			document.getElementById("guessInput").value = "";

			/* this line makes sure the cursor goes back to the guessInput area for the next input by the user */
			document.getElementById("guessInput").focus();
			
		}	
		/* this line lets the user type the "Enter/Return key in order to process their guess instead of continuously having to click the "guess" button. For versatility :) */
	document.getElementById("guessInput").addEventListener("keydown", function(event) {
		if(event.key === "Enter") {
			checkGuess();
		}
	});
		
		/* function playAgain() is designed to allow the game to be reset as if nothing was previously entered. Sets the game up for a new game with a new random number and no history from the game before. */
		function playAgain() {
			answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
			attempts = 0;
			history = "";
			document.getElementById("guessInput").disabled = false;
			document.getElementById("message").textContent = "";
			document.getElementById("guessInput").value = "";
			
			if (highScore !== null) {
				highScoreDisplay.textContent = `Best Score: ${highScore} attempts`;
			}
			
			//document.getElementById("guessInput").focus();
		}
	