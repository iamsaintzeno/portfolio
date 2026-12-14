import portrait from '../assets/portrait-800.webp';

export default function Portrait({ alt, className }: { alt: string; className: string }) {
  return (
    <div className={className}>
      <img src={portrait} alt={`Illustrated portrait of ${alt}`} width="800" height="800" fetchPriority="high" />
    </div>
  );
}
