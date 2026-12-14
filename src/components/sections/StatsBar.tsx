const stats = [
  { value: "500+", label: "Tamamlanan Proje" },
  { value: "10+", label: "Yıl Deneyim" },
  { value: "1000+", label: "Mutlu Müşteri" },
  { value: "6", label: "Uzman Hizmet" },
];

export function StatsBar() {
  return (
    <section className="work-figures" aria-label="Rakamlarla Avrupa PVC">
      <dl className="container work-figures-inner">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
