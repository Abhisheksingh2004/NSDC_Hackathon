import { useState, useEffect, useRef } from 'react'
import './InterviewInterface.css'
import Loader from './Loader.jsx'

const InterviewInterface = () => {
  // Function to filter out <think> tags from AI responses
  const filterThinkTags = (text) => {
    if (!text) return text

    // Remove content between <think> and </think> tags (including the tags themselves)
    const filteredText = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim()

    return filteredText || text // Return original text if nothing remains after filtering
  }
  const [isListening, setIsListening] = useState(false)
  const [isInterviewStarted, setIsInterviewStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [userResponse, setUserResponse] = useState('')
  const [conversationHistory, setConversationHistory] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [interviewEnded, setInterviewEnded] = useState(false)
  const [finalFeedback, setFinalFeedback] = useState('')
  const [speechStartText, setSpeechStartText] = useState('')
  const [isAISpeaking, setIsAISpeaking] = useState(false)
  const [subtitleText, setSubtitleText] = useState('')
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  const recognitionRef = useRef(null)
  const synthRef = useRef(null)

  const API_BASE_URL = 'http://localhost:5001/api'

  // Initialize Speech Recognition and Synthesis
  useEffect(() => {
    // Check if browser supports Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()

      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'
      recognitionRef.current.maxAlternatives = 1

      recognitionRef.current.onstart = () => {
        setIsListening(true)
        setSubtitleText('User: ')
        setShowSubtitle(true)
        // Store the current text when starting speech recognition
        setSpeechStartText(userResponse)
      }

      recognitionRef.current.onresult = (event) => {
        let completeTranscript = ''
        // Get all results from the beginning
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          completeTranscript += transcript
        }

        // Append the speech to the existing text that was there when we started
        const finalText = speechStartText + (speechStartText && completeTranscript ? ' ' : '') + completeTranscript
        setUserResponse(finalText)

        // Update subtitle with what user is saying
        setSubtitleText(`User: ${completeTranscript}`)
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)

        // Don't show error for 'no-speech' if we're still listening
        if (event.error === 'no-speech' && isListening) {
          // Just continue listening, don't show error
          return
        }

        let errorMessage = 'Speech recognition error: '

        switch (event.error) {
          case 'network':
            errorMessage += 'Network connection required for speech recognition. Please check your internet connection or type your response instead.'
            break
          case 'not-allowed':
            errorMessage += 'Microphone access denied. Please allow microphone access or type your response instead.'
            break
          case 'no-speech':
            errorMessage += 'No speech detected. Please try speaking louder or closer to the microphone.'
            break
          case 'audio-capture':
            errorMessage += 'Microphone not found. Please connect a microphone or type your response.'
            break
          case 'aborted':
            // Don't show error for aborted - user likely stopped intentionally
            return
          default:
            errorMessage += `${event.error}. You can still type your response instead.`
        }

        setError(errorMessage)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
        setShowSubtitle(false)
        // Auto-submit when user finishes speaking (if there's content)
        if (userResponse.trim()) {
          setTimeout(() => {
            // Double check if there's content before submitting
            if (userResponse.trim() && !isLoading) {
              submitResponse()
            }
          }, 1000) // Increased delay to ensure speech processing is complete
        }
      }
    } else {
      setError('Speech recognition not supported in this browser')
    }

    // Initialize Speech Synthesis
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis
    } else {
      setError('Speech synthesis not supported in this browser')
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const startListening = async () => {
    // Don't start listening if AI is speaking
    if (recognitionRef.current && !isListening && !isAISpeaking) {
      try {
        setError('')

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          await navigator.mediaDevices.getUserMedia({ audio: true })
        }

        // Don't clear user response - allow them to continue adding to it
        recognitionRef.current.start()

      } catch (permissionError) {
        setError('🎤 Microphone access denied. Please allow microphone access in your browser settings, or type your response instead.')
      }
    } else if (isAISpeaking) {
      setError('Please wait for AI to finish speaking before using voice input.')
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
      setShowSubtitle(false)
      // Keep the final text as is when manually stopping
    }
  }

  // Modify the speakText function to disable STT when LLM is speaking
  const speakText = (text) => {
    if (synthRef.current) {
      // Cancel any ongoing speech
      synthRef.current.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1

      // Set speaking state and subtitle when speech starts
      utterance.onstart = () => {
        setIsAISpeaking(true)
        setSubtitleText(`LLM: ${text}`)
        setShowSubtitle(true)

        // Stop STT when LLM starts speaking
        if (recognitionRef.current && isListening) {
          recognitionRef.current.stop()
          setIsListening(false)
        }
      }

      // Clear speaking state and subtitle when speech ends
      utterance.onend = () => {
        setIsAISpeaking(false)
        setShowSubtitle(false)

        // Re-enable STT when LLM finishes speaking
        if (recognitionRef.current && !isListening) {
          startListening()
        }
      }

      // Also clear speaking state on error
      utterance.onerror = () => {
        setIsAISpeaking(false)
        setShowSubtitle(false)

        // Re-enable STT on error
        if (recognitionRef.current && !isListening) {
          startListening()
        }
      }

      synthRef.current.speak(utterance)
    }
  }

  const startInterview = async () => {
    try {
      setIsLoading(true)
      setError('')

      const response = await fetch(`${API_BASE_URL}/interview/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to start interview')
      }

      const data = await response.json()
      const filteredMessage = filterThinkTags(data.message)
      setCurrentQuestion(filteredMessage)
      setIsInterviewStarted(true)
      setConversationHistory([{ type: 'ai', message: filteredMessage }])

      // Speak the welcome message
      speakText(filteredMessage)

    } catch (err) {
      setError(`Error starting interview: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const submitResponse = async () => {
    if (!userResponse.trim()) {
      setError('Please provide a response before submitting')
      return
    }

    try {
      setIsLoading(true)
      setError('')

      // Add user response to conversation
      const newHistory = [...conversationHistory, { type: 'user', message: userResponse.trim() }]
      setConversationHistory(newHistory)

      const response = await fetch(`${API_BASE_URL}/interview/respond`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ response: userResponse.trim() }),
      })

      if (!response.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await response.json()
      const filteredMessage = filterThinkTags(data.message)
      setCurrentQuestion(filteredMessage)

      // Add AI response to conversation
      setConversationHistory(prev => [...prev, { type: 'ai', message: filteredMessage }])

      // Speak the AI response
      speakText(filteredMessage)

      // Clear user response
      setUserResponse('')

    } catch (err) {
      setError(`Error submitting response: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const endInterview = async () => {
    try {
      setIsLoading(true)
      setError('')

      const response = await fetch(`${API_BASE_URL}/interview/end`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to end interview')
      }

      const data = await response.json()
      const filteredFeedback = filterThinkTags(data.feedback)
      setFinalFeedback(filteredFeedback)
      setInterviewEnded(true)

      // Speak the feedback
      speakText(filteredFeedback)

      // Delete AI session data from Firestore
      try {
        const deleteResponse = await fetch('http://localhost:5000/api/delete_ai_session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            session_id: 'current_session' // You may want to use a unique session ID
          }),
        })

        if (deleteResponse.ok) {
          console.log('AI session data deleted successfully')
        } else {
          console.warn('Failed to delete AI session data')
        }
      } catch (deleteError) {
        console.error('Error deleting AI session data:', deleteError)
        // Don't throw here as the interview ending is more important
      }

    } catch (err) {
      setError(`Error ending interview: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const resetInterview = () => {
    setIsInterviewStarted(false)
    setCurrentQuestion('')
    setUserResponse('')
    setConversationHistory([])
    setInterviewEnded(false)
    setFinalFeedback('')
    setError('')
    setSpeechStartText('')

    // Stop any ongoing speech
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsAISpeaking(false)
      setShowSubtitle(false)
    }
  }

  const toggleChatPanel = () => {
    setIsChatOpen((prev) => !prev);
  };

  if (interviewEnded) {
    return (
      <div className="interview-container">
        <div className="interview-ended">
          <h2>Interview Completed!</h2>
          <div className="feedback-section">
            <h3>Your Feedback:</h3>
            <p>{finalFeedback}</p>
          </div>
          <button onClick={resetInterview} className="btn btn-primary">
            Start New Interview
          </button>
        </div>
      </div>
    )
  }

  if (!isInterviewStarted) {
    return (
      <div className="interview-container">
        <div className="welcome-section">
          <p>This is a free, real-time AI interview simulator that will help you practice your interview skills.</p>
          <div className="features">
            <h3>Features:</h3>
            <ul>
              <li>🎤 Voice-to-text recognition</li>
              <li>🔊 Text-to-speech AI responses</li>
              <li>🤖 AI-powered interview questions</li>
              <li>📝 Real-time conversation</li>
              <li>💬 Professional feedback</li>
            </ul>
          </div>
          {error && <div className="error-message">{error}</div>}
          <button
            onClick={startInterview}
            disabled={isLoading}
            className="btn btn-primary btn-large"
          >
            {isLoading ? 'Starting Interview...' : 'Start Interview'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`interview-container ${isChatOpen ? 'chat-open' : ''}`}>
      {/* Toggle Button and End Button */}
      <div className="button-group">
        <button className="toggle-button" onClick={toggleChatPanel}>
          {isChatOpen ? '×' : '☰'}
        </button>
        <button
          onClick={endInterview}
          className="end-button bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-400"
        >
          End
        </button>
      </div>

      {/* Chat Panel */}
      <div className={`chat-panel ${isChatOpen ? 'open' : ''}`}>
        <div className="chat-panel-header">Chat History</div>
        <div className="chat-panel-content">
          {conversationHistory.map((entry, index) => (
            <div key={index} className={entry.type === 'ai' ? 'ai-message' : 'user-message'}>
              <strong>{entry.type === 'ai' ? 'AI Interviewer' : 'You'}:</strong> {entry.message}
            </div>
          ))}
        </div>
      </div>

      <div className='loaderAI'>
        <Loader />
      </div>
      <div className="subtitle-bar-fixed">
        <span className="subtitle-text">{subtitleText}</span>
      </div>
      <div className="response-section">
        <div className="response-input">
          <textarea
            value={userResponse}
            onChange={(e) => setUserResponse(e.target.value)}
            placeholder={isListening ? "Listening... Each word you speak will appear here instantly!" : "Your response will appear here word by word as you speak, or you can type directly..."}
            rows={4}
            className="response-textarea"
          />
        </div>

        <div className="controls">
          <div className="voice-controls">
            <button
              onClick={isListening ? stopListening : startListening}
              className={`btn voice-btn ${isListening ? 'listening' : ''}`}
              disabled={isLoading || isAISpeaking}
            >
              {isListening ? '🛑 Stop Listening' : '🎤 Start Speaking'}
            </button>
            <button
              onClick={() => setUserResponse('')}
              className="btn btn-secondary"
              disabled={isLoading || isAISpeaking}
              style={{ marginLeft: '10px' }}
            >
              🗑️ Clear Text
            </button>
            {isListening && (
              <span className="listening-indicator">
                🎤 Listening... Speak now!
              </span>
            )}
          </div>

          <button
            onClick={submitResponse}
            disabled={isLoading || !userResponse.trim()}
            className="btn btn-primary"
          >
            {isLoading ? 'Processing...' : 'Submit Response'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default InterviewInterface
