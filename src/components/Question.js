import './Question.css';
function Question({ question , onClickAnswer })
{
    return (
        <div className="content">
            <h3>{question.question}</h3>
            <ul>
                {
                    question.answers.map
                    (
                        (text, index) =>
                        (
                            <li key={index} onClick={() => onClickAnswer(index)}>{ text }</li>
                        )
                        
                    )
                }
            </ul>
        </div>
    );
}
export default Question;