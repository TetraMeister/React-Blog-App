import React from 'react';

import { Link } from 'react-router-dom';

import { StyledError } from './Error.styled';

const Error = ({ error }) => {
  return (
    <StyledError>
      <h1>Error {error?.status || 500}</h1>
      <h2>Something went wrong.</h2>
      <p>
        {error?.message ||
          "We couldn't load the content. Please try again later."}
      </p>
      <Link to={'/'}>Go Home</Link>
    </StyledError>
  );
};

export default Error;
