import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaHeart, FaRegHeart } from 'react-icons/fa';
import type { Listing } from '../types';

interface ListingCardProps {
  listing: Listing;
}

const ListingCard = ({ listing }: ListingCardProps) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleCardClick = () => {
    navigate(`/listing/${listing._id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? listing.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === listing.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      className="cursor-pointer group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:translate-y-[-3px] transition-all duration-300"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        <img
          src={listing.images[currentImageIndex]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src =
              'https://via.placeholder.com/400x400?text=No+Image';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white/100 hover:scale-110 transition-transform shadow-md"
        >
          {isFavorite ? (
            <FaHeart className="text-airbnb-red text-xl" />
          ) : (
            <FaRegHeart className="text-gray-800 text-xl drop-shadow-lg" />
          )}
        </button>

        {/* Image Navigation */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <span className="text-base">←</span>
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <span className="text-base">→</span>
            </button>

            {/* Image Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1">
              {listing.images.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Listing Info */}
      <div className="space-y-1 px-2 pb-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 truncate text-sm md:text-base">
            {listing.location.city}, {listing.location.state}
          </h3>
          {listing.rating && (
            <div className="flex items-center space-x-1 bg-yellow-400/30 px-2 py-0.5 rounded-full text-xs font-semibold">
              <FaStar className="text-black text-[0.65rem]" />
              <span>{listing.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-gray-500 truncate">
          {listing.propertyType} · {listing.bedrooms} bedroom
          {listing.bedrooms > 1 ? 's' : ''}
        </p>

        <p className="text-sm text-gray-500">
          {listing.maxGuests} guest{listing.maxGuests > 1 ? 's' : ''} ·{' '}
          {listing.bathrooms} bath{listing.bathrooms > 1 ? 's' : ''}
        </p>

        <div className="pt-1 flex items-baseline space-x-1">
          <span className="font-semibold text-gray-900 text-base md:text-lg">
            ${listing.price}
          </span>
          <span className="text-sm text-gray-500">night</span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
