export default function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-light-card-bg rounded-xl p-4 flex flex-col flex-1 justify-between items-start h-full border-1 border-card-border gap-4">
      <p className="font-thin">{title}</p>
      {children}
    </div>
  );
}
