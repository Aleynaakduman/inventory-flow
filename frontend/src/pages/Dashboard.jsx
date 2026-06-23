import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import {useState, useEffect} from 'react'

const columns = [
  { id: 'ad', label: 'Ürün', minWidth: 170 },
  { id: 'kategori', label: 'Kategori', minWidth: 100 },
  {
    id: 'birim',
    label: 'Birim',
    minWidth: 170,
    align: 'right',
    format: (value) => value.toLocaleString('en-US'),
  },
  {
    id: 'adet',
    label: 'Adet',
    minWidth: 170,
    align: 'right',
    format: (value) => value.toLocaleString('en-US'),
  },
  {
    id: 'durum',
    label: 'Durum',
    minWidth: 170,
    align: 'right',
    format: (value) => value.toFixed(2),
  },
];



export default function StickyHeadTable({dark}) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };


//fetch işlemleri 

const [data, setData] = useState([])

useEffect(() => {
 fetch('http://localhost:3001/urunler')
 .then(ress => ress.json())
  .then(data => setData(data))
}, [])

  
  return (

    <Paper sx={{ width: '100%', marginTop: '70px' , background : dark ? '#14213D' : '#fff'  }}>
      <TableContainer className='tablo-height' sx={{ maxHeight: 420}}>
        <Table  >
          <TableHead >
            <TableRow >
              {columns.map((column) => (
                <TableCell
                
                  key={column.id}
                  align={column.align}
                  sx={{  background : dark ? '#14213D' : '#fff', 
                    color: dark ? '#E5E7EB' : '#000'
                }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody >
            {data
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell key={column.id} align={column.align} sx={{color: dark ? '#E5E7EB' : '#000'}}>
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                            
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
      sx={{color:'#fff'}}
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>

  );
}