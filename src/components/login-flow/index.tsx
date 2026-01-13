import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Row, Col, Tab, Nav } from 'react-bootstrap';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Regsiter from './register-form';
import Login from './login-form';
import { LoginProps } from '@/type/login-interface';
// import Logo from '../../../public/svgs/jaro-logo.svg';
// import Satyajit from '../../../public/svgs/satyajit-sutradhar.svg';

const LoginFlow : React.FC<LoginProps> = ({logo, heading, formheading, formsubheading, logincards}) => {

  // removing header and footer in login flow
  useEffect(() => {
    document.body.classList.add('hide-header-footer');

    return () => {
      document.body.classList.remove('hide-header-footer');
    };
  }, []);


  return (
    <section className='registerLoginForm'>
      <div className='loginBgImage'>
        <Row className='g-lg-0'>
          <Col lg={7}>
            <div className='d-lg-block d-none'>
              <Link href='/'>
                <Image className='mt-md-5'width={200} height={32} src={logo} alt={'logo'}/>
              </Link>
                <h4 className='ms-4 ps-1 my-md-5 pt-md-4'>{heading}</h4>
                  <Swiper
                    slidesPerView={1.7}
                    centeredSlides={true}
                    spaceBetween={32}
                    touchRatio={1}
                    className="mySwiper  py-3 px-2"
                  >
                    {
                      logincards.map((loginItem, index) => (
                        <SwiperSlide key={index}>
                          <div className='loginSwiperCard position-relative'>
                            <Image src={loginItem.cards_image} width={183} height={286} alt={'Satyajit Sutradhar'}/>
                            <p>{loginItem.cards_description}</p>
                            <div className='ms-md-5 mt-md-4'>
                              <h4>{loginItem.cards_name}</h4>
                              <label>{loginItem.cards_short_description}</label>
                            </div>
                          </div>
                        </SwiperSlide>
                      ))
                    }
                </Swiper>
              </div>
            </Col>

            <Col lg={5}>
               <div className='loginAccount'>
                <h3>{formheading}</h3>
                <p>{formsubheading}</p>
                  <Tab.Container id="tabs-example"  defaultActiveKey="first">
                    <div className='tabsConnect'>
                      <Nav className="navTabs">
                        <Nav.Item>
                          <Nav.Link eventKey="first">Register</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="second">Login</Nav.Link>
                        </Nav.Item>
                      </Nav>
                    </div>
                    
                    <Tab.Content>
                      <Tab.Pane eventKey="first">
                        <Regsiter/>
                      </Tab.Pane>
                      <Tab.Pane eventKey="second">
                        <Login/>
                      </Tab.Pane>
                    </Tab.Content>

                  </Tab.Container>
                </div>
            </Col>
        </Row>
        </div>
    </section>
  )
}

export default LoginFlow;