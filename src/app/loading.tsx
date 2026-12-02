export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <div className="chorizo-sprite scale-75" aria-hidden="true" />
      <p className="font-display-fc text-2xl tracking-widest text-fc-yellow animate-pulse">
        Carregando...
      </p>
    </div>
  );
}
