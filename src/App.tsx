import { RouterProvider } from 'react-router';
import './App.css';

import { router } from './config/router-config';

function App() {
  return <RouterProvider router={router} />;
}

export default App;
