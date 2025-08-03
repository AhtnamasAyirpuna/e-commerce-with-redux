import { Card, Col, Row, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import {
  increaseItemAmount,
  decreaseItemAmount,
} from '../feature/cart/cartSlice';

export default function CartItem({ item, itemTotal }) {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(increaseItemAmount(item.id));
  };

  const handleDecrease = () => {
    dispatch(decreaseItemAmount(item.id));
  };

  return (
    <Card className="mb-2">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs={3} md={1}>
            <Card.Img
              variant="top"
              src={item.link}
              alt={item.name}
              style={{ maxWidth: '100px', height: 'auto' }}
            />
          </Col>
          <Col xs={5} md={5}>
            <Card.Title>
              {item.amount} x {item.name}
            </Card.Title>
            <Card.Text>{item.description}</Card.Text>
          </Col>
          <Col
            xs={4}
            md={6}
            className="d-flex flex-column align-items-end justify-content-center"
          >
            <div className="d-flex align-items-center gap-2 mb-2">
              <span>{item.price}</span>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleDecrease}
              >
                -
              </Button>
              <span>{item.amount}</span>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={handleIncrease}
              >
                +
              </Button>
            </div>
            <Card.Text className="fw-bold">RM {itemTotal.toFixed(2)}</Card.Text>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
