import Image from "next/image";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

interface Store {
  name: string;
  image: string;
  phone: string;
  address: string;
  email: string;
  location: string;
}

const StoreLocationCard = ({ store }: { store: Store }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md" dir="ltr">
      <div className="relative md:h-96 h-56 w-full mb-4 rounded-lg overflow-hidden">
        <Image
          src={store.image}
          alt={`Store ${store.name}`}
          fill
          className="object-cover"
          unoptimized={true}
        />
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-[#e1e1e1] pb-3 text-left">
        {store.name}
      </h3>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-1">
          <FaPhone className="w-4 h-4 text-cyan-500 ml-2" />
          <a
            href={`tel:${store.phone}`}
            className="flex cursor-pointer items-center font-semibold text-justify text-cyan-500"
          >
            <span className="">{store.phone.slice(0, 3)}</span>
            <div className="mx-1">-</div>
            <span className="text-black">{store.phone.slice(3, 11)}</span>
          </a>
        </div>

        <div className="flex items-center gap-1">
          <FaMapMarkerAlt className="w-4 h-4 text-cyan-500 ml-2" />
          <p className="text-sm text-gray-600 flex-1 text-left">
            {store.address}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <FaEnvelope className="w-4 h-4 text-cyan-500 ml-2" />
          <a
            href={`mailto:${store.email}`}
            className="text-sm text-cyan-600 hover:underline"
          >
            {store.email}
          </a>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg overflow-hidden">
        <h4 className="text-gray-700 font-semibold p-4 text-left">
          Our Store on the Map
        </h4>

        <div className="flex flex-col md:flex-row">
          <div className="bg-gray-100 p-4 md:w-1/3">
            <div className="flex items-center mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="25"
                height="25"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#48b564"
                  d="M35.76,26.36h0.01c0,0-3.77,5.53-6.94,9.64c-2.74,3.55-3.54,6.59-3.77,8.06	C24.97,44.6,24.53,45,24,45s-0.97-0.4-1.06-0.94c-0.23-1.47-1.03-4.51-3.77-8.06c-0.42-0.55-0.85-1.12-1.28-1.7L28.24,22l8.33-9.88	C37.49,14.05,38,16.21,38,18.5C38,21.4,37.17,24.09,35.76,26.36z"
                ></path>
                <path
                  fill="#fcc60e"
                  d="M28.24,22L17.89,34.3c-2.82-3.78-5.66-7.94-5.66-7.94h0.01c-0.3-0.48-0.57-0.97-0.8-1.48L19.76,15	c-0.79,0.95-1.26,2.17-1.26,3.5c0,3.04,2.46,5.5,5.5,5.5C25.71,24,27.24,23.22,28.24,22z"
                ></path>
                <path
                  fill="#2c85eb"
                  d="M28.4,4.74l-8.57,10.18L13.27,9.2C15.83,6.02,19.69,4,24,4C25.54,4,27.02,4.26,28.4,4.74z"
                ></path>
                <path
                  fill="#ed5748"
                  d="M19.83,14.92L19.76,15l-8.32,9.88C10.52,22.95,10,20.79,10,18.5c0-3.54,1.23-6.79,3.27-9.3	L19.83,14.92z"
                ></path>
                <path
                  fill="#5695f6"
                  d="M28.24,22c0.79-0.95,1.26-2.17,1.26-3.5c0-3.04-2.46-5.5-5.5-5.5c-1.71,0-3.24,0.78-4.24,2L28.4,4.74	c3.59,1.22,6.53,3.91,8.17,7.38L28.24,22z"
                ></path>
              </svg>
              <span className="font-medium">Google Maps Navigation</span>
            </div>
            <p className="text-xs text-gray-600 mb-4">
              Online navigation with Google Maps
            </p>
            <a
              href={store.location}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white text-sm px-4 py-2 rounded-md transition-colors"
            >
              Navigate
            </a>
          </div>

          <div className="md:w-2/3 h-48">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d846.8843807674531!2d54.359377!3d31.8919897!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fa6196cb6c52e05%3A0xa434a63e96844ef2!2sMaryamabadi!5e0!3m2!1sen!2s!4v1749587398063!5m2!1sen!2s"
              className="w-full h-full"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreLocationCard;
