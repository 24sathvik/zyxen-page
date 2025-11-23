
import '../styles/globals.css'
import Cursor from '../components/Cursor';
import useTheme from '../components/useTheme';

function MyApp({Component,pageProps}) {
  // ensure theme hook runs to set attribute
  useTheme();
  return (
    <>
      <Cursor />
      <Component {...pageProps} />
    </>
  )
}
export default MyApp;
