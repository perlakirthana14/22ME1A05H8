import { Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

export default function StatsTable({ stats }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Short URL</TableCell>
          <TableCell>Clicks</TableCell>
          <TableCell>Created At</TableCell>
          <TableCell>Expires At</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {stats.map((url, idx) => (
          <TableRow key={idx}>
            <TableCell>{`http://localhost:3000/${url.shortcode}`}</TableCell>
            <TableCell>{url.clicks.length}</TableCell>
            <TableCell>{url.createdAt}</TableCell>
            <TableCell>{url.expiry}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
