import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Wrench, Sparkles, HardHat } from 'lucide-react';
import Link from 'next/link';

type ServiceDetail = {
  id: 'cleaning' | 'repair' | 'installation';
  icon: React.ReactNode;
  details: string[];
};

const serviceDetails: ServiceDetail[] = [
  {
    id: 'cleaning',
    icon: <Sparkles className="h-8 w-8 text-sky-500" />,
    details: [
      'detail_cleaning_1',
      'detail_cleaning_2',
      'detail_cleaning_3',
      'detail_cleaning_4',
    ],
  },
  {
    id: 'repair',
    icon: <Wrench className="h-8 w-8 text-amber-500" />,
    details: [
      'detail_repair_1',
      'detail_repair_2',
      'detail_repair_3',
      'detail_repair_4',
    ],
  },
  {
    id: 'installation',
    icon: <HardHat className="h-8 w-8 text-green-500" />,
    details: [
      'detail_installation_1',
      'detail_installation_2',
      'detail_installation_3',
      'detail_installation_4',
    ],
  },
];

export default function ServicesPage() {
  const t = useTranslations('services_page');
  const commonT = useTranslations('common');

  return (
    <div className="bg-slate-50">
      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          {t('title')}
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          {t('subtitle')}
        </p>
      </section>

      <div className="container mx-auto px-4 pb-16 md:pb-24 space-y-12">
        {serviceDetails.map((service) => (
          <section key={service.id} id={service.id} className="scroll-mt-20">
            <Card className="overflow-hidden">
              <CardHeader className="bg-white p-6 border-b">
                <div className="flex items-center gap-4">
                  {service.icon}
                  <CardTitle className="text-2xl md:text-3xl font-bold">
                    {t(`${service.id}.title`)}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                  <p className="text-slate-600">{t(`${service.id}.description`)}</p>
                  <ul className="space-y-3">
                    {service.details.map((detailKey) => (
                      <li key={detailKey} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-slate-700">{t(`${service.id}.${detailKey}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-100 rounded-lg p-6 flex flex-col items-center justify-center text-center">
                  <p className="font-semibold text-slate-700">{t('price_info')}</p>
                  <p className="text-4xl font-bold text-slate-900 my-2">
                    {commonT('from')} {t(`${service.id}.price`)} {commonT('gel')}
                  </p>
                  <Button asChild className="w-full mt-4">
                    <Link href="/#calculator">{t('cta')}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        ))}
      </div>
    </div>
  );
}