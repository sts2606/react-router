import type { FC } from 'react';
import './GlobalStyleButton.css';

type GlobalStyleButtonProps = {
  isActive: boolean;
};

const GlobalStyleButton: FC<GlobalStyleButtonProps> = ({ isActive }) => {
  return (
    <button className={isActive ? 'active-button' : ''}>
      GlobalStyleButton
    </button>
  );
};

export default GlobalStyleButton;
