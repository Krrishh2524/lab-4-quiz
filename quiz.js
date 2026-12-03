// Lab 4: Prompt Quizzer
const quizQuestions = [
  { question: 'What is the capital of France?', answer: 'Paris' },
  { question: 'Which planet is known as the Red Planet?', answer: 'Mars' },
  { question: 'What is 5 + 7?', answer: '12' },
  { question: 'How many days are in a week?', answer: '7' },
  { question: 'Which scripting language runs natively in web browsers?', answer: 'JavaScript' }
];

function runQuiz() {
  let score = 0;
  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];
    const response = prompt(`Question ${i + 1}/${quizQuestions.length}: ${current.question}`);
    if (response !== null && response.toLowerCase().trim() === current.answer.toLowerCase().trim()) {
      score++;
      alert('Correct!');
    } else {
      alert(`Incorrect. The correct answer is ${current.answer}.`);
    }
  }
  alert(`Quiz over! Your final score is ${score} out of ${quizQuestions.length}.`);
  return score;
}
