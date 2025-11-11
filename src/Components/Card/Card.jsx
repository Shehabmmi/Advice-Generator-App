import React, { useEffect, useState } from "react";
import { Pause, Dice5 } from "lucide-react";
import axios from "axios";

export default function Card() {
  const [quote, setQuote] = useState(null);

  async function getQuote() {
    try {
      const { data } = await axios.get("https://api.adviceslip.com/advice");
      setQuote(data.slip);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800 p-4">
      {/* Card */}
      <div className="bg-gray-600 text-white p-6 md:p-10 rounded-xl w-full max-w-xl shadow-xl relative">
        
        <h4 className="text-center mb-4 text-green-300 uppercase tracking-[0.1rem] text-sm">
          Advice #{quote?.id || '100'}
        </h4>

        <q className="text-xl font-semibold text-center block">
          {quote?.advice || "Loading..."}
        </q>

        {/* Pause + Lines */}
        <div
          className="relative flex items-center justify-center my-3
            before:content-[''] before:absolute before:left-0 before:top-1/2 
              before:-translate-y-1/2 before:w-[30%] md:before:w-[40%] lg:before:w-[45%] 
              before:h-px before:bg-gray-400
            after:content-[''] after:absolute after:right-0 after:top-1/2 
              after:-translate-y-1/2 after:w-[30%] md:after:w-[40%] lg:after:w-[45%] 
              after:h-px after:bg-gray-400
          "
        >
          <Pause className="relative z-10 w-6 h-6" />
        </div>

        {/* Dice Button */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
          <div onClick={getQuote} 
               className="w-12 h-12 bg-green-300 rounded-full flex items-center justify-center hover:animate-spin cursor-pointer">
            <Dice5 className="w-6 h-6 text-black" />
          </div>
        </div>

      </div>
    </div>
  );
}
