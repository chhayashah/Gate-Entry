import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Client.css";
import Heymate from '../../utils/Heymate.png'
import Icp from '../../utils/icp.jpg'
import Soddy from '../../utils/Soddy.png';
import next from '../../utils/nest.png';
import Rao from '../../utils/Rao.png';
import TPX from '../../utils/TPX.png';

const clients = [
  { name: "Radyas Inc.", logo:Soddy },
  { name: "Rao Associate", logo:Rao  },
  { name: "Nidan Technologies Pvt. Ltd.", logo: next },
  { name: "Heymate", logo: Heymate },
  { name: "TPXcelerator", logo: TPX },
  { name: "ICP", logo: Icp } 
];

const Client = () => {
  return (
      <section className="clients-section">
      <h2 className='clients'>Our Clients</h2>
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={3}
        spaceBetween={30}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        className="clients-swiper"
          >
              {clients.map((client, index) => (
          <SwiperSlide key={index}>
            <div className="client-card">
              <img src={client.logo} alt={client.name} />
              <p>{client.name}</p>
            </div>
          </SwiperSlide>
        ))} 
          </Swiper>
          </section>
  )
}

export default Client