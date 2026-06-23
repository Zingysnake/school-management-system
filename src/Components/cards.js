import Card from "react-bootstrap/Card";
import { useSelector } from "react-redux";

function Cards(props) {
  const { students } = useSelector((state) => state.students);
  const { teachers } = useSelector((state) => state.teachers);
  const { collectedSum } = useSelector((state) => state.fees);
  const { card } = props;
  const renderValue = () => {
    if (card.title === "Students") {
      return students.length;
    }
    else if(card.title === "Teachers"){
      return teachers.length;
    }
    else if(card.title === "Revenue")
    {
      return collectedSum;
    }
    return card.value;
  };
  return (
    <Card style={{ width: "18rem" }} className="dashboard-card">
      <Card.Body>
        <Card.Title>{card.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {card.subtitle}
        </Card.Subtitle>
        <Card.Text>{renderValue()}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Cards;
