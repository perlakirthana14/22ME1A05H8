import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { log } from '../utils/logger';

export default function URLForm({ onShorten }) {
  const [urlInputs, setUrlInputs] = useState([{ url: '', validity: '', shortcode: '' }]);

  const handleChange = (index, field, value) => {
    const newInput = [...urlInputs];
    newInput[index][field] = value;
    setUrlInputs(newInput);
  };

  const addField = () => {
    if (urlInputs.length < 5) {
      setUrlInputs([...urlInputs, { url: '', validity: '', shortcode: '' }]);
    }
  };

  const handleSubmit = () => {
    const shortened = urlInputs.map((item) => {
      let code = item.shortcode || uuidv4().slice(0, 6);
      const expiresIn = item.validity ? parseInt(item.validity) : 30;
      const expiryTime = new Date(Date.now() + expiresIn * 60000).toISOString();

      log(`Shortened ${item.url} to ${code}`, 'info');

      return {
        original: item.url,
        shortcode: code,
        expiry: expiryTime,
        createdAt: new Date().toISOString(),
        clicks: [],
      };
    });

    onShorten(shortened);
  };

  return (
    <Box>
      {urlInputs.map((input, idx) => (
        <Box key={idx} display="flex" gap={2} mb={2}>
          <TextField
            label="Original URL"
            value={input.url}
            onChange={(e) => handleChange(idx, 'url', e.target.value)}
            fullWidth
          />
          <TextField
            label="Validity (minutes)"
            value={input.validity}
            onChange={(e) => handleChange(idx, 'validity', e.target.value)}
            type="number"
          />
          <TextField
            label="Custom Shortcode"
            value={input.shortcode}
            onChange={(e) => handleChange(idx, 'shortcode', e.target.value)}
          />
        </Box>
      ))}
      <Button variant="outlined" onClick={addField} disabled={urlInputs.length >= 5}>Add More</Button>
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
    </Box>
  );
}
