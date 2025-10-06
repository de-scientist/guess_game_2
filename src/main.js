 const message = document.getElementById("message");
    const winSound = document.getElementById("winSound");
    const loseSound = document.getElementById("loseSound");
    const bgMusic = document.getElementById("bgMusic");
    const stars = document.querySelectorAll("#stars span");
    const ratingOutput = document.getElementById("ratingOutput");

    let randomNumber = Math.floor(Math.random() * 10) + 1;

    function startGame() {
      document.getElementById("welcomeModal").style.display = "none";
      bgMusic.play();
    }

    function checkGuess() {
      const userGuess = parseInt(document.getElementById("userInput").value);
      if (!userGuess || userGuess < 1 || userGuess > 10) {
        message.textContent = "⚠️ Please enter a number between 1 and 10!";
        return;
      }

      if (userGuess === randomNumber) {
        message.textContent = "🎉 You guessed it right! You win!";
        winSound.play();
      } else {
        message.textContent = `😢 Wrong! The correct number was ${randomNumber}. Try again!`;
        loseSound.play();
      }

      randomNumber = Math.floor(Math.random() * 10) + 1; // reset
    }

    // Rating System
    stars.forEach((star, index) => {
      star.addEventListener("click", () => {
        stars.forEach(s => s.classList.remove("active"));
        for (let i = 0; i <= index; i++) {
          stars[i].classList.add("active");
        }
        ratingOutput.textContent = `You rated this ${index + 1} ⭐`;
      });
    });

    // Form Submission
    document.getElementById("joinForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const msg = document.getElementById("messageBox").value;
      console.log(`New Joiner: ${name} (${email}) says: ${msg}`);
      alert("🎮 Thanks for joining! We'll reach out soon.");
      e.target.reset();
    });