import { useState } from "react";
import Axios from "axios"

function CountryInfo() {
  const[country, setCountry] = useState("");
  const[data,setData] = useState(null);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState("");


  const fetchCountry = async ()=> {
    try{
      if(!country){
        setError("Please Enter a Country Name ");
        return;
      }
      setLoading(true);
      setError("");

        let res = await Axios.get(`https://restcountries.com/v3.1/name/${country}?fullText=true
`);
          console.log(res.data[0]);
          setData(res.data[0]);

    }
    catch(error){
      console.log(error,"Error in Fetching Data");
      setError("Country Not found...");
    }
    finally{
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center min-h-screen bg-blue-200 ">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Country Information
      </h1>

      <div className="flex gap-5">
        <input
          type="text"
          placeholder="Enter Country Name"
        
          className="border-2 border-gray-400 px-4 py-2 rounded-lg w-64"
          value = {country}
          onChange={(event) => setCountry(event.target.value)}

        />

        <button className="bg-blue-500 px-4 py-2 rounded font-medium text-white hover:bg-blue-600"
        onClick={fetchCountry}>
          Search
        </button>
      </div>
      {loading && (
        <p className = "text-gray-500 mt-3 ">Loading Country Details... </p>
      )}

      {error && <p className="text-red-800 font-semibold mt-3">{error}</p>}


      {
        data && (
          <div className="mt-6 bg-amber-100 shadow-md p-5 rounded-2xl " >
            <img src={data.flags.png} alt={data.flags.alt} />
            <h2 className="font-bold text-3xl">{data.name.common}</h2>
            <p>
              <span>Capital:</span>
              {data.capital[0]}
            </p>
            <p>
              <span>Region:</span>
              {data.region}

            </p>

            <p>
              <span>Population</span>
              {data.population.toLocaleString()}
            </p>

            <p>
              <span>Currency: </span>
              {Object.values(data.currencies)[0].symbol}(
                {Object.values(data.currencies)[0].name}
              )
            </p>
          </div>
        )}
    </div>
  );
}

export default CountryInfo;
