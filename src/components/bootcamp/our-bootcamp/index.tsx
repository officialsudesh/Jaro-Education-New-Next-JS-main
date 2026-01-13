import React from "react";
//{ useState }
// import Image from 'next/image' ;
import { Container } from "react-bootstrap";
//Row, Col
// import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
// import { Navigation } from "swiper/modules";
// import SwiperCore from 'swiper';
import { VoiceBootcampProps } from "@/type/bootcamp";
// import VoiceBootcampImage from '../../../../public/images/voice-bootcamp.png';
// import RightArrow from '../../../../public/svgs/voice-next-arrow.svg';
// import LeftArrow from '../../../../public/svgs/voice-prev-arrow.svg';
import styles from "./ourBootcamp.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";
import TestimonialEmbed from "@/components/free-listing-details/wall-off-fame/walloffame-irame";

const VoiceOurBootcamp: React.FC<VoiceBootcampProps> = ({ heading }) => {
  // const [showPrev, setShowPrev] = useState(false);

  // useEffect(() => {
  //     SwiperCore.use([Navigation]); // Ensure Swiper recognizes Navigation module
  // }, []);

  // const handleNextClick = () => {
  //     setShowPrev(true); // Show the prev button when clicking next
  // };

  const animations = [
    {
      selector: ".voice-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);

  return (
    <section className={`${styles.voiceBootcamp}  secPad`}>
      <Container className={`${styles.voiceContainer}`}>
        <div className="voice-gsap-element">
          <h3
            className="text-center mb-5"
            dangerouslySetInnerHTML={{ __html: `${heading}` }}
          ></h3>

          {/* <div className='position-relative'>
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={20}
                            speed={1000}
                            navigation={{
                                nextEl: ".custom-next",
                                prevEl: ".custom-prev",
                            }}
                            modules={[Navigation]}
                            className="mySwiper VoiceBootcampSwiper"
                        >
                            {cards.map((OurItem, index) => (
                                <SwiperSlide key={index}>
                                    <div className={styles.voiceContent}>
                                        <Row className='flex-md-row flex-column-reverse'>
                                            <Col md={6}>
                                                <p dangerouslySetInnerHTML={{ __html: `${OurItem.description}` }}></p>
                                                <h5>{OurItem.author_name}</h5>
                                                <span>{OurItem.author_designation}</span>
                                            </Col>
                                            <Col md={6}>
                                                <figure> 
                                                    <Image 
                                                        className={`${styles.voiceIcon} img-fluid`} 
                                                        width={400} 
                                                        height={630} 
                                                        src={OurItem.image} 
                                                        alt={'voice-banner-image'} 
                                                        style={{ borderRadius: '10px' }}
                                                    />
                                                </figure>
                                            </Col>
                                        </Row>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="bootcamp-custom-navigation">
                            <button 
                                className={`custom-prev ${showPrev ? 'show' : ''}`} 
                                style={{ display: showPrev ? 'block' : 'none' }}
                            >
                            <Image  src={LeftArrow} alt={'arrow'}/>
                            </button>
                            <button className="custom-next" onClick={handleNextClick}>
                                Next 
                                <Image className='ms-2' src={RightArrow} alt={'arrow'}/>
                            </button>
                        </div>
                    </div> */}
        </div>
        <div>
          <TestimonialEmbed />
        </div>
      </Container>
    </section>
  );
};

export default VoiceOurBootcamp;
