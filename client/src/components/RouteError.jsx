import { useRouteError } from 'react-router-dom';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineRounded';

// Se muestra si una pantalla falla al dibujarse (en vez de la página en inglés de react-router).
// Recargar vuelve a armar todo desde cero; los datos ya guardados no se pierden.
export default function RouteError() {
  const error = useRouteError();
  console.error(error);

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2, bgcolor: 'background.default' }}>
      <Paper variant="outlined" sx={{ p: 4, maxWidth: 480, textAlign: 'center' }}>
        <ErrorOutlineIcon color="error" sx={{ fontSize: 48 }} />
        <Typography variant="h5" sx={{ mt: 1 }}>
          Algo salió mal
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          La pantalla tuvo un problema. Lo que ya estaba guardado no se perdió; si estabas armando una venta, vas a tener que
          volver a cargarla.
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 3, justifyContent: 'center' }}>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Volver a intentar
          </Button>
          <Button onClick={() => window.location.assign('/')}>Ir al inicio</Button>
        </Stack>
        {error?.message && (
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 3, fontFamily: 'monospace' }}>
            Detalle: {error.message}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}
