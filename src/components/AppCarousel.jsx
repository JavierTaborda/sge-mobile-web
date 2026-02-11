import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import { Autoplay } from "swiper/modules"

export default function AppCarousel() {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      loop
      slidesPerView={1.6}
      spaceBetween={20}
      className="max-w-md"
    >
      {["/s1.png", "/s2.png", "/s3.png", "/s4.png"].map((src) => (
        <SwiperSlide key={src}>
          <img src={src} className=" " />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
