import React from 'react';
import { Heart, Target, Users, Globe, Award, Lightbulb, Shield, Star } from 'lucide-react';

const About = () => {
  const milestones = [
    { year: '2024', title: 'Platform Launch', description: 'Talent Verse officially launched with 5 categories' },
    { year: '2024', title: 'First 1000 Users', description: 'Reached our first milestone of 1000 registered participants' },
    { year: '2024', title: 'Category Expansion', description: 'Added 7 new categories based on user feedback' },
    { year: '2025', title: 'Global Recognition', description: 'Partnered with educational institutions nationwide' },
  ];

  const teamMembers = [
    {
      name: 'Prabhat Kumar',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Visionary leader passionate about nurturing young talent'
    },
    {
      name: 'Dr. Sarah Johnson',
      role: 'Education Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert in child psychology and educational development'
    },
    {
      name: 'Michael Chen',
      role: 'Technology Head',
      image: 'https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Building scalable solutions for creative expression'
    },
    {
      name: 'Priya Sharma',
      role: 'Community Manager',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Connecting young creators and fostering collaboration'
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Empathy & Understanding',
      description: 'We believe every child has unique strengths that deserve recognition and nurturing.'
    },
    {
      icon: Target,
      title: 'Purpose-Driven',
      description: 'Our mission is to replace digital distractions with meaningful creative opportunities.'
    },
    {
      icon: Users,
      title: 'Inclusive Community',
      description: 'We welcome children of all backgrounds, abilities, and interests to express themselves.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Creating a worldwide network of young talents and mentors for collaborative growth.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining high standards in education, safety, and creative development.'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Providing a secure, moderated environment for children to explore their creativity.'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Talent Verse</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A vision-driven platform dedicated to discovering and nurturing talent from the root level, 
            focusing on children aged 5–18 years.
          </p>
        </div>

        {/* Mission Statement */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-full mb-6">
              <Lightbulb className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Our Vision
            </h2>
            <blockquote className="text-xl md:text-2xl text-white/90 italic leading-relaxed max-w-4xl mx-auto mb-6">
              "Talent Verse is not just a tech product. It is a mission to rebuild lost potential. 
              Every child deserves a platform that accepts them beyond marks, beyond academics, beyond comparison. 
              This is where hope meets structure. And dreams become visible."
            </blockquote>
            <p className="text-white/80 text-lg font-medium">- Prabhat Kumar, Founder</p>
          </div>
        </section>

        {/* The Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                The Story Behind Talent Verse
              </h2>
              <div className="space-y-6 text-gray-700">
                <p className="text-lg leading-relaxed">
                  Talent Verse was born from two critical observations about today's youth:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-3 flex-shrink-0"></div>
                    <p>
                      <strong>Academic Mismatch:</strong> Many children underperform in traditional academics, 
                      not due to lack of intelligence, but due to a mismatch in learning styles or external challenges. 
                      Inspired by the movie "Taare Zameen Par,\" we recognize that every child has unique talents 
                      waiting to be discovered.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mt-3 flex-shrink-0"></div>
                    <p>
                      <strong>Digital Distraction:</strong> Increasing smartphone addiction sees children 
                      wasting valuable hours on games, endless reels, and harmful content in the name of 
                      "online learning.\" We aim to redirect this digital engagement toward productive, 
                      creative endeavors.
                    </p>
                  </div>
                </div>
                <p className="text-lg leading-relaxed">
                  Our platform provides a structured, safe, and inspiring environment where children 
                  can participate in creative events, express themselves freely, and escape harmful 
                  digital distractions while building valuable skills.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8613082/pexels-photo-8613082.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Children engaged in creative activities"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Talent Verse
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg mb-4">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key milestones in our mission to nurture young talent
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="text-2xl font-bold text-purple-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate individuals dedicated to nurturing young talent
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-purple-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Impact Stats */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Our Impact
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Measuring success through the growth and achievements of our young creators
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">5,000+</div>
                <div className="text-white/80">Active Participants</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">200+</div>
                <div className="text-white/80">Events Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">12</div>
                <div className="text-white/80">Creative Categories</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
                <div className="text-white/80">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Vision */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Looking Forward
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our ambitious plans for the future of youth talent development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2025 Goals</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span>Launch mobile app for better accessibility</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span>Expand to 25,000 active participants</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span>Partner with 100+ schools nationwide</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span>Introduce AI-powered talent matching</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Long-term Vision</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-pink-600" />
                  <span>Create a global network of young creators</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-pink-600" />
                  <span>Establish scholarship programs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-pink-600" />
                  <span>Connect with industry professionals</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-pink-600" />
                  <span>Reduce digital addiction in youth</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;