import { Container, Row, Col } from 'react-bootstrap';
import Item from '../components/Item';

const items = [
  {
    id: 1,
    name: 'Pen',
    description: "It's a pen",
    price: 'RM 10',
    link: 'https://m.media-amazon.com/images/I/61hliFZvrjL.jpg',
  },
  {
    id: 2,
    name: 'Laptop',
    description: "I think it's a laptop",
    price: 'RM 1200',
    link: 'https://m.media-amazon.com/images/I/81yZHhP0qHL.jpg',
  },
  {
    id: 3,
    name: 'iPhone 2',
    description: 'Might be iPhone 3',
    price: 'RM 30',
    link: 'https://fishskyn.com/cdn/shop/products/DarkBlueIphone_2048x.jpg?v=1676662855',
  },
  {
    id: 4,
    name: 'Airtag Apple',
    description: "It's a airtag apple",
    price: 'RM 20',
    link: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airtag-double-select-202104_FMT_WHH?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=aUZiM0Z1TmxieDdSR0Z6RU5uemRuOHVJWlMva2FYSFVWb3Q4TXJyVGJVY2VnSEp2SE4xaUJuS0VhaWlSWW9obFBJSEI4eEprQ3k5NVh3Y3BXYkFrUFNsZGR5cUwzMzFEcGtUWTFWWHlHNDhsZjhjS2U1N1RFQ3VYKzBrK3l5TkI',
  },
  {
    id: 5,
    name: 'Amazon Kindle',
    description: "I think it's an amazon kindle",
    price: 'RM 150',
    link: 'https://target.scene7.com/is/image/Target/GUEST_462feeea-d9a1-4b1f-bf6e-11479d552142?wid=300&hei=300&fmt=pjpeg',
  },
  {
    id: 6,
    name: 'Instax Mini 11',
    description: 'Might be a cute camera',
    price: 'RM 50',
    link: 'https://i.ebayimg.com/images/g/QcIAAOSwVhFfyVs9/s-l1200.jpg',
  },
];

export default function Home() {
  return (
    <Container>
      <Row>
        {items.map((item) => (
          <Col key={item.id} md={3}>
            <Item item={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
