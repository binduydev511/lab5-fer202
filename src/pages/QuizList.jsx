import React from 'react';
import { Container } from 'react-bootstrap';
import Question from '../components/Question';

const questionsList = [
  {
    id: 1,
    question: "What is React?",
    options: ["A JavaScript library for building user interfaces", "A server-side framework", "A database management system", "A styling library"]
  },
  {
    id: 2,
    question: "What is React Router used for?",
    options: ["State management", "Routing in React applications", "API requests", "Styling components"]
  },
  {
    id: 3,
    question: "Which component is used to define a route in React Router?",
    options: ["<Route>", "<Link>", "<Router>", "<Nav>"]
  }
];

function QuizList() {
  return (
    <Container>
      <h2 className="mb-4">Quiz Page</h2>
      {questionsList.map((q) => (
        <Question key={q.id} questionData={q} />
      ))}
    </Container>
  );
}

export default QuizList;
