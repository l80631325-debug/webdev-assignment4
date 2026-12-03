/*
 * Web Dev I Lab — Assignment 4
 * Project: Prompt Quizzer – A Quiz Game
 * Student: Umesh Garg
 * Email: gargu053@gmail.com
 *
 * Run this file by pasting the complete code into a browser's Developer
 * Tools Console. The quiz uses prompt() and alert() only; it does not
 * require HTML or DOM manipulation.
 */

// Store each quiz question and its correct answer in an array of objects.
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Which language is used to structure web pages?",
    answer: "html"
  },
  {
    question: "Which language is commonly used to style web pages?",
    answer: "css"
  },
  {
    question: "Which programming language runs in a web browser?",
    answer: "javascript"
  },
  {
    question: "What keyword declares a block-scoped variable that can be reassigned in JavaScript?",
    answer: "let"
  },
  {
    question: "Which array property gives the number of items in an array?",
    answer: "length"
  }
];

// Run the quiz, collect answers, give immediate feedback, and show the score.
function runQuiz() {
  let score = 0; // Initialize the score.

  // Ask each question one by one using a for loop.
  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
    );

    // Handle the Cancel button without causing a JavaScript error.
    if (userInput === null) {
      alert("Quiz cancelled. Your score so far is " + score + " out of " + quizQuestions.length + ".");
      return;
    }

    // Normalize input: ignore letter case and extra spaces.
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check the answer and update the score.
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Wrong answer. The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Display the final score after all questions have been answered.
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz.
runQuiz();
