import React from "react";
// import { Instagram } from "lucide-react";

const MinimalLanding = () => {
  return (
    <div className="min-h-screen text-white p-10">
      <div className="flex gap-10">
        <div className="w-[70%]">
          <img src="/market.webp" alt="stock market" />
        </div>

        <div className="w-[25%] flex flex-col gap-4">
          <a href="https://rohitaingh169384.systeme.io/45ddb85c" target="_blank" className="border p-2 rounded ">
            <div className="flex gap-2 justify-center cursor-pointer">
              <img src="/telegram.png" alt="icon" className="h-6 w-6" />
              <span>Join Telegram</span>
            </div>
          </a>

          <a href="https://superprofile.bio/sharetrader" target="_blank" className="border p-2 rounded text-center mt-4 cursor-pointer" >
            Make payment
          </a >
          <div className="h-[65%]">
            <img
              src="/market-2.jpg"
              alt="stock market"
              className="object-cover h-[100%] w-[100%]"
            />
          </div>
        </div>
      </div>

      {/* Footer (optional) */}
      <footer className=" mx-auto mt-4  text-center text-sm text-neutral-500">
        © {new Date().getFullYear()}
      </footer>
    </div>
  );
};
export default MinimalLanding;
