import { Slider, styled } from '@mui/material';

export const CustomSlider = styled(Slider)({
  '& .MuiSlider-thumb': {
    display: 'none', // Hides the thumb
  },
  '& .MuiSlider-track': {
    backgroundColor: 'green',
    height: '8px', // Increase the height of the track
    borderRadius: '4px', // Optional: Round the edges for a smoother look
  },
  '& .MuiSlider-rail': {
    backgroundColor: '#e9ecef',
    height: '8px', // Match the height of the track
    borderRadius: '4px', // Optional: Round the edges for consistency
  },
});
