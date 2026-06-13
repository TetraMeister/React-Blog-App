import React from 'react';

import { HashRouter as Router, Route, Routes } from 'react-router-dom';

import Article from './Article';
import Home from '../views/Home';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route exact path={'/:uid'} element={<Article />} />
        <Route exact path={'/'} element={<Home />} />
      </Routes>
    </Router>
  );
};
export default App;
