import Image from "next/image";

interface DeliveryMethodsProps {
  methods: {
    id: number;
    title: string;
    image: string;
  }[];
  selectedCarrier: number;
  setSelectedCarrier: (id: number) => void;
}

export const DeliveryMethods = ({
  methods,
  selectedCarrier,
  setSelectedCarrier,
}: DeliveryMethodsProps) => {
  return (
    <div
      className="space-y-4 rounded-lg border border-gray-200 border-dashed p-4 shadow-sm sm:p-6 w-full"
      dir="ltr"
    >
      <h3 className="text-lg font-semibold text-gray-900 ">Shipping Method</h3>
      <div className="grid grid-cols-1 gap-4">
        {methods?.map((method) => (
          <div key={method.id} className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="radio"
                id={`carrier-${method.id}`}
                name="carrier_id"
                value={method.id}
                checked={selectedCarrier === method.id}
                onChange={() => setSelectedCarrier(method.id)}
                className="h-4 w-4 border-gray-300 text-cyan-600 focus:ring-cyan-500"
              />
              <label
                htmlFor={`carrier-${method.id}`}
                className="ms-3 text-sm font-medium text-gray-900 -300"
              >
                <Image
                  src={method.image}
                  alt={""}
                  width={50}
                  height={50}
                  className="h-12 w-12 rounded-lg"
                />
                {method.title}
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
