import { createUseStyles } from 'react-jss';

type StyleButtonProps = {
  isActive: boolean;
};

export const useStyles = createUseStyles({
  button: {
    borderRadius: '8px',
    border: '1px solid transparent',
    padding: '0.6em 1.2em',
    fontSize: '1em',
    fontWeight: 500,
    fontFamily: 'inherit',
    backgroundColor: (props: StyleButtonProps) =>
      props.isActive ? 'cadetblue' : 'yellowgreen',
    cursor: 'pointer',
    transition: 'border-color 0.25s',
  },
});
