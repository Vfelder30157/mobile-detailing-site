export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 p-6 md:p-10">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">[Your Business Name]</h1>
        <p className="text-lg text-gray-500">Mobile Auto Detailing in Metro Atlanta</p>
        <p className="text-red-600 text-md mt-2 font-semibold">Introductory Offer: Essential Detail only $65 for a limited time!</p>
      </header>

      <section className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 mb-16">
        {[
          {
            name: "Essential Detail",
            price: "$85 (Sedan) / $105 (SUV/Truck)",
            features: [
              "Hand wash & dry",
              "Wheels cleaned & dressed",
              "Interior vacuum",
              "Glass cleaned",
              "Dashboard wiped"
            ]
          },
          {
            name: "Complete Detail",
            price: "$160 (Sedan) / $190 (SUV/Truck)",
            features: [
              "Everything in Essential",
              "Surface conditioning",
              "Floor mats shampooed",
              "Spray wax (3-month protection)",
              "Door jambs cleaned"
            ]
          },
          {
            name: "Signature Detail",
            price: "$220 (Sedan) / $260 (SUV/Truck)",
            features: [
              "Everything in Complete",
              "Clay bar treatment",
              "Paint decontamination",
              "Sealant (6-month protection)",
              "Steam interior clean"
            ]
          },
          {
            name: "Ceramic Package",
            price: "Starting at $450+",
            features: [
              "Signature Detail included",
              "1-year ceramic coating",
              "Paint correction",
              "Trim restoration",
              "Wheel faces coated"
            ]
          }
        ].map(({ name, price, features }) => (
          <div key={name} className="border rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">{name}</h2>
            <p className="text-gray-600 mb-4">{price}</p>
            <ul className="list-disc list-inside text-sm space-y-1">
              {features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <h3 className="text-2xl font-semibold mb-4">Add-On Services</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Pet Hair Removal — $25+</li>
          <li>Maintenance Plan — Custom Quote</li>
        </ul>
      </section>

      <section className="mb-12">
        <h3 className="text-2xl font-semibold mb-4 text-center">Book Your Appointment</h3>
        <div className="max-w-xl mx-auto">
          <form className="grid gap-4">
            <input className="border rounded p-2" type="text" placeholder="Full Name" required />
            <input className="border rounded p-2" type="tel" placeholder="Phone Number" required />
            <input className="border rounded p-2" type="email" placeholder="Email Address" required />
            <textarea className="border rounded p-2" rows="4" placeholder="Service Requested + Vehicle Type"></textarea>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">Submit Request</button>
          </form>
        </div>
      </section>

      <section className="mb-12">
        <h3 className="text-2xl font-semibold mb-4 text-center">Customer Testimonials</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <blockquote className="border-l-4 border-blue-500 pl-4 text-sm text-gray-600">
            “Professional and fast — my car hasn’t looked this good since I bought it.” – Amanda R.
          </blockquote>
          <blockquote className="border-l-4 border-blue-500 pl-4 text-sm text-gray-600">
            “They came to my office and detailed my SUV while I worked. Perfect!” – Marcus W.
          </blockquote>
          <blockquote className="border-l-4 border-blue-500 pl-4 text-sm text-gray-600">
            “The Signature Detail was worth every penny. Super clean and smells amazing.” – Jordan P.
          </blockquote>
        </div>
      </section>

      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-4 text-center">Service Area</h3>
        <p className="text-center text-gray-600 mb-4">Proudly serving Metro Atlanta including:</p>
        <ul className="text-center text-sm text-gray-700 space-y-1">
          <li>Atlanta • Marietta • Smyrna • Decatur • Alpharetta • Roswell</li>
          <li>Sandy Springs • Douglasville • College Park • Fayetteville</li>
        </ul>
      </section>

      <footer className="text-center text-sm text-gray-500">
        <p>Serving homes, offices, and apartments across Metro Atlanta</p>
        <p>Mobile. Professional. Reliable.</p>
      </footer>
    </div>
  );
}
