import React from "react";

/* eslint-disable @next/next/no-img-element */
export default function Card2({text1="Default text", heading="Default heading", content}) {
  console.log(text1);
  
  return (
    <div className="max-w-xs rounded-md shadow-md bg-black text-gray-100">
      <img
        src="https://picsum.photos/seed/picsum/200/300"
        alt=""
        className="object-cover object-center w-full rounded-t-md h-72 bg-gray-500"
      />
      <div className="flex flex-col justify-between p-6 space-y-8">
        <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-wide">{heading}</h2>
          <p className="text-gray-400">
            {content||"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Esse quisquam quo libero sint aliquam ea eius adipisci ex, qui facere ipsa incidunt vel, consequuntur magni iste unde, odit facilis labore!"}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-gray-800 text-black"
        >
          {text1}
        </button>
      </div>
    </div>
  );
}

