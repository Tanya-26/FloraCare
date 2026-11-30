export default function PlantCard() {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm">
      <div className="h-40 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-500">
        [Plant Image Placeholder]
      </div>
      <h3 className="font-semibold text-lg text-gray-800">Monstera Deliciosa</h3>
      <p className="text-sm text-gray-600">Status: Healthy</p>
    </div>
  );
}