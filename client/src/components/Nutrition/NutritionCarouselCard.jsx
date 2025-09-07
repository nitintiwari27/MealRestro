import React from "react";

const NutritionCarouselCard = ({ image, title }) => {
  return (
    <div className="h-full">
      <div className="flex flex-col px-2 items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-full h-300px object-cover rounded-lg sm:h-200px sm:object-fit"
        />
      </div>
      <div className="text-sm my-1 text-center font-light md:text-xl">
        {title}
      </div>
    </div>
  );
};

export default NutritionCarouselCard;
