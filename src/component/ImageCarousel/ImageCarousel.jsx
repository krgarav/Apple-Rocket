import React from "react";
import Slider from "react-slick";

const images = import.meta.glob("../../assets/carousel/*.{jpg,png,jpeg,svg}", {
  eager: true,
  import: "default",
});


const imageArray = Object.values(images);
console.log(imageArray);
const ImageCarousel = () => {
  const settings = {
    dots: true, // show navigation dots
    infinite: true, // infinite loop
    speed: 500, // transition speed
    slidesToShow: 1, // number of slides to show
    slidesToScroll: 1, // number of slides to scroll
    autoplay: true, // auto-play
    autoplaySpeed: 3000, // 3 seconds
    pauseOnHover: true, // pause when hovered
    arrows: true, // show prev/next arrows
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <Slider {...settings}>
        {imageArray.map((img, idx) => (
          <div key={idx}>
            <img
              src={img}
              alt={`Slide ${idx + 1}`}
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageCarousel;
