import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Users, Clock, Trophy, ArrowRight } from 'lucide-react';

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const categories = [
    {
      id: 'art',
      title: 'Art & Drawing',
      icon: '🎨',
      description: 'Express your creativity through digital and traditional art forms',
      color: 'from-pink-500 to-rose-500',
      participants: 1250,
      activeEvents: 5,
      completedEvents: 28,
      age: '5-18',
      skills: ['Drawing', 'Painting', 'Digital Art', 'Sketching']
    },
    {
      id: 'singing',
      title: 'Singing & Vocals',
      icon: '🎵',
      description: 'Share your voice with the world through various music genres',
      color: 'from-purple-500 to-indigo-500',
      participants: 980,
      activeEvents: 3,
      completedEvents: 22,
      age: '6-18',
      skills: ['Classical', 'Pop', 'Folk', 'Devotional']
    },
    {
      id: 'dance',
      title: 'Dance & Movement',
      icon: '💃',
      description: 'Move to the rhythm and express yourself through dance',
      color: 'from-orange-500 to-red-500',
      participants: 1100,
      activeEvents: 4,
      completedEvents: 35,
      age: '5-18',
      skills: ['Classical', 'Contemporary', 'Hip-hop', 'Folk']
    },
    {
      id: 'poetry',
      title: 'Poetry & Writing',
      icon: '✍️',
      description: 'Craft beautiful words and share your thoughts through poetry',
      color: 'from-blue-500 to-cyan-500',
      participants: 750,
      activeEvents: 2,
      completedEvents: 18,
      age: '8-18',
      skills: ['Poetry', 'Storytelling', 'Creative Writing', 'Spoken Word']
    },
    {
      id: 'debate',
      title: 'Debate & Speaking',
      icon: '🗣️',
      description: 'Develop your communication skills and logical thinking',
      color: 'from-green-500 to-teal-500',
      participants: 650,
      activeEvents: 3,
      completedEvents: 25,
      age: '10-18',
      skills: ['Public Speaking', 'Argumentation', 'Critical Thinking', 'Leadership']
    },
    {
      id: 'coding',
      title: 'Coding & Technology',
      icon: '💻',
      description: 'Learn programming and build amazing digital projects',
      color: 'from-violet-500 to-purple-500',
      participants: 890,
      activeEvents: 6,
      completedEvents: 15,
      age: '8-18',
      skills: ['Web Development', 'Mobile Apps', 'Games', 'AI/ML']
    },
    {
      id: 'sports',
      title: 'Sports & Fitness',
      icon: '⚽',
      description: 'Stay active and showcase your athletic abilities',
      color: 'from-yellow-500 to-orange-500',
      participants: 1300,
      activeEvents: 7,
      completedEvents: 42,
      age: '5-18',
      skills: ['Football', 'Basketball', 'Cricket', 'Athletics']
    },
    {
      id: 'music',
      title: 'Music & Instruments',
      icon: '🎸',
      description: 'Master musical instruments and create beautiful melodies',
      color: 'from-indigo-500 to-purple-500',
      participants: 720,
      activeEvents: 4,
      completedEvents: 30,
      age: '6-18',
      skills: ['Guitar', 'Piano', 'Drums', 'Violin']
    },
    {
      id: 'photography',
      title: 'Photography',
      icon: '📸',
      description: 'Capture the world through your unique perspective',
      color: 'from-gray-500 to-slate-500',
      participants: 580,
      activeEvents: 2,
      completedEvents: 12,
      age: '10-18',
      skills: ['Portrait', 'Landscape', 'Street', 'Wildlife']
    },
    {
      id: 'craft',
      title: 'Crafts & DIY',
      icon: '🧶',
      description: 'Create amazing handmade projects and artwork',
      color: 'from-pink-500 to-purple-500',
      participants: 450,
      activeEvents: 3,
      completedEvents: 20,
      age: '5-16',
      skills: ['Origami', 'Knitting', 'Woodwork', 'Jewelry']
    },
    {
      id: 'science',
      title: 'Science & Innovation',
      icon: '🔬',
      description: 'Explore scientific concepts and conduct experiments',
      color: 'from-blue-500 to-green-500',
      participants: 380,
      activeEvents: 2,
      completedEvents: 15,
      age: '8-18',
      skills: ['Physics', 'Chemistry', 'Biology', 'Innovation']
    },
    {
      id: 'culinary',
      title: 'Culinary Arts',
      icon: '👨‍🍳',
      description: 'Learn cooking techniques and create delicious dishes',
      color: 'from-orange-500 to-yellow-500',
      participants: 320,
      activeEvents: 1,
      completedEvents: 8,
      age: '10-18',
      skills: ['Baking', 'Cooking', 'Plating', 'Nutrition']
    }
  ];

  const filters = [
    { id: 'all', label: 'All Categories' },
    { id: 'creative', label: 'Creative Arts' },
    { id: 'performance', label: 'Performance' },
    { id: 'technical', label: 'Technical Skills' },
    { id: 'sports', label: 'Sports & Fitness' }
  ];

  const filteredCategories = categories.filter(category => {
    const matchesSearch = category.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         category.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    
    const filterMapping = {
      creative: ['art', 'photography', 'craft'],
      performance: ['singing', 'dance', 'poetry', 'debate', 'music'],
      technical: ['coding', 'science'],
      sports: ['sports']
    };
    
    return matchesSearch && filterMapping[selectedFilter as keyof typeof filterMapping]?.includes(category.id);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Your <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Passion</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover your unique talents across various creative and educational categories. 
            Join thousands of young creators and showcase your skills to the world.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedFilter === filter.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
              <div className={`h-32 bg-gradient-to-br ${category.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute top-4 left-4 text-4xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <div className="absolute bottom-4 right-4 text-white/80 text-sm">
                  Age: {category.age}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {category.description}
                </p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-purple-600" />
                      <span>{category.participants} participants</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span>{category.activeEvents} active</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Trophy className="h-4 w-4 text-yellow-600" />
                      <span>{category.completedEvents} completed</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {category.skills.slice(0, 3).map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                    {category.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        +{category.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                <Link
                  to={`/category/${category.id}`}
                  className="inline-flex items-center w-full justify-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
                >
                  Explore Category
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No categories found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Join our community of young talents and discover your passion. 
            Every expert was once a beginner, and every journey starts with a single step.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold"
          >
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Categories;