import Button from "../ui/Button";

export default function Hero() {
  return (
    // py-20 = big space on top and bottom. text-center = center the text.
    <section className="bg-gradient-to-b from-indigo-50 to-white px-6 py-20 text-center">
      {/* Small badge above the headline */}
      <p className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700">
        Online booking for small businesses
      </p>

      {/* text-4xl on phones, text-6xl on larger screens (md:) */}
      <h1 className="mx-auto max-w-3xl text-4xl font-bold text-gray-900 md:text-6xl">
        Let customers book you in 60 seconds
      </h1>
      <h2 className="text-2xl font-semibold text-gray-600 mt-4">
        welcome to BookEasy
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
        No more WhatsApp messages and double bookings. Share one link and
        manage every appointment in one place.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <Button>Start free</Button>
        <Button variant="outline">See how it works</Button>
      </div>
    </section>
  );
}