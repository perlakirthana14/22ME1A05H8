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
        {stats.map((urls, idx) => (
          <TableRow key={idx}>
            <TableCell>{`http://localhost:3000/${urls.shortcode}`}</TableCell>
            <TableCell>{urls.clicks.length}</TableCell>
            <TableCell>{urls.createdAt}</TableCell>
            <TableCell>{urls.expiry}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
