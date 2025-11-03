import React from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
const Header = () => {
  return (
    <>
      <Navbar style={{ height: '60px', background: 'black', color: 'white' }}>
        <Container className="d-flex justify-content-between align-items-center">
          <h3>Ecommerce</h3>
          <div>
            <span className="fa-stack has-badge" data-count="3">
              <i className="fa-solid fa-cart-shopping"></i>
            </span>
          </div>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
