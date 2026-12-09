import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useSiteData } from '../context/SiteDataContext';
import { SITE_IMAGES } from '../data/assets';
import { Link, usePageMeta } from '../lib/router';

export function ContactPage() {
  const { siteConfig } = useSiteData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageMeta({
    title: 'Contact & Visit | DAYBREAK SOCIAL',
    description:
      'Get in touch with DAYBREAK SOCIAL for general enquiries, collaborations, coffee feedback, or upcoming café visit details.',
    image: SITE_IMAGES.storefrontCartoon,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a short message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#F6F0E6] pb-24">
      <section className="border-b border-[#202A35]/10 bg-[#FBF8F3] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C84D33] uppercase">
              Contact &amp; Visit
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#202A35] sm:text-5xl">
              LET&apos;S START A CONVERSATION.
            </h1>
            <p className="text-base leading-relaxed text-[#202A35]/80">
              Questions about our concept, menu feedback, or community collaborations? Send a note below.
              Unconfirmed business location details remain clearly marked as editable placeholders.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details + Storefront Illustration */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#202A35]">
                  Café Details (Editable Placeholders)
                </h2>
                <Link
                  to="/studio"
                  className="text-xs font-semibold text-[#C84D33] underline underline-offset-4"
                >
                  Edit Details
                </Link>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C84D33]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#202A35]/60">Address</dt>
                    <dd className="text-[#202A35]">{siteConfig.addressLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C84D33]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#202A35]/60">Hours</dt>
                    <dd className="text-[#202A35]">{siteConfig.hoursLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C84D33]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#202A35]/60">Phone</dt>
                    <dd className="text-[#202A35]">{siteConfig.phoneLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C84D33]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#202A35]/60">Email &amp; Instagram</dt>
                    <dd className="text-[#202A35]">
                      {siteConfig.emailLabel} · {siteConfig.instagramHandle}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3]">
              <ResilientImage
                src={SITE_IMAGES.storefrontCartoon}
                alt="DAYBREAK SOCIAL illustrative corner café storefront"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-[#202A35]/70">
                Illustrative DAYBREAK SOCIAL storefront concept.
              </figcaption>
            </figure>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#202A35]/12 bg-[#FBF8F3] p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-4 py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#4C7A43]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold text-[#202A35]">
                    Thank you, {name}. Your note is ready.
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#202A35]/80">
                    We&apos;ve recorded your enquiry regarding <strong>{topic}</strong>. Once live café email
                    routing is connected by the owner, inquiries will dispatch directly to{' '}
                    {siteConfig.emailLabel}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-lg bg-[#202A35] px-5 py-2.5 text-xs font-semibold text-[#F4D66D]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#202A35]">
                      Send an Enquiry
                    </h2>
                    <p className="mt-1 text-xs text-[#202A35]/70">
                      All fields validated smoothly in your browser.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#C84D33]/40 bg-[#E56A4F]/10 px-4 py-3 text-xs font-medium text-[#9A2D19]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#202A35] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav / Meera"
                        className="min-h-[44px] w-full rounded-lg border border-[#202A35]/20 bg-white px-3.5 py-2 text-sm text-[#202A35] focus:border-[#202A35] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#202A35] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[44px] w-full rounded-lg border border-[#202A35]/20 bg-white px-3.5 py-2 text-sm text-[#202A35] focus:border-[#202A35] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#202A35] mb-1.5">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#202A35]/20 bg-white px-3.5 py-2 text-sm text-[#202A35] focus:border-[#202A35] focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Menu & Coffee Feedback">Menu &amp; Coffee Feedback</option>
                      <option value="Events & Collaborations">Events &amp; Collaborations</option>
                      <option value="Press & Partnerships">Press &amp; Partnerships</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#202A35] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what is on your mind..."
                      className="w-full rounded-lg border border-[#202A35]/20 bg-white px-3.5 py-2.5 text-sm text-[#202A35] focus:border-[#202A35] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] rounded-lg bg-[#202A35] px-6 py-3 text-sm font-semibold text-[#F4D66D] hover:bg-[#E56A4F] hover:text-white transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
