# Web Dev I Lab — Assignment 4
## Prompt Quizzer – A Quiz Game

**Student:** Umesh Garg  
**Email:** gargu053@gmail.com

### Project files
- `quiz.js` — JavaScript quiz game.
- `README.md` — project description and run instructions.

### Assignment requirements implemented
- An array named `quizQuestions` stores question-and-answer objects.
- A function named `runQuiz()` contains the quiz logic.
- A `score` variable starts at zero.
- A `for` loop asks each question in sequence.
- `prompt()` collects the participant's answer.
- `toLowerCase()` and `trim()` normalize input before comparison.
- An `if` statement checks each answer and increments the score when correct.
- `alert()` provides immediate feedback for correct and incorrect answers.
- The final score is displayed after all questions.
- The quiz includes eight questions (the assignment minimum is five).
- No HTML or DOM manipulation is used.

### How to run in the browser console
1. Open a browser such as Google Chrome.
2. Open Developer Tools (press `F12` or `Ctrl + Shift + J`).
3. Select the **Console** tab.
4. Open `quiz.js` in a text editor and copy the complete code.
5. Paste the code into the browser console and press **Enter**.
6. Answer each question in the prompt dialog. Feedback appears after every answer, followed by the final score.

If the browser blocks pasting into the console, follow the browser's on-screen instructions to allow pasting. You can also open the file in the Sources/Snippets panel and run it there.

### Testing checklist
- [ ] Correct answers increase the score.
- [ ] Answers with different capitalization are accepted (for example, `PARIS`).
- [ ] Leading and trailing spaces are ignored (for example, `  paris  `).
- [ ] Incorrect answers show the correct answer.
- [ ] The final score is displayed after the last question.
- [ ] Cancelling a prompt safely ends the quiz and reports the score so far.

### GitHub submission
Create a separate repository for Assignment 4, for example `assignment-4-prompt-quizzer`. Upload `quiz.js` and `README.md`, commit the files, and submit the repository link to the faculty.

The assignment asks for the JavaScript file and a README in the repository. The ZIP itself is only for convenient transfer; submit the GitHub repository link.
