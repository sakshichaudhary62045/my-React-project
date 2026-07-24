import menu from "../assets/images/food menu.jpg";

function Gallery() {
  return (
    <div>
      <h1>Gallery</h1>

      <img src={menu} alt="Food" width="250" />

      <img src={menu} alt="Food" width="250" />

      <img src={menu} alt="Food" width="250" />
    </div>
  );
}

export default Gallery;