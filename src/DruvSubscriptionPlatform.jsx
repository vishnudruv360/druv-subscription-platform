export default function DruvSubscriptionPlatform() {
  const plans = [
    {
      name: 'Starter',
      price: '₹199/month',
      features: ['Access to premium posts', 'Community access', 'Monthly webinars'],
    },
    {
      name: 'Professional',
      price: '₹999/month',
      features: ['Everything in Starter', 'Exclusive video courses', 'Founder networking', 'Priority support'],
    },
    {
      name: 'VIP Mentorship',
      price: '₹4999/month',
      features: ['1-on-1 mentorship', 'Investor sessions', 'Private community', 'Startup guidance'],
    },
  ];

  const creators = [
    {
      name: 'Startup Mentor',
      category: 'Business & Startup',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Tech Trainer',
      category: 'Programming & IT',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Finance Coach',
      category: 'Finance & Investment',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              DRUV360° Exclusive Creator Subscription Platform
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Build communities, monetize premium content, and grow your creator business with subscriptions, mentorships, courses, and networking.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-indigo-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Start as Creator
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-indigo-700 transition">
                Explore Content
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-white/20">
            <div className="space-y-5">
              <div className="bg-white/20 p-4 rounded-2xl">
                <h3 className="text-xl font-semibold">Premium Courses</h3>
                <p className="text-gray-200">Access startup, IT, business & investment programs.</p>
              </div>

              <div className="bg-white/20 p-4 rounded-2xl">
                <h3 className="text-xl font-semibold">UPI Subscription Access</h3>
                <p className="text-gray-200">Easy recurring payments for Indian users.</p>
              </div>

              <div className="bg-white/20 p-4 rounded-2xl">
                <h3 className="text-xl font-semibold">Private Community</h3>
                <p className="text-gray-200">WhatsApp & Telegram integrated networking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Platform Features</h2>
          <p className="text-gray-600 mb-12">
            Everything creators need to monetize and grow.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Video & Course Hosting',
              'Creator Dashboard',
              'Subscription Management',
              'UPI & Razorpay Payments',
              'Community Access',
              'Analytics & Insights',
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
              >
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creators */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
            <div>
              <h2 className="text-4xl font-bold">Top Creators</h2>
              <p className="text-gray-600 mt-2">
                Join exclusive communities and premium learning.
              </p>
            </div>

            <button className="bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
              Become a Creator
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {creators.map((creator, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{creator.name}</h3>
                  <p className="text-indigo-600 mt-2">{creator.category}</p>

                  <button className="mt-5 w-full bg-indigo-700 text-white py-3 rounded-2xl hover:bg-indigo-800 transition">
                    Subscribe
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Subscription Plans</h2>
          <p className="text-gray-600 mb-12">
            Flexible plans for learners, creators, and founders.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-xl border hover:scale-105 transition"
              >
                <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
                <div className="text-4xl text-indigo-700 font-bold mb-6">
                  {plan.price}
                </div>

                <ul className="space-y-4 text-left mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="text-green-500">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-indigo-700 text-white py-3 rounded-2xl hover:bg-indigo-800 transition">
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-700 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">
            Launch Your Premium Community Today
          </h2>

          <p className="text-lg text-indigo-100 mb-8">
            Build a creator business with subscriptions, mentorships, and exclusive content.
          </p>

          <button className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition">
            Start Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">DRUV360°</h3>
            <p>
              India’s next-generation creator subscription and startup community platform.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>Creators</li>
              <li>Courses</li>
              <li>Communities</li>
              <li>Mentorships</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>About</li>
              <li>Careers</li>
              <li>Partners</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>info@druv360.com</li>
              <li>Kerala, India</li>
              <li>+91 9876543210</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 DRUV360°. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
