import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const MenuCollection = (props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const closeViewer = () => setIsMenuOpen(false);
  const openViewer = () => setIsMenuOpen(true);

  // Convert image array to lightbox format
  const slides = props.images?.map(img => ({ src: img })) || [];

  return (
    <>
      {isMenuOpen && (
        <Lightbox
          open={isMenuOpen}
          close={closeViewer}
          slides={slides}
          index={currentImage}
          styles={{
            container: { zIndex: 9999 }
          }}
        />
      )}
      <div
        className="w-32 h-32 md:w-48 flex flex-col md:h-48"
        onClick={openViewer}
      >
        <div className="w-full h-full overflow-hidden rounded-lg">
          <img
            src={props.images[0]}
            alt="menu"
            className="w-full h-full transform transition duration-400 rounded-lg hover:scale-110 object-cover"
          />
        </div>
        <div>
          <strong>{props.menuTitle}</strong>
          <p>{props.pages}</p>
        </div>
      </div>
    </>
  );
};

export default MenuCollection;
