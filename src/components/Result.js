function Result(props)
{
    return (
        <h2 style={{ textAlign: "center" }}>
            Правильных ответов: {props.correctAnswers} из {props.total}
         </h2>
    );
}
export default Result;