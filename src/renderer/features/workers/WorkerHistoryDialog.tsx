import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Divider,
  CircularProgress,
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import { Worker, Transaction, getWorkerTransactions } from './workerService';

interface Props {
  worker: Worker | null;
  open: boolean;
  onClose: () => void;
}

export default function WorkerHistoryDialog({ worker, open, onClose }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (worker && open) {
      setLoading(true);
      getWorkerTransactions(worker.id).then((data) => {
        setTransactions(data);
        setLoading(false);
      });
    }
  }, [worker, open]);

  // Helper to get Urdu Day and Formatted Date
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    // Get Urdu Day (e.g., پیر, منگل)
    const dayName = date.toLocaleDateString('ur-PK', { weekday: 'long' });
    // Get Numeric Date
    const dateStr = date.toLocaleDateString('en-GB'); // DD/MM/YYYY
    // Get Time
    const timeStr = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return { dayName, dateStr, timeStr };
  };

  // Styles for the Ledger Grid
  const cellStyle = {
    borderLeft: '1px solid #cbd5e1',
    borderBottom: '1px solid #cbd5e1',
    fontFamily: 'Noto Nastaliq Urdu, Arial',
    fontSize: '0.95rem',
  };

  const headerStyle = {
    ...cellStyle,
    backgroundColor: '#f1f5f9',
    fontWeight: 'bold',
    color: '#1e293b',
    borderBottom: '2px solid #64748b',
  };

  if (!worker) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth dir="rtl">
      {/* Header: Worker Summary */}
      <DialogTitle
        sx={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          pb: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 'bold', fontFamily: 'Noto Nastaliq Urdu' }}
            >
              {worker.name}{' '}
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                ({worker.role})
              </span>
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
              Khata / Ledger History
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'left' }}>
            <Typography
              variant="caption"
              display="block"
              sx={{ color: '#64748b' }}
            >
              Current Balance
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 'bold',
                color: worker.balance < 0 ? '#dc2626' : '#16a34a',
                fontFamily: 'Arial',
              }}
            >
              {Math.abs(worker.balance).toLocaleString()}
              <span style={{ fontSize: '1rem', marginLeft: 4 }}>PKR</span>
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer sx={{ maxHeight: '60vh' }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={headerStyle} align="center">
                    تاریخ / دن (Date)
                  </TableCell>
                  <TableCell sx={headerStyle} align="right" width="40%">
                    تفصیل (Description)
                  </TableCell>
                  <TableCell
                    sx={{ ...headerStyle, color: '#dc2626' }}
                    align="center"
                  >
                    نام (Debit)
                  </TableCell>
                  <TableCell
                    sx={{ ...headerStyle, color: '#16a34a' }}
                    align="center"
                  >
                    جمع (Credit)
                  </TableCell>
                  <TableCell sx={headerStyle} align="center">
                    بقایا (Balance)
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map((t) => {
                  const { dayName, dateStr, timeStr } = formatDate(t.date);
                  // Determine which column to put the amount in
                  const isDebit = t.amount < 0; // Peshgi
                  const absAmount = Math.abs(t.amount).toLocaleString();

                  return (
                    <TableRow key={t.id} hover>
                      {/* Date & Day */}
                      <TableCell sx={cellStyle} align="center">
                        <div style={{ fontWeight: 'bold' }}>{dayName}</div>
                        <div
                          style={{
                            fontFamily: 'Arial',
                            fontSize: '0.8rem',
                            color: '#64748b',
                          }}
                        >
                          {dateStr} <br /> {timeStr}
                        </div>
                      </TableCell>

                      {/* Description */}
                      <TableCell sx={cellStyle} align="right">
                        {t.description}
                        {t.type === 'PRODUCTION' && (
                          <Chip
                            label="Work"
                            size="small"
                            color="success"
                            variant="outlined"
                            sx={{ mr: 1, height: 20, fontSize: '0.6rem' }}
                          />
                        )}
                        {t.type === 'ADVANCE' && (
                          <Chip
                            label="Cash"
                            size="small"
                            color="error"
                            variant="outlined"
                            sx={{ mr: 1, height: 20, fontSize: '0.6rem' }}
                          />
                        )}
                      </TableCell>

                      {/* Debit Column (Naam/Peshgi) */}
                      <TableCell
                        sx={{ ...cellStyle, backgroundColor: '#fef2f2' }}
                        align="center"
                      >
                        {isDebit ? (
                          <span
                            style={{
                              color: '#dc2626',
                              fontWeight: 'bold',
                              fontFamily: 'Arial',
                            }}
                          >
                            {absAmount}
                          </span>
                        ) : (
                          '-'
                        )}
                      </TableCell>

                      {/* Credit Column (Jama/Work) */}
                      <TableCell
                        sx={{ ...cellStyle, backgroundColor: '#f0fdf4' }}
                        align="center"
                      >
                        {!isDebit ? (
                          <span
                            style={{
                              color: '#16a34a',
                              fontWeight: 'bold',
                              fontFamily: 'Arial',
                            }}
                          >
                            {absAmount}
                          </span>
                        ) : (
                          '-'
                        )}
                      </TableCell>

                      {/* Running Balance */}
                      <TableCell
                        sx={{ ...cellStyle, backgroundColor: '#f8fafc' }}
                        align="center"
                      >
                        <span
                          style={{ fontFamily: 'Arial', fontWeight: 'bold' }}
                        >
                          {Math.abs(t.balanceAfter).toLocaleString()}
                        </span>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            display: 'block',
                            color: t.balanceAfter < 0 ? '#dc2626' : '#16a34a',
                          }}
                        >
                          {t.balanceAfter < 0 ? 'Dr' : 'Cr'}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          borderTop: '1px solid #e2e8f0',
          p: 2,
          backgroundColor: '#f8fafc',
        }}
      >
        <Button onClick={onClose} color="inherit" size="large">
          بند کریں (Close)
        </Button>
        <Button variant="outlined" startIcon={<PrintIcon sx={{ ml: 1 }} />}>
          پرنٹ (Print Khata)
        </Button>
      </DialogActions>
    </Dialog>
  );
}
