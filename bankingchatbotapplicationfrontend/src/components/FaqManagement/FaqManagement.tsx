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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  FormHelperText
} from '@mui/material';
import { HelpOutline, Refresh, Search, ExpandMore, Add } from '@mui/icons-material';
import { faqService } from '../../services/faqService';
import { toast } from 'react-toastify';

const FaqManagement: React.FC = () => {
  const categories = ['Account', 'Loan', 'Card', 'Transaction', 'Branch', 'Support', 'Transfer', 'General'];
  const [faqs, setFaqs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editDialog, setEditDialog] = useState({ open: false, faq: null as any });
  const [createDialog, setCreateDialog] = useState(false);
  const [formData, setFormData] = useState({ Question: '', Answer: '', Category: '' });
  const [errors, setErrors] = useState({ Question: '', Answer: '', Category: '' });
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState<number | null>(null);

  const validateForm = () => {
    const newErrors = { Question: '', Answer: '', Category: '' };
    let isValid = true;

    if (!formData.Question.trim()) {
      newErrors.Question = 'Question is required';
      isValid = false;
    }

    if (!formData.Answer.trim()) {
      newErrors.Answer = 'Answer is required';
      isValid = false;
    }

    if (!formData.Category.trim()) {
      newErrors.Category = 'Category is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const fetchFaqs = async () => {
    setIsLoading(true);
    try {
      const data = await faqService.getFaqs();
      setFaqs(data.reverse());
    } catch (error) {
      toast.error('Failed to fetch FAQs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleCreate = async () => {
    if (!validateForm()) return;
    
    try {
      await faqService.createFaq(formData);
      toast.success('FAQ created successfully');
      setCreateDialog(false);
      setFormData({ Question: '', Answer: '', Category: '' });
      setErrors({ Question: '', Answer: '', Category: '' });
      fetchFaqs();
    } catch (error) {
      toast.error('Failed to create FAQ');
    }
  };

  const handleUpdate = async () => {
    if (!validateForm()) return;
    
    try {
      await faqService.updateFaq(editDialog.faq.Id, formData);
      toast.success('FAQ updated successfully');
      setEditDialog({ open: false, faq: null });
      setErrors({ Question: '', Answer: '', Category: '' });
      fetchFaqs();
    } catch (error) {
      toast.error('Failed to update FAQ');
    }
  };

  const handleDelete = (id: number) => {
    setFaqToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!faqToDelete) return;
    try {
      await faqService.deleteFaq(faqToDelete);
      toast.success('FAQ deleted successfully');
      fetchFaqs();
    } catch (error) {
      toast.error('Failed to delete FAQ');
    } finally {
      setDeleteDialogOpen(false);
      setFaqToDelete(null);
    }
  };

  const openEditDialog = (faq: any) => {
    setFormData({ Question: faq.Question, Answer: faq.Answer, Category: faq.Category });
    setEditDialog({ open: true, faq });
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.Question?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.Answer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.Category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Box display="flex" alignItems="center">
            <HelpOutline color="primary" sx={{ mr: 2 }} />
            <Typography variant="h5">FAQ Management</Typography>
          </Box>
          <Box>
            <Button size="small" onClick={() => setCreateDialog(true)} startIcon={<Add />} sx={{ mr: 1 }}>
              Add FAQ
            </Button>
            <Button size="small" onClick={fetchFaqs} startIcon={<Refresh />}>
              Refresh
            </Button>
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            size="small"
          />
        </Box>

        {filteredFaqs.length === 0 ? (
          <Box textAlign="center" py={3}>
            <Typography variant="body2" color="text.secondary">
              No FAQs found
            </Typography>
          </Box>
        ) : (
          <Box>
            {filteredFaqs.map((faq) => (
              <Accordion key={faq.Id} sx={{ mb: 1 }}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                    <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>
                      {faq.Question}
                    </Typography>
                    <Chip 
                      label={faq.Category} 
                      size="small" 
                      color="primary"
                      sx={{ ml: 2 }}
                    />
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary">
                    {faq.Answer}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                    <Button size="small" variant="outlined" onClick={() => openEditDialog(faq)}>
                      Edit
                    </Button>
                    <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(faq.Id)}>
                      Delete
                    </Button>
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        )}

        {/* Create Dialog */}
        <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Create New FAQ</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Question"
              value={formData.Question}
              onChange={(e) => setFormData({...formData, Question: e.target.value})}
              margin="normal"
              error={!!errors.Question}
              helperText={errors.Question}
              required
            />
            <TextField
              fullWidth
              label="Answer"
              value={formData.Answer}
              onChange={(e) => setFormData({...formData, Answer: e.target.value})}
              margin="normal"
              multiline
              rows={3}
              error={!!errors.Answer}
              helperText={errors.Answer}
              required
            />
            <FormControl fullWidth margin="normal" error={!!errors.Category} required>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.Category}
                onChange={(e) => setFormData({...formData, Category: e.target.value})}
                label="Category"
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
              {errors.Category && <FormHelperText>{errors.Category}</FormHelperText>}
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
            <Button onClick={handleCreate} variant="contained">Create</Button>
          </DialogActions>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={editDialog.open} onClose={() => setEditDialog({ open: false, faq: null })} maxWidth="sm" fullWidth>
          <DialogTitle>Edit FAQ</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Question"
              value={formData.Question}
              onChange={(e) => setFormData({...formData, Question: e.target.value})}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Answer"
              value={formData.Answer}
              onChange={(e) => setFormData({...formData, Answer: e.target.value})}
              margin="normal"
              multiline
              rows={3}
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.Category}
                onChange={(e) => setFormData({...formData, Category: e.target.value})}
                label="Category"
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialog({ open: false, faq: null })}>Cancel</Button>
            <Button onClick={handleUpdate} variant="contained">Update</Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Delete FAQ</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to delete this FAQ? This action cannot be undone.</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
            </DialogActions>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default FaqManagement;