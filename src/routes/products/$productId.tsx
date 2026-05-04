import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: FlavorDetail,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Flavor not found')
    return product
  },
})

function FlavorDetail() {
  const product = Route.useLoaderData()

  return (
    <div style={{ background: '#0f1621', minHeight: '100vh', color: '#d8cebb' }}>
      {/* NAV */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1.25rem 3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #243040',
          background: 'rgba(15,22,33,0.92)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/fizz-folk-logo.png" alt="Fizz Folk" style={{ height: '32px', width: 'auto' }} />
        </Link>
        <Link
          to="/"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#9a8c78',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ fontSize: '1rem', lineHeight: 1 }}>←</span> Back to the Batch
        </Link>
      </nav>

      {/* HERO */}
      <div
        style={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '10rem 3rem 4rem',
          position: 'relative',
          overflow: 'hidden',
          background: product.cardGradient,
        }}
      >
        {/* Botanical SVG */}
        <svg
          viewBox="0 0 600 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            position: 'absolute',
            right: '5%',
            top: '10%',
            width: 'min(500px, 60vw)',
            height: 'auto',
            opacity: 0.1,
          }}
          aria-hidden="true"
        >
          <path d="M300 480 C300 480 290 380 300 280 C310 180 290 100 300 20" stroke={product.accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M300 320 C300 320 220 290 180 250 C148 218 165 180 200 198" stroke={product.accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M300 250 C300 250 380 220 420 180 C452 148 435 110 400 128" stroke={product.accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M300 190 C300 190 230 165 205 130 C184 100 200 72 226 88" stroke={product.accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M300 140 C300 140 365 115 390 80 C410 50 394 25 372 40" stroke={product.accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="180" cy="250" r="8" fill={product.accent} opacity="0.5" />
          <circle cx="420" cy="180" r="8" fill={product.accent} opacity="0.5" />
          <circle cx="205" cy="130" r="6" fill={product.accent} opacity="0.4" />
          <circle cx="390" cy="80" r="6" fill={product.accent} opacity="0.4" />
          <circle cx="300" cy="20" r="10" fill={product.accent} opacity="0.35" />
          <ellipse cx="190" cy="215" rx="30" ry="16" transform="rotate(-40 190 215)" stroke={product.accent} strokeWidth="1" opacity="0.4" />
          <ellipse cx="410" cy="148" rx="30" ry="16" transform="rotate(40 410 148)" stroke={product.accent} strokeWidth="1" opacity="0.4" />
        </svg>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: product.accent,
                border: `1px solid ${product.accentDim}`,
                padding: '0.3rem 0.8rem',
              }}
            >
              {product.season}
            </span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#9a8c78',
              }}
            >
              {product.batchNumber}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: 'clamp(3.5rem, 8vw, 7rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#f0e8d6',
              margin: '0 0 1rem',
              lineHeight: 1,
            }}
          >
            {product.name}
          </h1>

          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 400,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: product.accent,
              margin: 0,
            }}
          >
            {product.profile}
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 3rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            marginBottom: '5rem',
          }}
        >
          {/* Left: Story */}
          <div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '1.05rem',
                color: '#9a8c78',
                lineHeight: 1.85,
                margin: '0 0 2.5rem',
              }}
            >
              {product.description}
            </p>

            <div
              style={{
                borderTop: '1px solid #243040',
                paddingTop: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: '#6e5820',
                  marginBottom: '1rem',
                }}
              >
                Provenance
              </div>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.85rem',
                  color: '#9a8c78',
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {product.origin}
              </p>
            </div>

            <div
              style={{
                marginTop: '2rem',
                borderTop: '1px solid #243040',
                paddingTop: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: '#6e5820',
                  marginBottom: '1rem',
                }}
              >
                Ingredients
              </div>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.85rem',
                  color: '#9a8c78',
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {product.ingredients.join(', ')}.
              </p>
            </div>
          </div>

          {/* Right: Tasting Notes + Purchase */}
          <div>
            {/* Tasting Notes */}
            <div
              style={{
                background: '#18222f',
                border: '1px solid #243040',
                padding: '2.5rem',
                marginBottom: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: product.accent,
                  marginBottom: '2rem',
                }}
              >
                Tasting Notes
              </div>
              {[
                { label: 'Nose', note: product.notes.nose },
                { label: 'Palate', note: product.notes.palate },
                { label: 'Finish', note: product.notes.finish },
              ].map((entry, i) => (
                <div
                  key={entry.label}
                  style={{
                    paddingBottom: i < 2 ? '1.5rem' : 0,
                    marginBottom: i < 2 ? '1.5rem' : 0,
                    borderBottom: i < 2 ? '1px solid #243040' : 'none',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#f0e8d6',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {entry.label}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 300,
                      fontSize: '0.88rem',
                      color: '#9a8c78',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {entry.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Purchase block */}
            <div
              style={{
                background: '#18222f',
                border: `1px solid ${product.accentDim}55`,
                padding: '2.5rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1.5rem',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontSize: '3rem',
                      fontWeight: 300,
                      color: '#f0e8d6',
                      lineHeight: 1,
                    }}
                  >
                    ${product.price}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '0.65rem',
                      color: '#9a8c78',
                      marginTop: '0.25rem',
                    }}
                  >
                    per bottle
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontSize: '2.5rem',
                      fontWeight: 300,
                      color: product.bottlesRemaining < 100 ? '#e06060' : product.accent,
                      lineHeight: 1,
                    }}
                  >
                    {product.bottlesRemaining}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '0.65rem',
                      color: '#9a8c78',
                      marginTop: '0.25rem',
                    }}
                  >
                    bottles left of {product.bottlesPerBatch}
                  </div>
                </div>
              </div>

              {/* Batch progress bar */}
              <div
                style={{
                  background: '#243040',
                  height: '2px',
                  marginBottom: '2rem',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${(product.bottlesRemaining / product.bottlesPerBatch) * 100}%`,
                    background: product.bottlesRemaining < 100 ? '#e06060' : product.accent,
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>

              <button
                style={{
                  width: '100%',
                  background: product.accent,
                  color: '#0f1621',
                  border: 'none',
                  padding: '1rem',
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.85')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
              >
                Add to Order
              </button>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.72rem',
                  color: '#6e5820',
                  textAlign: 'center',
                  margin: '1.25rem 0 0',
                  lineHeight: 1.5,
                }}
              >
                {product.bottlesRemaining < 50
                  ? `Only ${product.bottlesRemaining} left. When they're gone, we wait for next season.`
                  : `${product.batchNumber} · Limited to ${product.bottlesPerBatch} bottles per season.`}
              </p>
            </div>
          </div>
        </div>

        {/* Other flavors */}
        <div style={{ borderTop: '1px solid #243040', paddingTop: '4rem' }}>
          <div
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6e5820',
              marginBottom: '2rem',
            }}
          >
            More from the Batch
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {products
              .filter((p) => p.id !== product.id)
              .map((p) => (
                <Link
                  key={p.id}
                  to="/products/$productId"
                  params={{ productId: p.id.toString() }}
                  style={{
                    textDecoration: 'none',
                    display: 'block',
                    background: p.cardGradient,
                    border: `1px solid ${p.accentDim}44`,
                    padding: '1.75rem',
                    transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = `${p.accent}66`)
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = `${p.accentDim}44`)
                  }
                >
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '0.6rem',
                      fontWeight: 500,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: p.accent,
                      display: 'block',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {p.season}
                  </span>
                  <div
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontSize: '1.4rem',
                      fontStyle: 'italic',
                      fontWeight: 400,
                      color: '#f0e8d6',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {p.name}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '0.65rem',
                      color: '#9a8c78',
                    }}
                  >
                    ${p.price} · {p.bottlesRemaining} left
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          padding: '2rem 3rem',
          borderTop: '1px solid #243040',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <img src="/fizz-folk-logo.png" alt="Fizz Folk" style={{ height: '24px', width: 'auto' }} />
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '0.65rem',
            color: '#6e5820',
          }}
        >
          500 bottles. When they're gone, we wait.
        </span>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          nav { padding: 1rem 1.5rem !important; }
          [style*="gridTemplateColumns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          [style*="gridTemplateColumns: repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
          [style*="padding: '5rem 3rem'"] { padding: 3rem 1.5rem !important; }
          [style*="padding: '10rem 3rem 4rem'"] { padding: 8rem 1.5rem 3rem !important; }
        }
      `}</style>
    </div>
  )
}
