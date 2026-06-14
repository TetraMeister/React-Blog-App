import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const StyledSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid lightgray;
  border-top-color: black;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;
