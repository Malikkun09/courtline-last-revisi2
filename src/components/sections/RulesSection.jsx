import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';

const rules = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    text: 'Gunakan Sepatu Olahraga Non-Marking',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: 'Bermain sesuai durasi booking',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    text: 'Dilarang secara sengaja memukul kaca',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    text: 'Jaga sportivitas dan fairplay',
  },
];

export default function RulesSection() {
  return (
    <section id="rules" className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32">
      <div className="container-court">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Aturan Venue */}
          <div>
            <ScrollReveal>
              <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
                ATURAN VENUE
              </span>
              <h2 className="section-title">Aturan Bermain</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Demi kenyamanan dan keamanan bersama, mohon patuhi aturan berikut saat bermain di Courtline.
              </p>
            </ScrollReveal>

            <StaggerChildren className="mt-8 space-y-4">
              {rules.map((rule) => (
                <StaggerItem key={rule.text}>
                  <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-court-200 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-court-800">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-court-50 text-court-600 dark:bg-court-900/30 dark:text-court-400">
                      {rule.icon}
                    </div>
                    <p className="font-medium text-gray-800 dark:text-gray-200">{rule.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>

            {/* Aturan Bebas Merokok */}
            <ScrollReveal delay={0.2}>
              <div className="mt-10">
                <h3 className="mb-4 font-display text-xl font-bold">Aturan Bebas Merokok</h3>
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                  <img
                    src="/images/fasilitas/sarana/aturanmerokok.png"
                    alt="Aturan Bebas Merokok"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <div className="mb-4 rounded-xl bg-green-50 px-4 py-3 dark:bg-green-900/20">
                      <h4 className="font-semibold text-green-800 dark:text-green-300">WE ALLOW E-CIGARETTE</h4>
                    </div>
                    <div className="rounded-xl bg-red-50 px-4 py-3 dark:bg-red-900/20">
                      <h4 className="font-semibold text-red-800 dark:text-red-300">BUT, NO SMOKING OF TOBACCO CIGARETTES INSIDE THE FACILITY</h4>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      Kami memperbolehkan penggunaan rokok elektrik seperti IQOS dan RELX selama tidak mengganggu pemain lain serta tidak menghasilkan asap berlebihan.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Kebijakan Pembatalan */}
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <span className="mb-4 inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-red-700 dark:bg-red-900/30 dark:text-red-400">
                KEBIJAKAN PEMBATALAN
              </span>
              <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50/30 dark:border-red-900/30 dark:bg-red-950/20">
                <div className="p-8 sm:p-10">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-red-800 dark:text-red-300">
                    Reservasi tidak dapat dibatalkan
                  </h3>
                  <p className="mt-3 leading-relaxed text-red-700 dark:text-red-400">
                    Setiap booking yang telah dikonfirmasi bersifat final. 
                    Reservasi tidak dapat dibatalkan dan <strong>tidak berlaku refund</strong>. 
                    Pastikan jadwal Anda sesuai sebelum melakukan pemesanan.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
