import React from 'react';
import { GitBranch, Layers, Network, Server } from 'lucide-react';

const Architecture: React.FC = () => {
  const architectures = [
    {
      title: 'Microservices Architecture',
      description: 'Scalable, distributed systems with independent service deployment',
      icon: GitBranch,
      features: ['Auto-scaling', 'Load balancing', 'Service mesh', 'API Gateway']
    },
    {
      title: 'Multi-Tier Architecture',
      description: 'Robust three-tier architecture with presentation, logic, and data layers',
      icon: Layers,
      features: ['Web tier', 'Application tier', 'Database tier', 'CDN integration']
    },
    {
      title: 'Serverless Architecture',
      description: 'Event-driven, fully managed compute services with automatic scaling',
      icon: Network,
      features: ['Functions as a Service', 'Event triggers', 'Pay-per-use', 'Zero maintenance']
    },
    {
      title: 'Hybrid Cloud Setup',
      description: 'Seamless integration between on-premises and cloud infrastructure',
      icon: Server,
      features: ['VPN connectivity', 'Data synchronization', 'Workload distribution', 'Security compliance']
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Custom Architecture Showcase
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sample cloud architectures we design and implement for our clients
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {architectures.map((arch, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <arch.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {arch.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {arch.description}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {arch.features.map((feature, featureIndex) => (
                  <div 
                    key={featureIndex}
                    className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium text-center"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Diagram Placeholder */}
        <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Custom Architecture Diagrams
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We create detailed visual representations of your cloud infrastructure, 
            showing data flow, security boundaries, and service interactions.
          </p>
          <div className="bg-white rounded-lg p-12 border-2 border-dashed border-blue-200">
            <div className="flex items-center justify-center space-x-4 text-blue-400">
              <Server className="w-8 h-8" />
              <div className="w-8 border-t-2 border-dashed border-blue-300"></div>
              <Network className="w-8 h-8" />
              <div className="w-8 border-t-2 border-dashed border-blue-300"></div>
              <Layers className="w-8 h-8" />
            </div>
            <p className="text-gray-500 mt-4">
              Sample architecture diagrams will be displayed here
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;