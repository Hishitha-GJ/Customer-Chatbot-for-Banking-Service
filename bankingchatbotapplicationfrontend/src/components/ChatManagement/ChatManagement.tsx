import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Button,
  TextField,
  InputAdornment,
  ToggleButtonGroup,
  ToggleButton,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  Divider,
  Paper
} from '@mui/material';
import { Chat, Refresh, Search, CheckCircle, Delete, Edit, ExpandMore } from '@mui/icons-material';
import { chatService } from '../../services/chatService';
import { formatDate } from '../../utils/formatters';
import { toast } from 'react-toastify';
import type { AdminChatLogDto } from '../../types/adminTypes';

const ChatManagement: React.FC = () => {
  const [chats, setChats] = useState<AdminChatLogDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'resolved' | 'unresolved'>('all');
  const [count, setCount] = useState(50);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [chatToDelete, setChatToDelete] = useState<number | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [chatToEdit, setChatToEdit] = useState<AdminChatLogDto | null>(null);
  const [editedReply, setEditedReply] = useState('');

  const fetchChats = async () => {
    setIsLoading(true);
    try {
      let data;
      if (filter === 'resolved') {
        data = await chatService.getResolvedChats(count);
      } else if (filter === 'unresolved') {
        data = await chatService.getUnresolvedChats(count);
      } else {
        data = await chatService.getAllChats(count);
      }
      console.log('Fetched chats:', data);
      setChats(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch chats:', error);
      setChats([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, [count, filter]);

  const handleMarkResolved = async (id: number) => {
    console.log('Marking chat as resolved, ID:', id);
    try {
      const result = await chatService.markChatAsResolved(id);
      console.log('Mark resolved result:', result);
      toast.success('Chat marked as resolved');
      fetchChats();
    } catch (error) {
      console.error('Failed to mark chat as resolved:', error);
      toast.error('Failed to mark chat as resolved');
    }
  };

  const handleDelete = async (id: number) => {
    setChatToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!chatToDelete) return;
    try {
      await chatService.deleteChat(chatToDelete);
      toast.success('Chat deleted successfully');
      fetchChats();
    } catch (error) {
      toast.error('Failed to delete chat');
    } finally {
      setDeleteDialogOpen(false);
      setChatToDelete(null);
    }
  };

  const handleEdit = (chat: AdminChatLogDto) => {
    setChatToEdit(chat);
    setEditedReply(chat.Reply);
    setEditDialogOpen(true);
  };

  const confirmEdit = async () => {
    if (!chatToEdit) return;
    try {
      await chatService.updateChatReply(chatToEdit.Id, editedReply);
      toast.success('Chat reply updated successfully');
      fetchChats();
    } catch (error) {
      toast.error('Failed to update chat reply');
    } finally {
      setEditDialogOpen(false);
      setChatToEdit(null);
      setEditedReply('');
    }
  };

  const filteredChats = chats.filter(chat =>
    chat.UserName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.Message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.Reply?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group chats by user
  const groupedChats = filteredChats.reduce((acc, chat) => {
    const userName = chat.UserName || 'Unknown User';
    if (!acc[userName]) {
      acc[userName] = [];
    }
    acc[userName].push(chat);
    return acc;
  }, {} as Record<string, AdminChatLogDto[]>);

  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box display="flex" alignItems="center">
            <Chat color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">Chat Management</Typography>
          </Box>
          <Button onClick={fetchChats} startIcon={<Refresh />}>
            Refresh
          </Button>
        </Box>

        <Box display="flex" gap={2} mb={3} flexWrap="wrap">
          <TextField
            placeholder="Search chats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ flex: 1, minWidth: 200 }}
          />
          <TextField
            type="number"
            label="Count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            sx={{ width: 100 }}
          />
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(_, newFilter) => newFilter && setFilter(newFilter)}
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="resolved">Resolved</ToggleButton>
            <ToggleButton value="unresolved">Unresolved</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ mt: 3 }}>
          {Object.entries(groupedChats).map(([userName, userChats]) => (
            <Accordion key={userName} sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box display="flex" alignItems="center" gap={2} width="100%">
                  <Typography variant="h6">{userName}</Typography>
                  <Chip label={`${userChats.length} chats`} size="small" color="primary" />
                  {filter === 'resolved' && (
                    <Chip 
                      label={`${userChats.filter(c => c.IsResolved).length} resolved`} 
                      size="small" 
                      color="success" 
                    />
                  )}
                  {filter === 'unresolved' && (
                    <Chip 
                      label={`${userChats.filter(c => !c.IsResolved).length} unresolved`} 
                      size="small" 
                      color="warning" 
                    />
                  )}
                  {filter === 'all' && (
                    <>
                      <Chip 
                        label={`${userChats.filter(c => c.IsResolved).length} resolved`} 
                        size="small" 
                        color="success" 
                      />
                      <Chip 
                        label={`${userChats.filter(c => !c.IsResolved).length} unresolved`} 
                        size="small" 
                        color="warning" 
                      />
                    </>
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  {userChats.map((chat, index) => (
                    <React.Fragment key={chat.Id}>
                      {index > 0 && <Divider />}
                      <ListItem sx={{ flexDirection: 'column', alignItems: 'stretch', py: 2 }}>
                        <Box display="flex" justifyContent="space-between" mb={1}>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(chat.Timestamp)}
                          </Typography>
                          <Box display="flex" gap={1}>
                            <Chip
                              label={chat.IsResolved ? 'Resolved' : 'Unresolved'}
                              color={chat.IsResolved ? 'success' : 'warning'}
                              size="small"
                            />
                          </Box>
                        </Box>
                        <Paper sx={{ p: 2, bgcolor: '#f5f5f5', mb: 1 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Question:
                          </Typography>
                          <Typography variant="body1">{chat.Message}</Typography>
                        </Paper>
                        <Paper sx={{ p: 2, bgcolor: '#e3f2fd', mb: 1 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Reply:
                          </Typography>
                          <Typography variant="body1">{chat.Reply}</Typography>
                        </Paper>
                        <Box display="flex" gap={1} justifyContent="flex-end">
                          {!chat.IsResolved && (
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleMarkResolved(chat.Id)}
                              title="Mark as resolved"
                            >
                              <CheckCircle />
                            </IconButton>
                          )}
                          <IconButton
                            size="small"
                            color="info"
                            onClick={() => handleEdit(chat)}
                            title="Edit reply"
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(chat.Id)}
                            title="Delete chat"
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </ListItem>
                    </React.Fragment>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        {Object.keys(groupedChats).length === 0 && (
          <Box display="flex" justifyContent="center" py={4}>
            <Typography variant="body2" color="text.secondary">
              No chats found
            </Typography>
          </Box>
        )}
      </CardContent>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Chat</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this chat? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Chat Reply</DialogTitle>
        <DialogContent>
          <Box mt={2}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Question:
            </Typography>
            <Typography variant="body1" mb={2}>
              {chatToEdit?.Message}
            </Typography>
            <TextField
              label="Reply"
              multiline
              rows={4}
              fullWidth
              value={editedReply}
              onChange={(e) => setEditedReply(e.target.value)}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmEdit} color="primary" variant="contained">
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default ChatManagement;
