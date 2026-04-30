const Property = ({
  image,
  type,
  bedrooms,
  bathrooms,
  surface,
  address,
  rent,
  date,
  available,
}) => {
  return (
    <div className="relative">
      <div
        className={`flex flex-col bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ${
          !available ? "blur-[2px] opacity-70 pointer-events-none" : ""
        }`}
      >
        <img src={image} alt={type} className="w-full h-48 object-cover" />

        <div className="p-4">
          <h2 className="text-xl font-bold mb-2">{type}</h2>
          <p className="text-gray-600 mb-2">{address}</p>
          <p className="text-lg font-bold text-blue-500 mb-2">
            ${rent}/month
          </p>
          <p className="text-gray-600 mb-2">
            {bedrooms} bedrooms, {bathrooms} bathrooms, {surface} sq ft
          </p>
          <p className="text-gray-600 mb-2">Available from: {date}</p>
        </div>
      </div>

      {!available && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
          <span className="bg-white px-4 py-2 rounded-md font-semibold text-red-500">
            Not Available
          </span>
        </div>
      )}
    </div>
  );
};

export default Property;