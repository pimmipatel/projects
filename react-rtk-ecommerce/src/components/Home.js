import React, { useState } from 'react';
import './style.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardsData from './CardData';

const Home = () => {
  const [cartData, setCartData] = useState(CardsData);
  return (
    <>
      <section className="item_section mt-4 container">
        <h2 className="px-4" style={{ fontWeight: 400 }}>
          Restaurants in Ahmedabad Open Now
        </h2>
        <div className="row mt-2 d-flex justify-content-around align-item-center">
          {cartData.map((element, index) => {
            return (
              <>
                <Card
                  style={{ width: '22rem', border: 'none' }}
                  className="hove mb-4"
                >
                  <Card.Img
                    variant="top"
                    className="cd "
                    src={element.imgdata}
                    style={{
                      height: '350px',
                      width: '100%',
                      objectFit: 'cover',
                      objectPosition: 'bottom',
                    }}
                  />
                  <div className="card_body border border-success px-1">
                    <div className="upper_data d-flex justify-content-between align-item-center border border-dark ">
                      <h4 className=" ">{element.dish}</h4>
                      <span className="bg-success rounded m-1 p-1">
                        4.5&nbsp;⭐
                      </span>
                    </div>
                    <div className="lower_data d-flex justify-content-between  border border-dark">
                      <h5 className="">{element.address}</h5>
                      <span className="">300</span>
                    </div>
                    <div className="extra border border-danger">
                      {element.somedata}
                    </div>
                    <div className="last_data d-flex justify-content-between align-items-center border border-dark">
                      <img
                        src={element.imgdata}
                        className="laimg"
                        alt=""
                        style={{ width: '25px', height: '25px' }}
                      />
                      <Button
                        style={{
                          width: '150px',
                          background: '#ff3054db',
                          border: 'none',
                        }}
                        className="mt-2 mb-2"
                      >
                        Add to Cart
                      </Button>
                      <img
                        src={element.imgdata}
                        className="laimg"
                        alt=""
                        style={{
                          width: '35px',
                          height: '35px',
                          borderRadius: '10%',
                        }}
                      />
                    </div>
                  </div>
                </Card>
              </>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Home;
