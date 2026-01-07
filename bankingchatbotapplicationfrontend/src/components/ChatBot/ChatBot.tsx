import React, { useState } from 'react';
import {
  Typography,
  Box,
  TextField,
  Button,
  List,
  ListItem,
  Paper,
  CircularProgress,
  Fab,
  Slide,
  IconButton,
  Chip,
  Stack
} from '@mui/material';
import { Chat, Send, Clear, Close } from '@mui/icons-material';
import { useChat } from '../../hooks/useChat';
import { useAuth } from '../../context/AuthContext';
import { chatService } from '../../services/chatService';

const QUICK_SUGGESTIONS = [
  'Check Account Balance',
  'Recent Transactions',
  'Apply for Loan',
  'Block Card',
  'Branch Timings',
  'Contact Support'
];

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [awaitingName, setAwaitingName] = useState(false);
  const [awaitingEmail, setAwaitingEmail] = useState(false);
  const [userName, setUserName] = useState('');
  const [showFollowUp, setShowFollowUp] = useState(false);
  const { user } = useAuth();
  const { messages, inputMessage, isLoading, setInputMessage, sendMessage, clearChat, addMessage } = useChat();

  const handleSuggestionClick = async (suggestion: string) => {
    addMessage({ message: suggestion, isUser: true });
    
    try {
      const request = {
        Message: suggestion,
        SessionId: `session_${Date.now()}`,
      };

      const response = await chatService.sendMessage(request);
      
      setTimeout(() => {
        addMessage({ message: response.Reply, isUser: false });
        
        setTimeout(() => {
          addMessage({ message: 'Do you have any other questions?', isUser: false });
          setShowFollowUp(true);
        }, 1000);
      }, 500);
    } catch (error) {
      addMessage({ message: 'Sorry, I encountered an error. Please try again.', isUser: false });
    }
  };

  const handleFollowUpClick = (answer: string) => {
    addMessage({ message: answer, isUser: true });
    setShowFollowUp(false);
    
    if (answer === 'Yes') {
      setTimeout(() => {
        addMessage({ message: 'Great! Please choose from the options below:', isUser: false });
      }, 500);
    } else {
      setTimeout(() => {
        addMessage({ message: 'Thank you for using our banking assistant. Have a great day!', isUser: false });
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || isLoading) return;

    if (awaitingName) {
      setUserName(inputMessage);
      addMessage({ message: inputMessage, isUser: true });
      setTimeout(() => {
        addMessage({ 
          message: `Thank you, ${inputMessage}! Could you please provide your email address?`, 
          isUser: false 
        });
        setAwaitingName(false);
        setAwaitingEmail(true);
      }, 500);
      setInputMessage('');
      return;
    }

    if (awaitingEmail) {
      addMessage({ message: inputMessage, isUser: true });
      setTimeout(() => {
        addMessage({ 
          message: `Thank you, ${userName}! A representative from our team will contact you shortly at ${inputMessage}. Is there anything else I can help you with?`, 
          isUser: false 
        });
        setAwaitingEmail(false);
      }, 500);
      setInputMessage('');
      return;
    }

    const event = { preventDefault: () => {} } as React.FormEvent;
    sendMessage(event);
  };

  const handleClear = () => {
    clearChat();
    setAwaitingName(false);
    setAwaitingEmail(false);
    setUserName('');
    setShowFollowUp(false);
  };

  return (
    <>
      <Slide direction="up" in={isOpen} mountOnEnter unmountOnExit>
        <Paper
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 100,
            right: 24,
            width: 400,
            maxHeight: 650,
            borderRadius: 3,
            overflow: 'hidden',
            zIndex: 1300
          }}
        >
          <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box display="flex" alignItems="center">
              <Chat sx={{ mr: 1 }} />
              <Typography variant="h6" fontWeight={600}>Banking Assistant</Typography>
            </Box>
            <Box>
              <IconButton size="small" onClick={handleClear} sx={{ color: 'white', mr: 0.5 }}>
                <Clear fontSize="small" />
              </IconButton>
              <IconButton size="small" onClick={() => setIsOpen(false)} sx={{ color: 'white' }}>
                <Close fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ height: 450, overflow: 'auto', p: 2, bgcolor: '#f5f5f5' }}>
            <List sx={{ p: 0 }}>
              {messages.length === 0 && (
                <Box>
                  <Box textAlign="center" py={3}>
                    <Chat sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="body1" fontWeight={600} gutterBottom>
                      Hi {user?.Name}! How can I help you today?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Choose a topic below or type your question
                    </Typography>
                  </Box>
                  <Stack spacing={1} sx={{ mt: 2 }}>
                    {QUICK_SUGGESTIONS.map((suggestion, index) => (
                      <Chip
                        key={index}
                        label={suggestion}
                        onClick={() => handleSuggestionClick(suggestion)}
                        sx={{ 
                          justifyContent: 'flex-start',
                          height: 'auto',
                          py: 1,
                          px: 2,
                          '& .MuiChip-label': {
                            whiteSpace: 'normal',
                            textAlign: 'left'
                          },
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'white'
                          }
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
              {messages.map((message, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5, display: 'block' }}>
                  <Paper 
                    elevation={1}
                    sx={{ 
                      p: 1.5, 
                      maxWidth: '85%',
                      ml: message.isUser ? 'auto' : 0,
                      bgcolor: message.isUser ? 'primary.main' : 'white',
                      color: message.isUser ? 'white' : 'text.primary',
                      borderRadius: 2
                    }}
                  >
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                      {message.message}
                    </Typography>
                  </Paper>
                </ListItem>
              ))}
              {showFollowUp && (
                <ListItem sx={{ px: 0, py: 1 }}>
                  <Stack direction="row" spacing={1}>
                    <Chip
                      label="Yes"
                      onClick={() => handleFollowUpClick('Yes')}
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'primary.main',
                          color: 'white'
                        }
                      }}
                    />
                    <Chip
                      label="No"
                      onClick={() => handleFollowUpClick('No')}
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'error.main',
                          color: 'white'
                        }
                      }}
                    />
                  </Stack>
                </ListItem>
              )}
              {!showFollowUp && messages.length > 0 && messages[messages.length - 1]?.message.includes('choose from the options below') && (
                <ListItem sx={{ px: 0 }}>
                  <Stack spacing={1} sx={{ width: '100%' }}>
                    {QUICK_SUGGESTIONS.map((suggestion, index) => (
                      <Chip
                        key={index}
                        label={suggestion}
                        onClick={() => handleSuggestionClick(suggestion)}
                        sx={{ 
                          justifyContent: 'flex-start',
                          height: 'auto',
                          py: 1,
                          px: 2,
                          '& .MuiChip-label': {
                            whiteSpace: 'normal',
                            textAlign: 'left'
                          },
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'white'
                          }
                        }}
                      />
                    ))}
                  </Stack>
                </ListItem>
              )}
              {isLoading && (
                <ListItem sx={{ px: 0 }}>
                  <CircularProgress size={20} />
                </ListItem>
              )}
            </List>
          </Box>

          <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid', borderColor: 'divider' }}>
            <Box display="flex" gap={1}>
              <TextField
                fullWidth
                placeholder={awaitingName ? "Enter your name..." : awaitingEmail ? "Enter your email..." : "Type your message..."}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isLoading}
                size="small"
                sx={{ bgcolor: 'white' }}
              />
              <Button 
                variant="contained" 
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                sx={{ minWidth: 'auto', px: 2 }}
              >
                <Send fontSize="small" />
              </Button>
            </Box>
          </Box>
        </Paper>
      </Slide>

      <Fab
        color="primary"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1300,
          width: 64,
          height: 64
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <Close /> : <Chat />}
      </Fab>
    </>
  );
};

export default ChatBot;
