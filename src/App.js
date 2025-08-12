import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Flex, Button } from '@chakra-ui/react';
import Home from './pages/Home';
import Favorites from './pages/Favorites';

function App() {
  return (
    <BrowserRouter>
      <Flex gap="4" p="4" bg="gray.100">
        <Link to="/"><Button>Home</Button></Link>
        <Link to="/favorites"><Button>Favorites</Button></Link>
      </Flex>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
