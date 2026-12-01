import './App.css';

import logo from './logo.svg';

import Question from './components/Question';
import ProgressBar from './components/ProgressBar';
import Result from './components/Result';

import { useState } from 'react';

const questions =
[
     {
        question: "Что такое переменная?",
        answers:
        [
            "Именованная область памяти, которая может изменятся в процессе выполнения программы.",
            "Именованная область памяти, которая не может изменятся в процессе выполнения программы.",
            "Именованная часть кода, которая может быть выполнена сколько угодно раз.",
        ],
        correct_answer:0
     },
     {
         question: "Что такое константа?",
         answers:
         [
             "Именованная область памяти, которая может изменятся в процессе выполнения программы.",
             "Именованная область памяти, которая не может изменятся в процессе выполнения программы.",
             "Именованная часть кода, которая может быть выполнена сколько угодно раз.",
         ],
         correct_answer: 1
     },
     {
         question: "Что такое функция?",
         answers:
         [
             "Именованная область памяти, которая может изменятся в процессе выполнения программы.",
             "Именованная область памяти, которая не может изменятся в процессе выполнения программы.",
             "Именованная часть кода, которая может быть выполнена сколько угодно раз.",
         ],
         correct_answer: 2
     },
     {
         question: "Что такое указатель?",
         answers:
         [
             "Именованная область памяти, которая может изменятся в процессе выполнения программы.",
             "Именованная область памяти, которая не может изменятся в процессе выполнения программы.",
             "Именованная часть кода, которая может быть выполнена сколько угодно раз.",
             "Переменная которая содержит адрес в памяти."
         ],
         correct_answer: 3
     },
     {
         question: "Что такое ссылка?",
         answers:
         [
             "Именованная область памяти, которая может изменятся в процессе выполнения программы.",
             "Именованная область памяти, которая не может изменятся в процессе выполнения программы.",
             "Именованная часть кода, которая может быть выполнена сколько угодно раз.",
             "Переменная которая содержит адрес в памяти."
         ],
         correct_answer: 3
     },
     {
         question: "Можно ли передать в функцию указатель на указатель по указателю?",
         answers:
         [
             "Да.",
             "Нет.",
             "Наверное.",
         ],
         correct_answer: 1
     },
     {
         question: "Можно ли передать в функцию указатель на указатель по ссылке?",
         answers:
         [
             "Да.",
             "Нет.",
             "Наверное.",
         ],
         correct_answer: 0
     }
]

function App()
{
    const [step, setStep] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);

    const question = questions[step];

    const onClickAnswer = (answer) =>
    {
        setStep(step + 1);
        if (questions[step].correct_answer == answer) setCorrectAnswers(correctAnswers + 1);
    }
    return (
        <main>
            <ProgressBar percent={step / questions.length * 100} />
            {
                step < questions.length ?
                    <Question question={question} onClickAnswer={onClickAnswer} />
                    : <Result correctAnswers={correctAnswers} total={questions.length} />
            }
        </main>
    );
}

export default App;
