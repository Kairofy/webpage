import manizalesBackground from '../../../assets/manizales_background.jpg'
import { PlanCard } from '../components/PlanCard'

type Plan = {
  title: string
  dateRange: string
  amountLabel: string
  amount: string
  status: 'Por Hacer' | 'En Progreso' | 'Finalizado'
  rating: number
}

const plans: Plan[] = [
  {
    title: 'Historia Neogotica en el Centro',
    dateRange: '15 Mar - 18 Mar 2024',
    amountLabel: 'Inversion Estimada',
    amount: '$450.000 COP',
    status: 'Por Hacer',
    rating: 4,
  },
  {
    title: 'Travesia Cafetera del Ruiz',
    dateRange: 'Hoy - 12 Mar 2024',
    amountLabel: 'Inversion Estimada',
    amount: '$680.000 COP',
    status: 'En Progreso',
    rating: 5,
  },
  {
    title: 'Cumbre Blanca: Nevado del Ruiz',
    dateRange: '01 Feb - 03 Feb 2024',
    amountLabel: 'Inversion Final',
    amount: '$820.000 COP',
    status: 'Finalizado',
    rating: 4.5,
  },
  {
    title: 'Atardecer en Chipre y Mirador',
    dateRange: '22 Abr - 23 Abr 2024',
    amountLabel: 'Inversion Estimada',
    amount: '$120.000 COP',
    status: 'Por Hacer',
    rating: 0,
  },
]

export const PlansPage = () => {
  return (
    <section className="mx-auto w-full max-w-7xl pb-8 pt-4 sm:pt-8">
      <header className="mb-10 space-y-4 sm:mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-dashboard-primary">
          Mi Coleccion Personal
        </span>
        <h1 className="font-display text-5xl leading-none tracking-tight text-dashboard-text-main sm:text-6xl">
          Mis Planes
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-dashboard-text-main/65 sm:text-lg">
          Gestiona tus pasos por la ciudad de las puertas abiertas. Desde el aroma
          del cafe matutino hasta el neogotico que roza las nubes.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan, index) => (
          <PlanCard
            key={`${plan.title}-${index}`}
            title={plan.title}
            dateRange={plan.dateRange}
            amountLabel={plan.amountLabel}
            amount={plan.amount}
            imageUrl={manizalesBackground}
            status={plan.status}
            rating={plan.rating}
          />
        ))}
      </div>
    </section>
  )
}
