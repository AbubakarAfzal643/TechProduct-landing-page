import React, { useState } from "react";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Card base style for hover animations
  const cardBase =
    "p-6 rounded-lg shadow transition duration-1000 transform hover:-translate-y-1 hover:shadow-xl";

  return (
    <div className={darkMode ? "bg-gray-900  text-white" : "bg-gray-50  text-black"}>
      {/* Header */}
      <header
        className={
          darkMode
            ? "p-4 flex justify-between duration-1000 items-center bg-gray-800 text-white"
            : "p-4 flex justify-between duration-1000 items-center bg-white text-black border-b"
        }
      >
        <h1 className="text-2xl font-bold">TechProduct</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      {/* Hero */}
      <section
        className={
          darkMode
            ? "py-16 px-4 bg-gray-900 duration-1000  text-white text-center"
            : "py-16 px-4 bg-white duration-1000 text-black text-center"
        }
      >
        <h2 className="text-4xl text-center font-bold mb-4">Supercharge Your Workflow</h2>
        <p className="mb-6 text-lg max-w-2xl text-center mx-auto">
          Our SaaS tool helps you streamline tasks and improve productivity.
        </p>
        <button className="px-6 py-3 text-center rounded bg-blue-600 text-white hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>

      {/* Features */}
      <section
        className={
          darkMode
            ? "py-16 px-4 duration-1000 bg-gray-800 text-white"
            : "py-16 px-4 duration-1000  border rounded-2xl bg-white text-black"
        }
      >
        <h3 className="text-3xl font-bold text-center mb-10">Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              title: "Fast Performance",
              desc: "Optimized for speed and reliability.",
            },
            {
              title: "Easy Integration",
              desc: "Plug and play with your favorite tools.",
            },
            { title: "Secure", desc: "Built with security at its core." },
          ].map((feature, idx) => (
            <div
              key={idx}
              className={
                darkMode
                  ? `${cardBase} duration-1000 text-center bg-gray-700 text-white`
                  : `${cardBase} duration-1000 text-center rounded-2xl  bg-gray-100 text-black border`
              }
            >
              <h4 className="text-xl text-center font-semibold mb-2">{feature.title}</h4>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section
        className={
          darkMode
            ? "py-16 px-4 duration-1000 bg-gray-900 text-white"
            : "py-16 px-4 duration-1000  border rounded-2xl bg-gray-50 text-black"
        }
      >
        <h3 className="text-3xl font-bold text-center mb-10">
          What Our Users Say
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              quote: "This product changed the way we work. Highly recommended!",
              name: "Abubakar",
            },
            {
              quote: "Great support and fantastic features. 10/10.",
              name: "Arslan",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className={
                darkMode
                  ? `${cardBase} duration-1000 bg-gray-800 text-white`
                  : `${cardBase} duration-1000 bg-gray-100 text-black border`
              }
            >
              <p className="italic">"{t.quote}"</p>
              <p className="mt-4 font-semibold">- {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section
        className={
          darkMode
            ? "py-16 px-4 duration-1000 bg-gray-800 text-white text-center"
            : "py-16 px-4 duration-1000 text-center border rounded-2xl bg-white text-black"
        }
      >
        <h3 className="text-3xl font-bold text-center mb-10">Pricing</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { plan: "Free", price: "$0/mo" },
            { plan: "Basic", price: "$9/mo" },
            { plan: "Pro", price: "$29/mo" },
            { plan: "Enterprise", price: "$99/mo" },
          ].map((pkg, idx) => (
            <div
              key={idx}
              className={
                darkMode
                  ? `${cardBase} duration-1000 bg-gray-700 text-white`
                  : `${cardBase} duration-1000 bg-gray-100 text-black border`
              }
            >
              <h4 className="text-xl font-semibold mb-2">{pkg.plan}</h4>
              <p className="text-2xl font-bold mb-4">{pkg.price}</p>
              <button className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className={
          darkMode
            ? "py-16 px-4 duration-1000 bg-gray-900 text-white text-center"
            : "py-16 px-4 duration-1000  border rounded-2xl bg-gray-50 text-black text-center"
        }
      >
        <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
        <p className="mb-6 max-w-2xl mx-auto">
          Join thousands of users boosting their productivity today.
        </p>
        <button className="px-6 py-3 rounded bg-blue-600 text-white hover:bg-blue-700 transition">
          Sign Up Now
        </button>
      </section>

      {/* Footer */}
      <footer
        className={
          darkMode
            ? "py-6 text-center duration-1000 bg-gray-800 text-white"
            : "py-6 text-center duration-1000  border rounded-2xl  bg-white text-black border-t"
        }
      >
        <p>© 2025 TechProduct. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
