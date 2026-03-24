import manizalesBackground from '../../../assets/manizales_background.jpg'
import { RecommendationSpotCard } from '../components/RecommendationSpotCard'
import { TopRouteCard } from '../components/TopRouteCard'

const topRoutes = {
  featured: {
    title: 'Tour de la Catedral Basilica',
    description:
      'Sube al corredor polaco y descubre la vista mas impresionante de la ciudad desde la iglesia mas alta de Colombia.',
    duration: '2.5 Horas',
    price: '$45.000 COP',
    badge: 'Destacado',
  },
  secondary: [
    {
      title: 'Ruta del Cafe de Altura',
      description:
        'Visita una finca tradicional, aprende el proceso desde la semilla hasta la taza y degusta los mejores granos.',
      duration: '4.0 Horas',
      price: '$120.000 COP',
      badge: 'Popular',
    },
    {
      title: 'Expedicion Nevado del Ruiz',
      description:
        'Una experiencia mistica entre frailejones y paisajes lunares a mas de 4.000 metros de altura.',
      duration: '8.0 Horas',
      price: '$250.000 COP',
      badge: 'Aventura',
    },
  ],
}

const suggestedSpots = [
  {
    title: 'Restaurante El Roble',
    description: 'La mejor sazon tipica de la region caldense.',
    tag: 'Gastronomia',
    rating: '4.9',
    verified: true,
  },
  {
    title: 'Mirador de Chipre',
    description: 'Disfruta de la fabrica de atardeceres mas bella.',
    tag: 'Atardeceres',
    rating: '4.8',
  },
  {
    title: 'Eco-parque Los Yarumos',
    description: 'Senderismo, canopy y biodiversidad en la ciudad.',
    tag: 'Naturaleza',
    rating: '4.7',
    verified: true,
  },
  {
    title: 'Torre del Cable',
    description: 'Simbolo arquitectonico del pasado cafetero.',
    tag: 'Cultura',
    rating: '4.6',
  },
]

export const RecommendationsPage = () => {
  return (
    <section className="mx-auto w-full max-w-7xl pb-24 pt-4 sm:pt-8">
      <header className="mb-12 sm:mb-16">
        <h1 className="font-display text-5xl leading-none tracking-tight text-dashboard-text-main sm:text-7xl">
          Recomendados en{' '}
          <span className="italic text-dashboard-primary">Manizales</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-dashboard-text-main/60 sm:text-xl">
          Descubre la magia de la ciudad de las puertas abiertas, desde sus picos
          nevados hasta el aroma profundo de sus cafetales.
        </p>
      </header>

      <section className="mb-16 sm:mb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl text-dashboard-text-main">Rutas y Planes Top</h2>
          <button
            type="button"
            className="border-b-2 border-dashboard-secondary/20 pb-1 text-xs font-bold uppercase tracking-widest text-dashboard-secondary transition-all hover:border-dashboard-secondary"
          >
            Ver todas las rutas
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
          <div className="md:col-span-7">
            <TopRouteCard
              title={topRoutes.featured.title}
              description={topRoutes.featured.description}
              duration={topRoutes.featured.duration}
              price={topRoutes.featured.price}
              imageUrl={manizalesBackground}
              badge={topRoutes.featured.badge}
              featured
            />
          </div>

          <div className="space-y-7 md:col-span-5">
            {topRoutes.secondary.map((route) => (
              <TopRouteCard
                key={route.title}
                title={route.title}
                description={route.description}
                duration={route.duration}
                price={route.price}
                imageUrl={manizalesBackground}
                badge={route.badge}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16 sm:mb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-4xl text-dashboard-text-main">Quizas te podria gustar</h2>
            <p className="mt-2 text-sm text-dashboard-text-main/55">
              Recomendaciones personalizadas basadas en tu estilo de viaje.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-dashboard-outline/35 transition-colors hover:bg-dashboard-surface-alt"
              aria-label="Anterior"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-dashboard-outline/35 transition-colors hover:bg-dashboard-surface-alt"
              aria-label="Siguiente"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {suggestedSpots.map((spot) => (
            <RecommendationSpotCard
              key={spot.title}
              title={spot.title}
              description={spot.description}
              tag={spot.tag}
              rating={spot.rating}
              imageUrl={manizalesBackground}
              verified={spot.verified}
            />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl">
        <img
          src={manizalesBackground}
          alt="Panorama de montanas en Manizales"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#400014]/85 to-transparent" />

        <div className="relative z-10 max-w-xl px-6 py-14 text-white sm:px-10 sm:py-20">
          <h3 className="font-display text-4xl leading-tight sm:text-5xl">
            Vive la experiencia Manizales al completo
          </h3>
          <p className="mt-5 text-base text-white/80 sm:text-lg">
            Personaliza tu itinerario con expertos locales y no te pierdas ni un
            solo rincon de la capital del afecto.
          </p>

          <button
            type="button"
            className="mt-7 rounded-full bg-white px-8 py-3 text-sm font-bold text-dashboard-primary shadow-xl transition-transform hover:scale-105"
          >
            Hablar con un Guia
          </button>
        </div>
      </section>

      <button
        type="button"
        className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-dashboard-primary text-white shadow-[0_12px_40px_rgba(184,0,73,0.3)] transition-transform hover:scale-110 sm:bottom-10 sm:right-10 sm:h-16 sm:w-16"
        aria-label="Mapa de recomendaciones"
      >
        <span className="material-symbols-outlined text-3xl">map</span>
      </button>
    </section>
  )
}
