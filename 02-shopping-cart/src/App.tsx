import { Outlet } from 'react-router-dom';
import CartProvider from './contexts/CartContext';
import Wrapper from './components/ui/Wrapper';
import Navbar from './components/Navbar';

function App() {
  return (
    <CartProvider>
      <Wrapper>
        <Navbar />
        <Outlet />
      </Wrapper>
    </CartProvider>
  );
}

export default App;
