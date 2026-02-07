import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Trophy, 
  Clock, 
  ArrowRight, 
  MessageCircle, 
  Star, 
  Play, 
  Award,
  Filter
} from 'lucide-react';

const CategoryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('ongoing');

  // Mock data based on category ID
  const categoryData = {
    art: {
      title: 'Art & Drawing',
      icon: '🎨',
      color: 'from-pink-500 to-rose-500',
      description: 'Express your creativity through digital and traditional art forms',
      participants: 1250,
      mentors: 15,
      totalEvents: 33,
      skills: ['Drawing', 'Painting', 'Digital Art', 'Sketching', 'Illustration', 'Character Design']
    },
    singing: {
      title: 'Singing & Vocals',
      icon: '🎵',
      color: 'from-purple-500 to-indigo-500',
      description: 'Share your voice with the world through various music genres',
      participants: 980,
      mentors: 12,
      totalEvents: 25,
      skills: ['Classical', 'Pop', 'Folk', 'Devotional', 'Jazz', 'Rock']
    },
    // Add more categories as needed
  };

  const currentCategory = categoryData[id as keyof typeof categoryData] || categoryData.art;

  const ongoingEvents = [
    {
      id: 1,
      title: 'Digital Art Championship 2025',
      description: 'Showcase your digital art skills in this exciting competition',
      startDate: '2025-02-15',
      endDate: '2025-02-25',
      registrationDeadline: '2025-02-10',
      participants: 245,
      maxParticipants: 500,
      ageGroup: '10-18',
      status: 'open',
      isLive: false,
      image: 'https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Creative Sketching Workshop',
      description: 'Learn advanced sketching techniques from professional artists',
      startDate: '2025-02-18',
      endDate: '2025-02-18',
      registrationDeadline: '2025-02-16',
      participants: 89,
      maxParticipants: 100,
      ageGroup: '8-16',
      status: 'closing',
      isLive: true,
      image: 'https://images.pexels.com/photos/1545505/pexels-photo-1545505.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const upcomingEvents = [
    {
      id: 3,
      title: 'Portrait Drawing Masterclass',
      description: 'Master the art of portrait drawing with expert guidance',
      startDate: '2025-03-01',
      endDate: '2025-03-01',
      registrationDeadline: '2025-02-26',
      participants: 0,
      maxParticipants: 80,
      ageGroup: '12-18',
      status: 'upcoming',
      image: 'https://images.pexels.com/photos/1646953/pexels-photo-1646953.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      title: 'Digital Illustration Contest',
      description: 'Create stunning digital illustrations and win exciting prizes',
      startDate: '2025-03-10',
      endDate: '2025-03-20',
      registrationDeadline: '2025-03-05',
      participants: 0,
      maxParticipants: 300,
      ageGroup: '10-18',
      status: 'upcoming',
      image: 'https://images.pexels.com/photos/1057389/pexels-photo-1057389.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const pastWinners = [
    {
      id: 1,
      name: 'Sarah Johnson',
      age: 14,
      title: 'Digital Fantasy Art',
      event: 'Winter Art Festival 2024',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'A mesmerizing digital painting that captures the essence of winter magic'
    },
    {
      id: 2,
      name: 'Alex Chen',
      age: 16,
      title: 'Urban Sketching Series',
      event: 'Street Art Challenge 2024',
      image: 'https://images.pexels.com/photos/1145720/pexels-photo-1145720.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Incredible urban sketches that bring city life to paper'
    },
    {
      id: 3,
      name: 'Maya Patel',
      age: 13,
      title: 'Nature Portrait',
      event: 'Environmental Art Contest',
      image: 'https://images.pexels.com/photos/1145720/pexels-photo-1145720.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Beautiful nature-inspired artwork promoting environmental awareness'
    }
  ];

  const chatMessages = [
    { id: 1, user: 'ArtistSarah', message: 'Just finished my digital painting! So excited to share it.', time: '2 mins ago' },
    { id: 2, user: 'CreativeAlex', message: 'Has anyone tried the new watercolor techniques from the workshop?', time: '5 mins ago' },
    { id: 3, user: 'YoungPicasso', message: 'The portrait drawing tips were amazing! Thanks everyone.', time: '8 mins ago' },
    { id: 4, user: 'SketchMaster', message: 'Looking forward to the upcoming digital illustration contest!', time: '12 mins ago' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closing': return 'bg-yellow-100 text-yellow-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-6 text-6xl">
            {currentCategory.icon}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {currentCategory.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {currentCategory.description}
          </p>
          
          {/* Category Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">{currentCategory.participants}</div>
              <div className="text-gray-600">Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">{currentCategory.mentors}</div>
              <div className="text-gray-600">Mentors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">{currentCategory.totalEvents}</div>
              <div className="text-gray-600">Events</div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Skills You'll Develop
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {currentCategory.skills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('ongoing')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'ongoing'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Ongoing Events
            </button>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveTab('winners')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'winners'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Past Winners
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'chat'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Group Chat
            </button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'ongoing' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Ongoing Events</h2>
              <p className="text-gray-600">Join these exciting events and showcase your talent</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ongoingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                      {event.isLive && (
                        <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold animate-pulse">
                          Live
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          <span>{formatDate(event.startDate)} - {formatDate(event.endDate)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-green-600" />
                          <span>Age: {event.ageGroup}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span>{event.participants}/{event.maxParticipants}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Trophy className="h-4 w-4 text-yellow-600" />
                          <span>Deadline: {formatDate(event.registrationDeadline)}</span>
                        </div>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all"
                          style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Link
                        to={`/event/${event.id}`}
                        className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
                      >
                        {event.isLive ? 'Join Live' : 'Register Now'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                      {event.isLive && (
                        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all">
                          <Play className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'upcoming' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
              <p className="text-gray-600">Get ready for these exciting upcoming events</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(event.status)}`}>
                        Coming Soon
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          <span>{formatDate(event.startDate)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-green-600" />
                          <span>Age: {event.ageGroup}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span>{event.maxParticipants} spots available</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Trophy className="h-4 w-4 text-yellow-600" />
                          <span>Reg opens: {formatDate(event.registrationDeadline)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="w-full px-4 py-2 bg-gray-100 text-gray-600 rounded-lg cursor-not-allowed">
                      Registration Opens Soon
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'winners' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Past Winners</h2>
              <p className="text-gray-600">Celebrate the amazing achievements of our talented participants</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pastWinners.map((winner) => (
                <div key={winner.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
                  <img
                    src={winner.image}
                    alt={winner.title}
                    className="w-full h-48 object-cover"
                  />
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{winner.name}</h3>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                        Age {winner.age}
                      </span>
                    </div>
                    
                    <h4 className="text-purple-600 font-semibold mb-2">{winner.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{winner.description}</p>
                    
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-medium text-gray-700">{winner.event}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Group Chat</h2>
              <p className="text-gray-600">Connect with fellow artists and share your journey</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="h-96 overflow-y-auto border border-gray-200 rounded-lg p-4 mb-4">
                <div className="space-y-4">
                  {chatMessages.map((message) => (
                    <div key={message.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">
                          {message.user.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold text-gray-900">{message.user}</span>
                          <span className="text-gray-500 text-sm">{message.time}</span>
                        </div>
                        <p className="text-gray-700">{message.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Share your thoughts with the community..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all">
                  <MessageCircle className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryDetail;