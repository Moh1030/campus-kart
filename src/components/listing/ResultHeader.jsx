export default function ResultHeader({ total }) {
  return (
    <section className="mb-6">
      <h1 className="text-3xl font-bold text-gray-900">Browse Listings</h1>

      <p className="mt-2 text-sm text-gray-500">
        {total} item{total !== 1 ? "s" : ""} available
      </p>
    </section>
  );
}
