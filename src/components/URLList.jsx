import { List, ListItem, ListItemText } from '@mui/material';

export default function URLList({ urls }) {
  return (
    <List>
      {urls.map((obj, idx) => (
        <ListItem key={idx}>
          <ListItemText
            primary={`http://localhost:3000/${obj.shortcode}`}
            secondary={`Original: ${obj.original} | Expires: ${obj.expiry}`}
          />
        </ListItem>
      ))}
    </List>
  );
}
