import Button from 'react-bootstrap/Button';

function ActionButton(props){
    return(
        <Button variant="light" onClick={props.onClick} style={{'border' : '1px solid #d0d0d0'}}><i className="fa-solid fa-plus"></i> {props.title}</Button>
    );
}

export default ActionButton;