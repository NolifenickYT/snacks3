import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Adryin's Snacks
          </h1>
          <p className="text-gray-400 text-lg">
            Your school's trusted snack partner
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Mission */}
          <section>
            <h2 className="text-3xl font-bold text-gray-300 mb-6">
              Our Mission
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Adryin's Snacks was founded with a simple mission: to provide
              students with quality snacks and drinks at affordable prices. We
              believe that every student deserves access to delicious, premium
              snacks without breaking the bank.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We're committed to offering a wide variety of products, from
              classic sodas and energy drinks to favorite chips and candies, all
              sourced and priced with students in mind.
            </p>
          </section>

          {/* What We Offer */}
          <section>
            <h2 className="text-3xl font-bold text-gray-300 mb-6">
              What We Offer
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-300 mb-3">
                  Quality Products
                </h3>
                <p className="text-gray-400">
                  We carefully select snacks and drinks that students love, from
                  trusted brands like Dr Pepper, Monster Energy, and more.
                </p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-300 mb-3">
                  Affordable Prices
                </h3>
                <p className="text-gray-400">
                  Our pricing is designed for students. Chips and candy start at
                  just $1, Dr Pepper at $2, and energy drinks at $4.
                </p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-300 mb-3">
                  Easy Ordering
                </h3>
                <p className="text-gray-400">
                  Browse, order, and choose your payment method - online with
                  Stripe or in person at the school.
                </p>
              </div>
            </div>
          </section>

          {/* Our Story */}
          <section>
            <h2 className="text-3xl font-bold text-gray-300 mb-6">Our Story</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Adryin's Snacks started as a small initiative to make quality
              snacks more accessible to students at school. What began as a
              simple idea has grown into a trusted snack destination that
              students rely on every day.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We pride ourselves on maintaining high standards, offering
              variety, and delivering exceptional service. Whether you're
              looking for your favorite soda, a quick snack between classes, or
              an energy boost for studying, we've got you covered.
            </p>
          </section>

          {/* Values */}
          <section>
            <h2 className="text-3xl font-bold text-gray-300 mb-6">
              Our Values
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-300 mb-1">Quality</h4>
                  <p className="text-gray-400">
                    We offer premium products from trusted brands
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-300 mb-1">
                    Affordability
                  </h4>
                  <p className="text-gray-400">
                    Competitive pricing designed for student budgets
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-300 mb-1">Reliability</h4>
                  <p className="text-gray-400">
                    Consistent availability and service you can count on
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-300 mb-1">
                    Student Focus
                  </h4>
                  <p className="text-gray-400">
                    Everything we do is designed with students in mind
                  </p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
