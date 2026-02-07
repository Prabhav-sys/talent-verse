import React, { useState } from 'react';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  HelpCircle, 
  Send, 
  User, 
  Star,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';

const Support = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    priority: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: '24/7 Live Chat',
      description: 'Get instant help from our support team',
      action: 'Start Chat',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us at +91-XXXX-XXXX-XX',
      action: 'Call Now',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email at support@talentverse.com',
      action: 'Send Email',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const faqItems = [
    {
      question: 'How do I register my child for events?',
      answer: 'Simply create an account, complete the parental verification (if your child is under 13), browse our events page, and click "Register" on any event that interests your child.',
      category: 'Registration'
    },
    {
      question: 'What age groups can participate?',
      answer: 'Talent Verse welcomes children aged 5-18 years. Each event specifies its target age group, so you can find activities perfectly suited for your child.',
      category: 'General'
    },
    {
      question: 'How does the judging process work?',
      answer: 'Our events are judged by qualified professionals and category experts. The judging criteria are clearly mentioned for each event, focusing on creativity, skill, and effort.',
      category: 'Events'
    },
    {
      question: 'Are there any fees to participate?',
      answer: 'Most of our events are completely free! Some specialized workshops or bootcamps may have nominal fees, which will be clearly mentioned during registration.',
      category: 'Fees'
    },
    {
      question: 'How do I download certificates?',
      answer: 'Once results are announced, certificates are automatically generated and can be downloaded from your dashboard. You\'ll also receive an email notification.',
      category: 'Certificates'
    },
    {
      question: 'What if my child needs technical help during an event?',
      answer: 'Our technical support team is available 24/7 during events. You can reach out via chat, email, or phone for immediate assistance.',
      category: 'Technical'
    },
    {
      question: 'Can parents monitor their child\'s activity?',
      answer: 'Yes! Parents receive regular updates about their child\'s participation, progress, and achievements. We also have robust safety measures in place.',
      category: 'Safety'
    },
    {
      question: 'What happens if my child misses a live event?',
      answer: 'While live events are time-sensitive, we often provide recordings and alternative submission methods. Check the specific event details for more information.',
      category: 'Events'
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Registration', 'General', 'Events', 'Fees', 'Certificates', 'Technical', 'Safety'];

  const filteredFAQ = selectedCategory === 'All' 
    ? faqItems 
    : faqItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We're Here to <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Help</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get the support you need to make the most of your Talent Verse experience. 
            Our team is available 24/7 to assist you and your child.
          </p>
        </div>

        {/* Contact Methods */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600">
              Choose your preferred way to reach out to us
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all transform hover:scale-105">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${method.color} rounded-full mb-4`}>
                  <method.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-6">{method.description}</p>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                  {method.action}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Support Hours */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-full mb-6">
                <Clock className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Support Hours
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-2">Live Chat & Email</h3>
                  <p className="text-white/90">24/7 Available</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-2">Phone Support</h3>
                  <p className="text-white/90">9:00 AM - 9:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Send Us a Message
            </h2>
            <p className="text-lg text-gray-600">
              Can't find what you're looking for? Send us a detailed message and we'll get back to you soon.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-green-700">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Select a category</option>
                      <option value="technical">Technical Issue</option>
                      <option value="account">Account Help</option>
                      <option value="event">Event Question</option>
                      <option value="general">General Inquiry</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Select priority</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Describe your question or issue in detail..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-semibold flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Find quick answers to common questions about Talent Verse
            </p>
          </div>
          
          {/* FAQ Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQ.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <HelpCircle className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Support */}
        <section className="mb-16">
          <div className="bg-red-50 border border-red-200 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <h2 className="text-2xl font-bold text-red-900">Emergency Support</h2>
            </div>
            <p className="text-red-700 mb-4">
              If you're experiencing a critical issue during a live event or need immediate assistance with child safety concerns, please contact our emergency support line:
            </p>
            <div className="flex items-center space-x-4">
              <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold">
                Emergency: +91-XXXX-XXXX-XX
              </button>
              <span className="text-red-600 font-medium">Available 24/7</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Support;