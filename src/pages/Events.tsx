import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, Trophy, Filter, Search, ArrowRight, Star } from 'lucide-react';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const upcomingEvents = [
    {
      id: 1,
      title: 'Digital Art Championship 2025',
      category: 'Art',
      description: 'Showcase your digital art skills in this exciting competition',
      startDate: '2025-02-15',
      endDate: '2025-02-25',
      registrationDeadline: '2025-02-10',
      participants: 245,
      maxParticipants: 500,
      ageGroup: '10-18',
      prizes: ['Certificate', 'Trophy', 'Rs. 5000'],
      image: 'https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: false
    },
    {
      id: 2,
      title: 'Young Voices Poetry Contest',
      category: 'Poetry',
      description: 'Express your thoughts and emotions through beautiful poetry',
      startDate: '2025-02-20',
      endDate: '2025-02-28',
      registrationDeadline: '2025-02-18',
      participants: 180,
      maxParticipants: 300,
      ageGroup: '8-18',
      prizes: ['Certificate', 'Trophy', 'Rs. 3000'],
      image: 'https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: false
    },
    {
      id: 3,
      title: 'Coding Bootcamp for Kids',
      category: 'Coding',
      description: 'Learn programming fundamentals and build your first project',
      startDate: '2025-02-25',
      endDate: '2025-03-05',
      registrationDeadline: '2025-02-22',
      participants: 156,
      maxParticipants: 200,
      ageGroup: '8-16',
      prizes: ['Certificate', 'Coding Kit', 'Internship'],
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: false
    },
    {
      id: 4,
      title: 'Dance Revolution Live',
      category: 'Dance',
      description: 'Show your moves in this live dance competition',
      startDate: '2025-03-01',
      endDate: '2025-03-01',
      registrationDeadline: '2025-02-28',
      participants: 89,
      maxParticipants: 150,
      ageGroup: '5-18',
      prizes: ['Trophy', 'Dance Workshop', 'Rs. 2000'],
      image: 'https://images.pexels.com/photos/1701194/pexels-photo-1701194.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: true
    },
    {
      id: 5,
      title: 'Science Fair Innovation Challenge',
      category: 'Science',
      description: 'Present your innovative scientific projects and experiments',
      startDate: '2025-03-10',
      endDate: '2025-03-15',
      registrationDeadline: '2025-03-05',
      participants: 67,
      maxParticipants: 100,
      ageGroup: '10-18',
      prizes: ['Certificate', 'Science Kit', 'Mentor Session'],
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: false
    },
    {
      id: 6,
      title: 'Musical Instruments Showcase',
      category: 'Music',
      description: 'Display your musical talent with any instrument',
      startDate: '2025-03-15',
      endDate: '2025-03-20',
      registrationDeadline: '2025-03-12',
      participants: 124,
      maxParticipants: 200,
      ageGroup: '6-18',
      prizes: ['Trophy', 'Music Lessons', 'Rs. 4000'],
      image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'open',
      isLive: false
    }
  ];

  const pastEvents = [
    {
      id: 101,
      title: 'Winter Art Festival 2024',
      category: 'Art',
      description: 'A celebration of young artistic talent',
      date: '2024-12-15',
      participants: 450,
      winner: 'Sarah Johnson',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      highlights: ['500+ submissions', 'Live judging', 'Art exhibition']
    },
    {
      id: 102,
      title: 'Poetry Slam Championship',
      category: 'Poetry',
      description: 'Young poets sharing their powerful words',
      date: '2024-11-20',
      participants: 280,
      winner: 'Alex Chen',
      image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=400',
      highlights: ['Live performance', 'Audience voting', 'Published anthology']
    },
    {
      id: 103,
      title: 'Junior Coding Olympics',
      category: 'Coding',
      description: 'Young programmers competing in coding challenges',
      date: '2024-10-25',
      participants: 320,
      winner: 'Maya Patel',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400',
      highlights: ['Real-time coding', 'Team challenges', 'Industry mentors']
    }
  ];

  const categories = ['all', 'Art', 'Poetry', 'Coding', 'Dance', 'Science', 'Music', 'Singing', 'Sports'];

  const filteredEvents = (activeTab === 'upcoming' ? upcomingEvents : pastEvents).filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closing': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-red-100 text-red-800';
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Exciting <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Events</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join competitions, workshops, and live events to showcase your talents and learn from experts
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Upcoming & Ongoing
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'past'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Past Events
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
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
                {category === 'all' ? 'All Categories' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-4 left-4 flex space-x-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-purple-600">
                    {event.category}
                  </span>
                  {activeTab === 'upcoming' && (
                    <>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor((event as any).status)}`}>
                        {(event as any).status}
                      </span>
                      {(event as any).isLive && (
                        <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold animate-pulse">
                          Live
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {event.description}
                </p>
                
                {activeTab === 'upcoming' ? (
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        <span>{formatDate((event as any).startDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-green-600" />
                        <span>Age: {(event as any).ageGroup}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>{event.participants}/{(event as any).maxParticipants}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Trophy className="h-4 w-4 text-yellow-600" />
                        <span>{(event as any).prizes[0]}</span>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all"
                        style={{ width: `${(event.participants / (event as any).maxParticipants) * 100}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        <span>{formatDate((event as any).date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>{event.participants} participants</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-semibold">Winner: {(event as any).winner}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {(event as any).highlights.map((highlight: string, index: number) => (
                        <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <Link
                  to={`/event/${event.id}`}
                  className="inline-flex items-center w-full justify-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
                >
                  {activeTab === 'upcoming' ? 'View Details' : 'View Results'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Showcase Your Talent?
          </h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Join our upcoming events and compete with talented young creators from around the world. 
            Every participation is a step towards discovering your true potential.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold"
          >
            Register Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Events;