import React from 'react';
import { Card, Form } from 'react-bootstrap';

function Question({ questionData }) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{questionData.question}</Card.Title>
        <Form>
          {questionData.options.map((option, index) => (
            <Form.Check 
              type="radio"
              key={index}
              id={`question-${questionData.id}-option-${index}`}
              name={`question-${questionData.id}`}
              label={option}
            />
          ))}
        </Form>
      </Card.Body>
    </Card>
  );
}

export default Question;
