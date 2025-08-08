import React from 'react';
import { Cloud, Users, Award, Target, ArrowLeft } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Cloud3O
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Cloud3O is a cloud-native business helping organizations scale through the power of 
            GCP, AWS, and Azure. We build secure, cost-optimized, and scalable solutions to meet your needs.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-12">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To democratize cloud technology by making enterprise-grade cloud solutions accessible 
                to businesses of all sizes. We believe every organization deserves the power of modern 
                cloud infrastructure to drive innovation and growth.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Cloud className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Cloud-First Approach</h3>
            <p className="text-gray-600">
              We design every solution with cloud-native principles, ensuring scalability, 
              reliability, and cost-effectiveness from day one.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-cyan-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Client-Centric Focus</h3>
            <p className="text-gray-600">
              Your success is our success. We work closely with your team to understand 
              your unique challenges and deliver tailored solutions.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence & Innovation</h3>
            <p className="text-gray-600">
              We stay at the forefront of cloud technology, continuously learning and 
              implementing the latest best practices and innovations.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Results-Driven</h3>
            <p className="text-gray-600">
              Every project is measured by tangible business outcomes: improved performance, 
              reduced costs, and enhanced security.
            </p>
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What Sets Us Apart
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">
                <strong>Multi-Cloud Expertise:</strong> Deep knowledge across GCP, AWS, and Azure 
                platforms, allowing us to recommend the best fit for your needs.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">
                <strong>End-to-End Solutions:</strong> From initial consultation to ongoing support, 
                we handle every aspect of your cloud transformation.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">
                <strong>Proven Track Record:</strong> Successfully delivered 500+ projects across 
                various industries and company sizes.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">
                <strong>24/7 Support:</strong> Our global team ensures your cloud infrastructure 
                runs smoothly around the clock.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-600 mb-8">
            Let's discuss how Cloud3O can help you leverage the power of cloud technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@cloud3o.com?subject=Partnership Inquiry"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              Get Started Today
            </a>
            <button 
              onClick={() => window.history.back()}
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;