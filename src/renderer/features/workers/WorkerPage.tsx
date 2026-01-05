import React, { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import WorkerList from './WorkerList';
import AddWorkerDialog from './AddWorkerDialog';
import WorkerHistoryDialog from './WorkerHistoryDialog'; // Import the new dialog
import { getWorkers, Worker } from './workerService';

export default function WorkerPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // State for History Dialog
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  const loadData = async () => {
    const data = await getWorkers();
    setWorkers(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 'bold', fontFamily: 'Noto Nastaliq Urdu' }}
          >
            ورکرز رجسٹر
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#64748b' }}>
            Manage Factory Workers & Balances
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon sx={{ ml: 1 }} />}
          size="large"
          onClick={() => setIsAddDialogOpen(true)}
          sx={{ borderRadius: 2, px: 4, py: 1.5, fontWeight: 'bold' }}
        >
          نیا ورکر (New Worker)
        </Button>
      </Box>

      {/* Pass the click handler to the list */}
      <WorkerList
        workers={workers}
        onWorkerClick={(worker) => setSelectedWorker(worker)}
      />

      <AddWorkerDialog
        open={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSuccess={loadData}
      />

      {/* The History Dialog */}
      <WorkerHistoryDialog
        worker={selectedWorker}
        open={!!selectedWorker} // Open if a worker is selected
        onClose={() => setSelectedWorker(null)}
      />
    </Box>
  );
}
