import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Alert,
  Box,
  CircularProgress,
  Typography,
  Collapse,
  IconButton,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CloseIcon from '@mui/icons-material/Close'; // Explicit import if needed for custom styling
import { createWorker } from './workerService';

interface AddWorkerDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddWorkerDialog({
  open,
  onClose,
  onSuccess,
}: AddWorkerDialogProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Pathera');
  const [initialBalance, setInitialBalance] = useState('');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    if (!name) return;

    setLoading(true);
    // Don't reset status to 'idle' here, or the message flashes.
    // We wait until result comes back.

    try {
      const balanceValue = -1 * Number(initialBalance);
      await createWorker({ name, role, balance: balanceValue });

      setStatus('success');

      // CLEAR FORM for the next entry
      setName('');
      setInitialBalance('');

      // Refresh the list in the background
      onSuccess();

      // Focus back on the name field automatically (UX improvement)
      // (React handles this if the input is not disabled)
    } catch (e) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setStatus('idle');
    setName('');
    setInitialBalance('');
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCloseDialog}
      maxWidth="sm"
      fullWidth
      dir="rtl"
    >
      <DialogTitle
        sx={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          pb: 2,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          نیا ورکر شامل کریں
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748b' }}>
          Add New Worker Details
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        {/* SUCCESS / ERROR MESSAGE */}
        <Collapse in={status !== 'idle'}>
          <Box sx={{ mb: 3, mt: 1 }}>
            <Alert
              severity={status === 'success' ? 'success' : 'error'}
              variant="filled"
              // Adding onClose creates the "X" button automatically
              onClose={() => setStatus('idle')}
              icon={
                status === 'success' ? (
                  <CheckCircleOutlineIcon fontSize="large" />
                ) : (
                  <ErrorOutlineIcon fontSize="large" />
                )
              }
              sx={{
                alignItems: 'center',
                py: 2,
                borderRadius: 2,
                boxShadow: 3,
                '& .MuiAlert-message': {
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  width: '100%',
                  fontFamily: 'Noto Nastaliq Urdu, Arial',
                  ml: 2, // Spacing between text and close button
                },
                // Ensure the X button is white and visible
                '& .MuiAlert-action': {
                  color: '#fff',
                  pt: 0,
                },
              }}
            >
              <Box>
                <Typography
                  component="span"
                  sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}
                >
                  {status === 'success'
                    ? 'ورکر محفوظ ہو گیا!'
                    : 'ڈیٹا محفوظ نہیں ہو سکا'}
                </Typography>
                <Typography
                  variant="caption"
                  display="block"
                  sx={{ opacity: 0.9, fontFamily: 'Arial' }}
                >
                  {status === 'success'
                    ? '(Saved! Ready for next)'
                    : '(Error Saving)'}
                </Typography>
              </Box>
            </Alert>
          </Box>
        </Collapse>

        <Box
          component="form"
          sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}
        >
          <TextField
            autoFocus
            label="ورکر کا نام (Name)"
            placeholder="مثال: احمد دین"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            // REMOVED disabled={status === 'success'}
            InputLabelProps={{ style: { fontSize: '1.1rem' } }}
          />

          <TextField
            select
            label="کام کی قسم (Role)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            fullWidth
            // REMOVED disabled={status === 'success'}
          >
            <MenuItem value="Pathera">پتھیرہ (Moulder)</MenuItem>
            <MenuItem value="Bharai">بھرائی والا (Loader)</MenuItem>
            <MenuItem value="Nikashi">نکاسی والا (Unloader)</MenuItem>
            <MenuItem value="Jalai">جلائی والا (Fireman)</MenuItem>
            <MenuItem value="Staff">عملہ (Staff)</MenuItem>
          </TextField>

          <TextField
            label="ابتدائی پیشگی (Initial Peshgi)"
            type="number"
            placeholder="0"
            fullWidth
            value={initialBalance}
            onChange={(e) => setInitialBalance(e.target.value)}
            // REMOVED disabled={status === 'success'}
            helperText="یہ رقم ورکر کے کھاتے میں بطور قرض (پیشگی) لکھی جائے گی۔"
          />
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          p: 3,
          borderTop: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
        }}
      >
        <Button onClick={handleCloseDialog} color="inherit" size="large">
          بند کریں (Close)
        </Button>

        {/* Save button is ALWAYS visible now */}
        <Button
          onClick={handleSubmit}
          variant="contained"
          size="large"
          disabled={loading || !name} // Only disabled if typing name or loading
          sx={{ minWidth: 140, fontWeight: 'bold' }}
        >
          {loading ? (
            <CircularProgress size={26} color="inherit" />
          ) : (
            'محفوظ کریں (Save)'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
