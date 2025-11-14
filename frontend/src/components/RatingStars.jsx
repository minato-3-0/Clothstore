export default function RatingStars({ rating = 0 }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex">
      {stars.map((s) => (
        <svg key={s} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={s <= rating ? "#f59e0b" : "#d1d5db"} className="w-5 h-5">
          <path d="M9.049 2.927a1 1 0 011.902 0l1.07 3.292a1 1 0 00.95.69h3.462a1 1 0 01.592 1.806l-2.802 2.037a1 1 0 00-.364 1.118l1.07 3.292a1 1 0 01-1.541 1.118L10 13.347l-2.989 2.233a1 1 0 01-1.541-1.118l1.07-3.292a1 1 0 00-.364-1.118L3.374 8.715a1 1 0 01.592-1.806h3.462a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}