import type { FC } from 'react';
import { useStyles } from './hooks/useStyles';

type StyleJSSButtonProps = {
  isActive: boolean;
};

const StyleJSSButton: FC<StyleJSSButtonProps> = ({ isActive }) => {
  const classes = useStyles({ isActive });

  return <button className={classes.button}>StyleJSSButton</button>;
};

export default StyleJSSButton;
