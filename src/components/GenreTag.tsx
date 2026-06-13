interface GenreTagProps {
  name: string;
}

export function GenreTag({ name }: GenreTagProps) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
      {name}
    </span>
  );
}
