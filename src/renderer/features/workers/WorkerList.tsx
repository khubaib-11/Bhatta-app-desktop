import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from '@mui/material';
import { Worker } from './workerService';

interface WorkerListProps {
  workers: Worker[];
  onWorkerClick: (worker: Worker) => void; // New Prop
}

// Helper to translate roles to Urdu
const getUrduRole = (role: string) => {
  const roles: { [key: string]: string } = {
    Pathera: 'پتھیرہ (Moulder)',
    Bharai: 'بھرائی والا (Loader)',
    Nikashi: 'نکاسی والا (Unloader)',
    Jalai: 'جلائی والا (Fireman)',
    Staff: 'عملہ (Staff)',
  };
  return roles[role] || role;
};

export default function WorkerList({
  workers,
  onWorkerClick,
}: WorkerListProps) {
  // Common style for all cells to create the "Register Grid" look
  const cellStyle = {
    borderLeft: '1px solid #cbd5e1', // Vertical line
    borderBottom: '1px solid #cbd5e1', // Horizontal line
    fontFamily: 'Noto Nastaliq Urdu, Arial', // Ensure Urdu font
    fontSize: '1rem',
    color: '#0f172a',
  };

  const headerStyle = {
    ...cellStyle,
    backgroundColor: '#f1f5f9', // Light grey header background
    fontWeight: 'bold',
    fontSize: '1.1rem',
    color: '#1e293b',
    borderBottom: '2px solid #94a3b8', // Thicker line under header
  };

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 0,
        border: '2px solid #94a3b8', // Outer border of the register
        boxShadow: '4px 4px 10px rgba(0,0,0,0.05)',
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="worker register">
        <TableHead>
          <TableRow>
            <TableCell align="center" sx={{ ...headerStyle, width: '60px' }}>
              #
            </TableCell>
            <TableCell align="right" sx={headerStyle}>
              ورکر کا نام
            </TableCell>
            <TableCell align="right" sx={headerStyle}>
              کام کی قسم
            </TableCell>
            <TableCell align="center" sx={headerStyle}>
              تاریخ شمولیت
            </TableCell>
            <TableCell align="left" sx={{ ...headerStyle }}>
              موجودہ بیلنس
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {workers.map((worker, index) => (
            <TableRow
              key={worker.id}
              onClick={() => onWorkerClick(worker)}
              sx={{
                backgroundColor: '#ffffff', // Uniform white background
                '&:hover': { backgroundColor: '#fffbeb' }, // Slight yellow tint on hover (like highlighting)
              }}
            >
              <TableCell
                align="center"
                sx={{ ...cellStyle, color: '#64748b', fontFamily: 'Arial' }}
              >
                {workers.length - index}
              </TableCell>

              <TableCell
                align="right"
                sx={{ ...cellStyle, fontWeight: 'bold' }}
              >
                {worker.name}
              </TableCell>

              <TableCell align="right" sx={cellStyle}>
                {getUrduRole(worker.role)}
              </TableCell>

              <TableCell
                align="center"
                sx={{ ...cellStyle, fontFamily: 'Arial' }}
              >
                {worker.joinDate}
              </TableCell>

              <TableCell align="left" sx={{ ...cellStyle }}>
                <span
                  style={{
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    fontFamily: 'Arial',
                    color: worker.balance < 0 ? '#dc2626' : '#16a34a',
                    display: 'block',
                  }}
                >
                  {Math.abs(worker.balance).toLocaleString()}
                </span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: '#64748b',
                    // fontFamily: 'Arial',
                  }}
                >
                  {worker.balance < 0 ? 'Peshgi - پیشگی' : 'Bachat - بچت'}
                </span>
              </TableCell>
            </TableRow>
          ))}

          {/* Empty State visual if list is short */}
          {workers.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                align="center"
                sx={{ py: 8, color: '#94a3b8' }}
              >
                کوئی ورکر موجود نہیں ہے۔ (No workers found)
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
