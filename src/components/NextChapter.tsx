import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const NextChapter: React.FC = () => {
  const directions = [
    {
      title: 'Growth & Distribution',
      description: 'Building organic search pipelines, structured content, and video distribution.'
    },
    {
      title: 'Marketing Systems & APIs',
      description: 'Engineering internal tools, Cloudflare Workers, and API workflows that save team time.'
    },
    {
      title: 'Web Platforms & Funnels',
      description: 'Architecting responsive web portals, resource hubs, and campaign conversion funnels.'
    },
    {
      title: 'AI-Accelerated Building',
      description: 'Using AI tooling for rapid scaffolding, content operations, and prototype delivery.'
    }
  ];

  return (
    <section id="next-chapter" className="section" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '40px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 32px auto' }}>
            <div className="section-eyebrow" style={{ margin: '0 auto 12px auto' }}>
              LOOKING FORWARD
            </div>

            <h2
              style={{
                fontSize: 'clamp(26px, 3vw, 34px)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                marginBottom: '12px'
              }}
            >
              What comes next.
            </h2>

            <div
              style={{
                fontSize: '17px',
                fontWeight: 700,
                color: 'var(--brand-primary)',
                lineHeight: 1.45,
                marginBottom: '12px'
              }}
            >
              “Started in marketing. Grew into the systems and technology behind it.”
            </div>

            <p
              style={{
                fontSize: '15px',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                margin: '0 auto'
              }}
            >
              Nine months at Codju clarified my focus: building at the intersection of web platforms, data, and AI automation.
            </p>
          </div>

          {/* Symmetrical 4-Card 2x2 Grid (Document 12 Section 53 & 56) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '16px',
              marginBottom: '36px'
            }}
          >
            {directions.map((dir, idx) => (
              <div
                key={idx}
                style={{
                  gridColumn: 'span 12',
                  padding: '20px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                className="next-chapter-col"
              >
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 750, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    {dir.title}
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                    {dir.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact & Career Positioning Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '24px'
            }}
          >
            <div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
                Bhavishya Singla
              </div>
              <div style={{ fontSize: '13px', fontWeight: 650, color: 'var(--brand-primary)' }}>
                Growth × Web × Analytics × AI
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href="https://www.linkedin.com/in/bhavishya-singla/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary"
                style={{ gap: '4px' }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://github.com/BhavishyaSingla2005"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary"
                style={{ gap: '4px' }}
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/bhavishyasingla1/"
                className="btn btn-sm btn-primary"
              >
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .next-chapter-col { grid-column: span 6 !important; }
        }
      `}</style>
    </section>
  );
};
