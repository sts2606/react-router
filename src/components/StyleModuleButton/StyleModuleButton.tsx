import type { FC } from 'react';
import styles from './StyleModuleButton.module.scss';

type StyleModuleButtonProps = {
  text: string;
  isActive: boolean;
  onButtonClick: () => void;
};

const StyleModuleButton: FC<StyleModuleButtonProps> = ({
  text,
  isActive,
  onButtonClick,
}) => {
  return (
    <button
      className={`${styles.button} ${isActive ? styles['active-button'] : ''}`}
      onClick={onButtonClick}
    >
      {text}
    </button>
  );
};

export default StyleModuleButton;
