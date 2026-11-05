interface BotonProps {
  texto: string;
  variant?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Boton({ texto, variant = 'primary', onClick, type = 'button' }: BotonProps) {
  return (
    <button type={type} className={`btn btn-${variant}`} onClick={onClick}>
      {texto}
    </button>
  );
}