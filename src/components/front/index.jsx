const Frontend = (props) =>{
    return(
        <div>
            <h1><strong>Curso: </strong></h1><h2>Front end</h2>
            <h1><strong>Tempo: </strong></h1> <h2>{props.tempo}</h2>
            <h1><strong>Professor: </strong></h1><h2>{props.professor}</h2>
        </div>
    )
}
export default Frontend