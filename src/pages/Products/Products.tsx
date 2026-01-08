import { useLocation, useNavigate } from 'react-router';
import StyleModuleButton from '../../components/StyleModuleButton/StyleModuleButton';

export default function Products() {
  const navigate = useNavigate();
  const location = useLocation();

  const onButtonClick = () => {
    navigate('/');
  };

  const onProductButtonClick = (path: string) => {
    navigate(path);
  };
  return (
    <>
      <div className="content-wrapper">Products Page</div>
      <StyleModuleButton
        text="Go Home Page"
        isActive={false}
        onButtonClick={onButtonClick}
      />

      <StyleModuleButton
        text="Show first product"
        isActive={false}
        onButtonClick={() => onProductButtonClick('/products/1')}
      />

      <StyleModuleButton
        text="Show second product"
        isActive={false}
        onButtonClick={() => onProductButtonClick('products/2')}
      />
    </>
  );
}
