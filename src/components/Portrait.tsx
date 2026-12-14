import { UserRound } from 'lucide-react';

// A missing file leaves the placeholder intact without a failed image request.
const photos = import.meta.glob<string>('../assets/portrait.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});

export default function Portrait({ alt, className }: { alt: string; className: string }) {
  const photo = photos['../assets/portrait.jpg'];
  return (
    <div className={className}>
      {photo ? <img src={photo} alt={alt} /> : <><UserRound aria-hidden /> Portrait</>}
    </div>
  );
}
