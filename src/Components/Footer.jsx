import React from "react";

const Footer = () => {
  return (
    <>
    <hr />
    <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-4 text-sm">
      <div>
        <h1 className="mb-5 w-35 font-bold">HAM THE CREATOR</h1>
        <p className="w-full md:w-2/3 text-gray-600">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus
          sapiente ab laudantium, eligendi consectetur voluptas non optio ea
          neque nemo cupiditate ratione expedita ipsa perspiciatis maiores,
          provident quidem iusto modi.
        </p>
      </div>
      <div>
        <h1 className="mb-5 w-35 font-bold">COMPANY</h1>
      <ul className="flex flex-col gap-1 text-gray-600">
      <li>HOME</li>
      <li>ABOUT</li>
      <li>CONTACT</li>
      <li>COMPLAIN</li>
      </ul>
      </div>
      <div>
        <h1 className="mb-5 w-35 font-bold">GET IN TOUCH</h1>
      <ul className="flex flex-col gap-1 text-gray-600">
      <a href="tel:+923259109176">+92 325 910 9176</a>
      <a href="email:hamzashakirr22@gmail.com">hamzashakirr22@gmail.com</a>

      </ul>
      </div>
    </div>
    </>
  );
};

export default Footer;
