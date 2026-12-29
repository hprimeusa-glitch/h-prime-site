import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_NUMBER } from '@/lib/utils';

// Direct booking link for the Google Business Profile, Instagram and other profiles.
// Not a search landing page: kept out of the index and out of the sitemaps.
export const metadata: Metadata = {
  title: `Book Appliance Repair Online | Denver, CO | ${BUSINESS_NAME}`,
  description: `Schedule an appliance repair visit in the Denver Metro area online, or call ${PHONE_DISPLAY}.`,
  robots: { index: false, follow: true },
};

export default function BookPage() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-orange-50 px-4 py-8 md:py-14">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Book Appliance Repair Online
        </h1>
        <p className="mt-2 text-center text-base text-gray-600">
          Denver Metro area, Monday to Friday
        </p>
        <div className="mt-6 rounded-2xl bg-white p-5 shadow-xl md:p-8">
          <LeadForm />
        </div>
        <p className="mt-6 text-center">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#1B2A4A] hover:underline"
          >
            <Phone size={18} />
            Prefer to call? {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  );
}
