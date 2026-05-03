import { CheckCircle, Award, Users, Globe } from 'lucide-react';

/**
 * About Page - Minimalist Luxury Design
 * Design: Company story, mission, values, and team information
 */

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
              About Spicerhaart Real Estate
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Specializing in luxury properties across the United Kingdom, Spicerhaart Real Estate Firm
              has established itself as a premier destination for discerning buyers and sellers seeking
              exceptional residential and investment opportunities.
            </p>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mt-8"></div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Founded with a vision to revolutionize the luxury real estate market, Spicerhaart Real
                Estate Firm has been committed to delivering exceptional service and unparalleled
                expertise for over two decades.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Our team of experienced professionals brings deep knowledge of the UK property market,
                combined with a passion for connecting clients with their dream properties. We pride
                ourselves on our personalized approach and attention to detail in every transaction.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Based in Colchester, Essex, we serve clients across the United Kingdom, specializing in
                premium properties in London's most prestigious neighborhoods and beyond.
              </p>
            </div>
            <div className="bg-secondary rounded-lg p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <Globe size={64} className="text-accent mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">Luxury Properties Across the UK</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Our Mission & Values</h2>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-32 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Award,
                title: 'Excellence',
                description:
                  'We maintain the highest standards of professionalism and expertise in every aspect of our business.',
              },
              {
                icon: Users,
                title: 'Client-Focused',
                description:
                  'Your satisfaction is our priority. We provide personalized service tailored to your unique needs.',
              },
              {
                icon: CheckCircle,
                title: 'Integrity',
                description:
                  'Transparency and honesty guide all our dealings. We build relationships based on trust.',
              },
              {
                icon: Globe,
                title: 'Innovation',
                description:
                  'We embrace modern technology and best practices to serve our clients better.',
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-card rounded-lg p-8 shadow-lg">
                  <Icon size={40} className="text-accent mb-4" />
                  <h3 className="text-2xl lg:text-3xl font-display font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-12 text-center">
            Why Choose Spicerhaart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Market Expertise',
                description:
                  'Decades of experience in the UK luxury real estate market with deep knowledge of premium neighborhoods.',
              },
              {
                title: 'Exclusive Properties',
                description:
                  'Access to premium properties not listed elsewhere, curated for our discerning clientele.',
              },
              {
                title: 'White Glove Service',
                description:
                  'Personalized attention from initial consultation through closing, tailored to your specific needs.',
              },
              {
                title: 'Professional Team',
                description:
                  'Highly trained agents and support staff dedicated to delivering exceptional results.',
              },
              {
                title: 'Global Reach',
                description:
                  'International network of connections to serve buyers and sellers from around the world.',
              },
              {
                title: 'Proven Track Record',
                description:
                  'Consistent success in closing high-value transactions and satisfied clients across the UK.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-secondary rounded-lg p-8">
                <CheckCircle size={32} className="text-accent mb-4" />
                <h3 className="text-2xl lg:text-3xl font-display font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Get in Touch with Our Team
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Whether you're buying, selling, or investing in luxury real estate, our expert team is
            ready to assist you.
          </p>
            <div className="space-y-4">
              <p className="text-lg font-semibold">Colwyn House, Sheepen Place</p>
              <p className="text-lg font-semibold">Colchester, Essex CO3 3LD, England, UK</p>
              <p className="text-lg font-semibold">perrybenjamin433@gmail.com</p>
            </div>
        </div>
      </section>
    </div>
  );
}
