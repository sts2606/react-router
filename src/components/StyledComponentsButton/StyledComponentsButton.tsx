import type { FC } from 'react';
import styled from 'styled-components';

type StyledComponentButtonProps = {
  isActive: boolean;
};

const Button = styled.button<{ active: boolean }>`
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: ${(props) => (props.active ? 'indianred' : 'red')};
  cursor: pointer;
  transition: border-color 0.25s;
`;

const StyledComponentButton: FC<StyledComponentButtonProps> = ({
  isActive,
}) => {
  return <Button active={isActive}>StyledComponentButton</Button>;
};

export default StyledComponentButton;
