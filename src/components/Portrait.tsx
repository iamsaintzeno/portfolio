import portrait from '../assets/portrait.png';

export default function Portrait({ alt, className }: { alt: string; className: string }) {
  return (
    <div className={className}>
      <img src={portrait} alt={`Illustrated portrait of ${alt}`} width="1254" height="1254" />
    </div>
  );
}
