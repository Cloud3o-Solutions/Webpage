import React, { useState } from 'react';
import { Cloud, Database, Shield, Zap } from 'lucide-react';

const CloudPlatforms: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const platforms = [
    {
      id: 'gcp',
      name: 'Google Cloud Platform',
      icon: Cloud,
      color: 'from-blue-500 to-green-500',
      services: [
        'Compute Engine & Kubernetes',
        'BigQuery & Data Analytics',
        'Cloud Functions & Serverless',
        'AI/ML Services & TensorFlow'
      ]
    },
    {
      id: 'aws',
      name: 'Amazon Web Services',
      icon: Database,
      color: 'from-orange-500 to-yellow-500',
      services: [
        'EC2 & Lambda Functions',
        'RDS & DynamoDB',
        'S3 & CloudFront CDN',
        'SageMaker & AI Services'
      ]
    },
    {
      id: 'azure',
      name: 'Microsoft Azure',
      icon: Shield,
      color: 'from-blue-600 to-purple-600',
      services: [
        'Virtual Machines & App Service',
        'Azure SQL & Cosmos DB',
        'Azure Functions & Logic Apps',
        'Cognitive Services & Bot Framework'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cloud Platforms We Master
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Click on any platform to see our specialized services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className={`relative p-8 bg-white rounded-xl shadow-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-2 ${
                selectedPlatform === platform.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
              }`}
              onClick={() => setSelectedPlatform(
                selectedPlatform === platform.id ? null : platform.id
              )}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}>
                <platform.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-center text-gray-900 mb-2">
                {platform.name}
              </h3>
              <div className="text-center">
                <span className="text-blue-600 text-sm font-medium">
                  Click to explore services
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Platform Details */}
        {selectedPlatform && (
          <div className="bg-white rounded-xl shadow-lg p-8 animate-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {platforms.find(p => p.id === selectedPlatform)?.name} Services
              </h3>
              <p className="text-gray-600">
                Our specialized expertise in this platform
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {platforms.find(p => p.id === selectedPlatform)?.services.map((service, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Zap className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{service}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CloudPlatforms;