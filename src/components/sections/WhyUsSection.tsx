import { ShieldCheck, Search, Wrench, Clock } from "lucide-react";

export function WhyUsSection() {
  const reasons = [
    {
      icon: <ShieldCheck size={32} strokeWidth={1.5} />,
      title: "Kaliteli Malzeme",
      description: "Yalnızca test edilmiş, uzun ömürlü profil ve cam sistemleri kullanıyoruz. Kaliteden asla ödün vermiyoruz."
    },
    {
      icon: <Search size={32} strokeWidth={1.5} />,
      title: "Ücretsiz Keşif",
      description: "Yerinde inceleme yaparak size en uygun çözümü belirliyoruz. İhtiyacınıza özel projelendirme yapıyoruz."
    },
    {
      icon: <Wrench size={32} strokeWidth={1.5} />,
      title: "Profesyonel Montaj",
      description: "Deneyimli ekibimiz hızlı, temiz ve sorunsuz montaj gerçekleştirir. Evinizi kirletmeden işimizi tamamlarız."
    },
    {
      icon: <Clock size={32} strokeWidth={1.5} />,
      title: "Zamanında Teslim",
      description: "Belirlenen tarihte teslim garantisi veriyoruz. Sizin zamanınıza saygı duyuyor ve sözümüzde duruyoruz."
    }
  ];

  return (
    <section className="py-20 bg-plate">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Neden Bizi Tercih Etmelisiniz?</h2>
          <p className="text-body-muted text-lg">Müşteri memnuniyetini temel alan çalışma prensiplerimizle sektörde fark yaratıyoruz.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group p-8 bg-plate border border-rule hover:bg-signal-soft hover:border-rule transition-colors duration-300 text-center"
            >
              <div className="w-20 h-20 mx-auto bg-signal-soft text-signal-deep flex items-center justify-center mb-6 group-hover:bg-signal group-hover:text-inverse transition-colors duration-300">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-ink mb-3">{reason.title}</h3>
              <p className="text-body-muted">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
