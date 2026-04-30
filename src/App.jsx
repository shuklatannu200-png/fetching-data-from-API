import useFetch from "./hooks/useFetch";


function App() {
  const { data: photos, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading)
    return (
      <h2 className="flex justify-center items-center h-screen text-2xl bg-black text-white ">
        Loading...
      </h2>
    );

  if (error)
    return (
      <h2 className="text-red-500 text-center mt-10">
        Error: {error}
      </h2>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">
       PHOTOS
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {photos &&
          photos.map((photos) => (
            <div
              key={photos.id}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <img
                src={photos.images?.[0]}
                alt={photos.title}
                className="h-40 w-full object-cover rounded-md mb-3"
              />

              <h3 className="font-semibold text-lg">
                {photos.title}
              </h3>

              <p className="text-green-600 font-bold mt-2">
                ₹{photos.price}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;