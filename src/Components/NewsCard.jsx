import React from "react";
import { FaRegEye, FaShareAlt, FaStar, FaRegBookmark } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    image_url,
    author,
    published_date,
    details,
    total_view,
    rating,
  } = news;

  return (
    <div className="card bg-base-100 shadow  rounded-lg p-4 space-y-4">
      {/* Top: Author & Actions */}
      <div className="flex justify-between bg-base-200 p-5 rounded-xl items-center">
        <div className="flex items-center space-x-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author?.name}</h3>
            <p className="text-xs text-gray-500">
              {new Date(author?.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-500 text-lg">
          <FaRegBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold leading-snug">{title}</h2>

      {/* Image */}
      <figure>
        <img
          src={image_url}
          alt={title}
          className="w-full h-56 object-cover rounded-md"
        />
      </figure>

      {/* Description */}
      <p className="text-sm text-accent">
        {details.slice(0, 250)}...
        <span className="text-red-500 font-semibold ml-1 cursor-pointer">
          {" "}
          <br />
          Read More
        </span>
      </p>

      {/* Footer: Rating & Views */}
      <div className="flex justify-between items-center border-t border-gray-300 pt-3 text-sm text-gray-500">
        <div className="flex items-center gap-1 text-orange-500">
          {Array.from({ length: rating?.number || 0 }).map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="ml-1 text-gray-800">{rating?.number}</span>
        </div>
        <div className="flex items-center gap-1">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
