import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSlider from '../components/home/HeroSlider';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Giakaa - Growth for All | AI-First Consulting Firm</title>
        <meta
          name="description"
          content="Empowering enterprises to compete with industry giants by delivering world-class technology solutions, streamlined operations, and specialized expertise."
        />
        <meta property="og:title" content="Giakaa - Growth for All" />
        <meta
          property="og:description"
          content="AI-first consulting firm delivering high-impact solutions across 40+ industries"
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.origin} />
      </Helmet>

      <div>
        {/* Hero Slider Section */}
        <HeroSlider />

        {/* Services Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Services</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our offerings are designed to drive meaningful outcomes, enhance customer
                experiences, and revolutionize industries with efficiency and speed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="card hover:transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="text-giakaa-blue text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-padding bg-giakaa-dark text-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Global Scale. Local Expertise. Proven Results.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-5xl font-bold text-giakaa-green mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg text-gray-300">{stat.label}</div>
                  {stat.growth && (
                    <div className="text-sm text-giakaa-green mt-1">{stat.growth}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Giakaa Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Why Giakaa</h2>
              <p className="text-xl text-gray-600">
                The intelligent partner for your digital transformation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whyGiakaa.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-blue-50 rounded-lg p-6 mb-4 inline-block">
                    <div className="text-giakaa-blue text-5xl">{item.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Data
const services = [
  {
    icon: '🎯',
    title: 'Strategy & Digital Transformation',
    description:
      'Accelerating growth and resilience by shaping smart strategies and optimizing processes.',
  },
  {
    icon: '💻',
    title: 'Application Services',
    description:
      'Building innovative applications that drive business value and customer engagement.',
  },
  {
    icon: '☁️',
    title: 'Cloud Services',
    description:
      'Enabling cloud adoption and modernization for scalability and operational excellence.',
  },
  {
    icon: '🤖',
    title: 'Data, Analytics & AI',
    description:
      'Leveraging data and AI to deliver actionable insights and intelligent automation.',
  },
  {
    icon: '♻️',
    title: 'Sustainability & ESG',
    description:
      'Driving sustainable practices and ESG compliance for long-term impact.',
  },
  {
    icon: '🔐',
    title: 'Cybersecurity',
    description:
      'Protecting digital assets with comprehensive security solutions and strategies.',
  },
];

const stats = [
  { value: '20+', label: 'Countries', growth: '+5 This Year' },
  { value: '24/7', label: 'Global' },
  { value: '240+', label: 'Projects Delivered', growth: '+20% Growth YoY' },
  { value: '40+', label: 'Industries Expertise' },
];

const whyGiakaa = [
  {
    icon: '✨',
    title: 'Built for the AI Era',
    description:
      'Purpose-built with artificial intelligence at our core, delivering adaptive systems that learn and improve over time.',
  },
  {
    icon: '⚡',
    title: 'Rapid, High-Impact Delivery',
    description:
      'Combining agile methodologies and modern engineering to deliver solutions 3-5x faster.',
  },
  {
    icon: '📊',
    title: 'ROI-Focused Approach',
    description:
      'Every engagement is designed to deliver measurable outcomes and business value.',
  },
];

export default HomePage;