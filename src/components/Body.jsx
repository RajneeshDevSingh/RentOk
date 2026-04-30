import Property from "./Property"

const Body = ({ Data }) => {
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Available Properties</h1>
      <div className="flex justify-around gap-4 flex-wrap">
        {Data.map((data)=>
         <Property key={data.id} image={data.image} type={data.type} bedrooms={data.bedrooms} bathrooms={data.bathrooms} surface={data.surface} address={data.address} rent={data.rent} date={data.date} available={data.available}/>)}
      </div>
    </div>
  )
}

export default Body