"use client";

interface GetwayMethodsProps {
  methods: {
    id: number;
    name: string;
    key: string;
    image: string;
  }[];
  selectedGateway: string;
  setSelectedGateway: (value: string) => void;
}

const GetwayMethods = ({
  methods,
  selectedGateway,
  setSelectedGateway,
}: GetwayMethodsProps) => {
  return (
    <div
      className="mt-6 space-y-4 rounded-lg border border-gray-200 border-dashed p-4 shadow-sm sm:p-6 w-full"
      dir="ltr"
    >
      <h3 className="text-lg font-semibold text-gray-900">Payment Method</h3>
      <div className="grid grid-cols-1 gap-4">
        {methods?.map((method) => (
          <div key={method.id} className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="radio"
                id={`gateway-${method.id}`}
                name="gateway"
                value={method.key}
                checked={selectedGateway === method.key}
                onChange={() => setSelectedGateway(method.key)}
                className="h-4 w-4 border-gray-300 text-cyan-600 focus:ring-cyan-500"
              />
              <label
                htmlFor={`gateway-${method.id}`}
                className="ms-3 text-sm font-medium text-gray-900"
              >
                {method.name}
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetwayMethods;
