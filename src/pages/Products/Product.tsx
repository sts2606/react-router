import { useNavigate, useParams } from 'react-router';
import StyleModuleButton from '../../components/StyleModuleButton/StyleModuleButton';

export default function Products() {
  const navigate = useNavigate();
  const params = useParams();

  console.log('Params', params);

  const onButtonClick = () => {
    navigate('/');
  };
  return (
    <>
      <div className="content-wrapper">Product ID: </div>
      <StyleModuleButton
        text="Go Home Page"
        isActive={false}
        onButtonClick={onButtonClick}
      />
    </>
  );
}
