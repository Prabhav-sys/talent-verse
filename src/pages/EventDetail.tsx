import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  Trophy, 
  ArrowRight, 
  Upload, 
  Play, 
  Award,
  CheckCircle,
  AlertCircle,
  Info,
  Star
} from 'lucide-react';
import VideoCallModal from '../components/VideoCallModal';

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [registrationStep, setRegistrationStep] = useState(0);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showVideoCall, setShowVideoCall] = useState(false);

  // Mock event data
  const event = {
    id: 1,
    title: 'Digital Art Championship 2025',
    category: 'Art & Drawing',
    description: 'Showcase your digital art skills in this exciting competition. Create stunning digital artwork using any software of your choice and compete with talented artists from around the world.',
    fullDescription: 'This championship is designed to bring out the best in young digital artists. Whether you\'re a beginner or have years of experience, this event welcomes all skill levels. Participants will have the opportunity to showcase their creativity, learn from professionals, and connect with fellow artists.',
    startDate: '2025-02-15',
    endDate: '2025-02-25',
    registrationDeadline: '2025-02-10',
    participants: 245,
    maxParticipants: 500,
    ageGroup: '10-18',
    status: 'open',
    isLive: false,
    image: 'https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=800',
    
    // Event details
    format: 'Online Competition',
    duration: '10 days',
    submissionFormat: 'Digital files (JPG, PNG, PDF)',
    maxFileSize: '10MB',
    language: 'English/Hindi',
    
    // Rules and criteria
    rules: [
      'Original artwork only - no plagiarism',
      'Maximum 3 submissions per participant',
      'Artwork must be appropriate for all ages',
      'Digital format only (traditional scans not allowed)',
      'Include a brief description of your artwork'
    ],
    
    judgingCriteria: [
      { criterion: 'Creativity & Originality', weight: '30%' },
      { criterion: 'Technical Skill', weight: '25%' },
      { criterion: 'Concept & Storytelling', weight: '20%' },
      { criterion: 'Color & Composition', weight: '15%' },
      { criterion: 'Overall Impact', weight: '10%' }
    ],
    
    prizes: [
      { position: '1st Place', reward: 'Trophy + Certificate + Rs. 5,000' },
      { position: '2nd Place', reward: 'Trophy + Certificate + Rs. 3,000' },
      { position: '3rd Place', reward: 'Trophy + Certificate + Rs. 2,000' },
      { position: 'Participation', reward: 'Certificate + Digital Badge' }
    ],
    
    schedule: [
      { date: '2025-02-15', time: '10:00 AM', event: 'Registration Opens' },
      { date: '2025-02-16', time: '6:00 PM', event: 'Opening Ceremony (Live)' },
      { date: '2025-02-17-24', time: 'Anytime', event: 'Submission Period' },
      { date: '2025-02-25', time: '11:59 PM', event: 'Submission Deadline' },
      { date: '2025-02-26-28', time: 'N/A', event: 'Judging Period' },
      { date: '2025-03-01', time: '5:00 PM', event: 'Results & Closing Ceremony' }
    ],
    
    mentors: [
      {
        name: 'Sarah Mitchell',
        role: 'Professional Digital Artist',
        image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
        bio: '10+ years in digital art and animation'
      },
      {
        name: 'Alex Johnson',
        role: 'Art Director',
        image: 'https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg?auto=compress&cs=tinysrgb&w=400',
        bio: 'Expert in concept art and illustration'
      }
    ]
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closing': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRegister = () => {
    setIsRegistered(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="relative mb-12">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {event.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(event.status)}`}>
                {event.status}
              </span>
              {event.isLive && (
                <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold animate-pulse">
                  Live
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{event.title}</h1>
            <p className="text-lg opacity-90">{event.description}</p>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Calendar className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-sm text-gray-600">Duration</div>
            <div className="font-bold text-gray-900">{event.duration}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-sm text-gray-600">Participants</div>
            <div className="font-bold text-gray-900">{event.participants}/{event.maxParticipants}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-sm text-gray-600">Age Group</div>
            <div className="font-bold text-gray-900">{event.ageGroup}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-sm text-gray-600">Format</div>
            <div className="font-bold text-gray-900">{event.format}</div>
          </div>
        </div>

        {/* Registration Progress */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Registration Progress</h2>
            <span className="text-sm text-gray-600">
              {Math.round((event.participants / event.maxParticipants) * 100)}% Full
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all"
              style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
            />
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Registration closes on {formatDate(event.registrationDeadline)}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Event */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{event.fullDescription}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Event Details</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>Format: {event.format}</li>
                    <li>Duration: {event.duration}</li>
                    <li>Language: {event.language}</li>
                    <li>Submission: {event.submissionFormat}</li>
                    <li>Max File Size: {event.maxFileSize}</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Important Dates</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>Start: {formatDate(event.startDate)}</li>
                    <li>End: {formatDate(event.endDate)}</li>
                    <li>Registration Deadline: {formatDate(event.registrationDeadline)}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Rules */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Rules & Guidelines</h2>
              <div className="space-y-3">
                {event.rules.map((rule, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Judging Criteria */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Judging Criteria</h2>
              <div className="space-y-4">
                {event.judgingCriteria.map((criteria, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{criteria.criterion}</span>
                    <span className="text-purple-600 font-semibold">{criteria.weight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Schedule</h2>
              <div className="space-y-4">
                {event.schedule.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{item.date}</span>
                        {item.time !== 'N/A' && item.time !== 'Anytime' && (
                          <span className="text-sm text-gray-600">at {item.time}</span>
                        )}
                      </div>
                      <div className="text-gray-700">{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mentors */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Meet Your Mentors</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {event.mentors.map((mentor, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                      <p className="text-purple-600 text-sm">{mentor.role}</p>
                      <p className="text-gray-600 text-sm">{mentor.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              {!isRegistered ? (
                <>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Join This Event</h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Registration Fee</span>
                      <span className="font-bold text-green-600">FREE</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Spots Available</span>
                      <span className="font-bold text-purple-600">
                        {event.maxParticipants - event.participants}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleRegister}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-semibold flex items-center justify-center"
                  >
                    Register Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </>
              ) : (
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                  <p className="text-gray-600 mb-4">
                    You're all set! Check your email for event details and submission guidelines.
                  </p>
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-semibold flex items-center justify-center">
                    <Upload className="mr-2 h-5 w-5" />
                    Upload Submission
                  </button>
                  {event.isLive && (
                    <button 
                      onClick={() => setShowVideoCall(true)}
                      className="w-full px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-semibold flex items-center justify-center mt-2"
                    >
                      Join Live Event
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Prizes */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Prizes & Rewards</h3>
              <div className="space-y-3">
                {event.prizes.map((prize, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Award className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900">{prize.position}</div>
                      <div className="text-sm text-gray-600">{prize.reward}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900">Need Help?</h3>
              </div>
              <p className="text-blue-700 text-sm mb-4">
                Our support team is available 24/7 to help you with any questions about this event.
              </p>
              <Link
                to="/support"
                className="inline-flex items-center text-blue-600 hover:text-blue-500 font-medium text-sm"
              >
                Contact Support
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Video Call Modal */}
      <VideoCallModal
        isOpen={showVideoCall}
        onClose={() => setShowVideoCall(false)}
        eventTitle={event.title}
        eventId={`event_${event.id}`}
      />
    </div>
  );
};

export default EventDetail;