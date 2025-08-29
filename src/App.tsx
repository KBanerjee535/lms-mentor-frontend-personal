import { ToastContainer } from 'react-toastify';
import { MantineProvider } from '@mantine/core';
import { emotionTransform, MantineEmotionProvider } from '@mantine/emotion';

import ScrollToTop from './Components/ScrollToTop';
import TrackRedirectLinks from './Components/TrackRedirectLinks';
import AppRoutes from './Lib/Routes/AppRoutes';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from 'Lib/ApolloClient';

import 'react-toastify/dist/ReactToastify.css';
import '@mantine/notifications/styles.css';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ToastContainer />
      <MantineProvider stylesTransform={emotionTransform}>
        <MantineEmotionProvider>
          <ScrollToTop />
          <TrackRedirectLinks />
          <AppRoutes />
        </MantineEmotionProvider>
      </MantineProvider>
    </ApolloProvider>
  );
}

export default App;
