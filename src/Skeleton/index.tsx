import React from 'react';
import { Box, Skeleton } from '@mui/material';

const TableSkeleton = () => {

  
  return (
    <Box sx={{
      width: '100%',
      maxHeight: 540,
      borderRadius: '12px',
      overflow: "hidden",
      padding: 2,
      backgroundColor: '#FFF'
      
    }}>
      {/* Encabezados de la tabla */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: '1px',
        borderBottom: '1px solid #e5e7eb',
        height: 52,
        backgroundColor: '#FFF',
        placeContent: 'center'

      }}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Box key={`header-${index}`} sx={{
            py: 2,
            px: 3,
          }}>
            <Skeleton 
              variant="rounded"
              width={`${70 + (index % 3) * 15}%`}
              height={16}
              animation="wave"
              sx={{ 
                borderRadius: '4px'
              }}
            />
          </Box>
        ))}
      </Box>
      
      {/* Filas de datos */}
      {Array.from({ length: 5 }).map((_, rowIndex) => (
        <Box 
          key={`row-${rowIndex}`}
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(8, 1fr)',
            backgroundColor: `${rowIndex % 2 === 0 ? '#FFF': 'rgb(235, 235, 235) '}`,
            gap: '1px',
            height: 58,
            borderRadius: '4px'
 
          }}
        >
          {Array.from({ length: 8 }).map((_, colIndex) => (
            <Box 
              key={`cell-${rowIndex}-${colIndex}`}
              sx={{
          
                py: 2.5,
                px: 3,
                display: 'flex',
                alignItems: 'center',
                alignSelf: 'end'
              }}
            >
              <Skeleton 
                variant="rectangular"
                width="100%"
                height={16}
                animation="wave"
                sx={{ 
                  borderRadius: '4px',
                  opacity: 0.8 - (rowIndex * 0.03)
                }}
              />
            </Box>
          ))}
        </Box>
      ))}
      
      {/* Pie de tabla - paginación */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 3,
        py: 2,

      }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton 
              key={`pagination-${index}`}
              variant="circular"
              width={32}
              height={32}
              animation="wave"

            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default TableSkeleton;