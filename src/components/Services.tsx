import React from 'react';
import { 
  Settings, 
  Network, 
  Users, 
  FileText, 
  Rocket,
  BarChart3
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Settings,
      title: 'Cloud Consulting',
      description: 'Strategic guidance to optimize your cloud journey and maximize ROI'
    },
    {
      icon: Network,
      title: 'Cloud Infrastructure Design',
      description: 'Custom-built, scalable infrastructure tailored to your business needs'
    },
    {
      icon: Users,
      title: 'GCP, AWS, Azure Expertise',
      description: 'Deep expertise across all major cloud platforms and services'
    },
    {
      icon: FileText,
      title: 'Architecture Diagrams',
      description: 'Detailed visual representations of your cloud architecture'
    },
    {
      icon: Rocket,
      title: 'Custom Deployment Support',
      description: 'End-to-end deployment assistance with ongoing support'
    },
    {
      icon: BarChart3,
      title: 'Performance Optimization',
      description: 'Continuous monitoring and optimization for peak performance'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive cloud solutions designed to accelerate your digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;