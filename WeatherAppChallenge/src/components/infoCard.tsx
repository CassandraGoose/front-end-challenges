export default function InfoCard({title, children}: {title: string, children: React.ReactNode}) {
  return <div className="bg-light-card-bg rounded-xl p-6 flex flex-col justify-between items-center h-full">
    <p>{title}</p>
    <>{children}</>
  </div>
}